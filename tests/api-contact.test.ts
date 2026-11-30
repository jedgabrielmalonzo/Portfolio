import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = {
      send: sendMock,
    };
  },
}));

import { POST } from "@/app/api/contact/route";
import { resetRateLimiter } from "@/lib/rate-limit";

function makeRequest(
  body: Record<string, unknown>,
  ip = "203.0.113.10"
): Request {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

const VALID_BODY = {
  name: "Maria Santos",
  email: "maria@example.com",
  message: "Hi Jed, we reviewed your FurFeel and HydroGate projects and would love to interview you.",
  company: "",
};

describe("POST /api/contact", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    resetRateLimiter();
    sendMock.mockReset();
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("returns 400 with field errors for invalid payloads", async () => {
    const res = await POST(
      makeRequest({
        name: "J",
        email: "not-an-email",
        message: "short",
      })
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.errors).toBeDefined();
  });

  it("silently returns 200 without sending email when honeypot is populated", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    const res = await POST(
      makeRequest({
        ...VALID_BODY,
        company: "Spam Corp LLC",
      })
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ ok: true });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("enforces 5 requests per 10 minutes per IP and returns 429 with Retry-After", async () => {
    for (let i = 0; i < 5; i++) {
      const okRes = await POST(makeRequest(VALID_BODY, "198.51.100.77"));
      expect(okRes.status).toBe(200);
    }

    const blocked = await POST(makeRequest(VALID_BODY, "198.51.100.77"));
    expect(blocked.status).toBe(429);
    const retryAfter = Number(blocked.headers.get("Retry-After"));
    expect(Number.isFinite(retryAfter)).toBe(true);
    expect(retryAfter).toBeGreaterThan(0);
  });

  it("returns 503 in production when RESEND_API_KEY is missing", async () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = "production";
    const res = await POST(makeRequest(VALID_BODY, "198.51.100.88"));
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  it("delivers email via Resend when configured and returns 200", async () => {
    process.env.RESEND_API_KEY = "re_live_mock";
    sendMock.mockResolvedValueOnce({ data: { id: "email_123" }, error: null });

    const res = await POST(makeRequest(VALID_BODY, "198.51.100.99"));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ ok: true });
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock.mock.calls[0][0]).toMatchObject({
      to: "jedgabrielmalonzo@gmail.com",
      replyTo: "maria@example.com",
    });
  });
});
