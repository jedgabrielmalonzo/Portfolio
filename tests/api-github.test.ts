import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/github/route";

describe("GET /api/github", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("merges user repos and HydroGate collaborator repo when GitHub API responds 200", async () => {
    global.fetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/users/jedgabrielmalonzo")) {
        return new Response(
          JSON.stringify({ public_repos: 28, followers: 5 }),
          { status: 200 }
        );
      }
      if (url.includes("/users/jedgabrielmalonzo/repos")) {
        return new Response(
          JSON.stringify([
            {
              full_name: "jedgabrielmalonzo/ResuMate-AI-Resume-Builder",
              stargazers_count: 7,
              language: "TypeScript",
              updated_at: "2026-11-29T10:00:00Z",
            },
          ]),
          { status: 200 }
        );
      }
      if (url.endsWith("/repos/KingAB004/Hydro-Gate-Iot")) {
        return new Response(
          JSON.stringify({
            full_name: "KingAB004/Hydro-Gate-Iot",
            stargazers_count: 9,
            language: "Dart",
            updated_at: "2026-11-28T08:00:00Z",
          }),
          { status: 200 }
        );
      }
      return new Response("Not found", { status: 404 });
    }) as typeof fetch;

    const response = await GET();
    expect(response.status).toBe(200);
    const data = await response.json();

    expect(data.fallback).toBe(false);
    expect(data.publicRepos).toBe(28);
    expect(data.followers).toBe(5);
    expect(data.reposByFullName["jedgabrielmalonzo/resumate-ai-resume-builder"].stars).toBe(7);
    expect(data.reposByFullName["kingab004/hydro-gate-iot"].stars).toBe(9);
  });

  it("returns fallback payload with 200 status when GitHub rate limits or fails", async () => {
    global.fetch = vi.fn(async () => new Response("rate limited", { status: 403 })) as typeof fetch;

    const response = await GET();
    expect(response.status).toBe(200);
    const data = await response.json();

    expect(data.fallback).toBe(true);
    expect(data.publicRepos).toBe(27);
  });

  it("still returns user repos if only the collaborator HydroGate endpoint fails", async () => {
    global.fetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/users/jedgabrielmalonzo")) {
        return new Response(
          JSON.stringify({ public_repos: 27, followers: 3 }),
          { status: 200 }
        );
      }
      if (url.includes("/users/jedgabrielmalonzo/repos")) {
        return new Response(
          JSON.stringify([
            {
              full_name: "jedgabrielmalonzo/furfeel-capstone",
              stargazers_count: 4,
              language: "Dart",
              updated_at: "2026-11-30T01:00:00Z",
            },
          ]),
          { status: 200 }
        );
      }
      return new Response("Forbidden", { status: 403 });
    }) as typeof fetch;

    const response = await GET();
    expect(response.status).toBe(200);
    const data = await response.json();

    expect(data.fallback).toBe(true);
    expect(data.reposByFullName["jedgabrielmalonzo/furfeel-capstone"].stars).toBe(4);
    expect(data.reposByFullName["kingab004/hydro-gate-iot"]).toBeUndefined();
  });

  it("passes an AbortSignal timeout to GitHub fetches and falls back cleanly on abort", async () => {
    const seenSignals: Array<AbortSignal | null | undefined> = [];
    const fetchSpy = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      seenSignals.push(init?.signal);
      throw new DOMException("The operation was aborted due to timeout", "TimeoutError");
    });
    global.fetch = fetchSpy as typeof fetch;

    const response = await GET();
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.fallback).toBe(true);
    expect(data.publicRepos).toBe(27);
    expect(fetchSpy).toHaveBeenCalledTimes(3);
    for (const sig of seenSignals) {
      expect(sig).toBeInstanceOf(AbortSignal);
    }
  });
});
