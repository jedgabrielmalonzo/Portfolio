import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PortfolioShell } from "@/components/PortfolioShell";
import { PROJECTS } from "@/data/projects";
import { buildFallbackGithubPayload, mergeGithubStats } from "@/lib/portfolio";

describe("ExperienceSection", () => {
  it("renders all 3 experience roles, 9 certifications, and switches to 4 seminars", () => {
    render(<ExperienceSection />);

    expect(
      screen.getByText(/Main Developer & Academic Project Team Leader — FurFeel/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Main Developer — Inventory Management System/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Member — AWS Student Organization/i)).toBeInTheDocument();

    expect(screen.getAllByTestId("cert-card")).toHaveLength(9);
    expect(
      screen.getByText(/SAP Certified – SAP Generative AI Developer – ABAP Cloud/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Networking Basics/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Enterprise Design Thinking Practitioner/i)
    ).toBeInTheDocument();

    const certTab = screen.getByRole("tab", { name: /^Certifications$/i });
    const seminarTab = screen.getByRole("tab", { name: /^Seminars$/i });
    expect(certTab).toHaveTextContent("Certifications");
    expect(seminarTab).toHaveTextContent("Seminars");

    fireEvent.click(seminarTab);
    expect(screen.getAllByTestId("seminar-card")).toHaveLength(4);
    expect(
      screen.getByText(/T\.I\.P\. TechX Summit 2026: Creating What's Next/i)
    ).toBeInTheDocument();
  });

  it("renders tilted verify certification cards as external links without flanking laurel icons", () => {
    render(<ExperienceSection />);

    const certCards = screen.getAllByTestId("cert-card");
    expect(certCards).toHaveLength(9);

    const sapCard = certCards[0];
    expect(sapCard.tagName).toBe("A");
    const verifyLabel = within(sapCard).getByText(/Verify/i);
    expect(verifyLabel).toBeInTheDocument();
    expect(verifyLabel.parentElement?.querySelectorAll("svg")).toHaveLength(0);
    expect(sapCard.className).not.toContain("-m-1.5");

    // SAP cert links to Credly (external)
    expect(sapCard).toHaveAttribute(
      "href",
      "https://www.credly.com/badges/102174f9-2e18-439a-8951-957475863475/public_url"
    );
    expect(sapCard).toHaveAttribute("target", "_blank");
    expect(sapCard).toHaveAttribute("rel", "noopener noreferrer");

    // ADBI cert links to the local PDF
    const adbiCard = certCards[6];
    expect(adbiCard).toHaveAttribute("href", "/certificates/adbi-cybersecurity.pdf");
    expect(adbiCard).toHaveAttribute("target", "_blank");

    // Cisco Networking Basics cert links to Credly (external)
    const ciscoCard = certCards[7];
    expect(ciscoCard).toHaveAttribute(
      "href",
      "https://www.credly.com/badges/b66cf76d-f870-42f2-9cf4-d5efa55fcdc6/linked_in?t=tpdi85"
    );
    expect(ciscoCard).toHaveAttribute("target", "_blank");
    expect(ciscoCard).toHaveAttribute("rel", "noopener noreferrer");

    // IBM Enterprise Design Thinking Practitioner cert links to Credly (external)
    const ibmCard = certCards[8];
    expect(ibmCard).toHaveAttribute(
      "href",
      "https://www.credly.com/badges/14cee3cc-70f6-430f-a941-d7a9a7b51139/public_url"
    );
    expect(ibmCard).toHaveAttribute("target", "_blank");
    expect(ibmCard).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("TechStackSection", () => {
  it("renders updated 2-column categories without MY STACK badge and uses geometric vector icons", () => {
    const { container } = render(<TechStackSection />);

    expect(screen.queryByText(/MY STACK/i)).not.toBeInTheDocument();
    expect(screen.getByText("PROGRAMMING LANGUAGES")).toBeInTheDocument();
    expect(screen.getByText("DATABASES")).toBeInTheDocument();
    expect(screen.getByText("DEVELOPMENT TOOLS")).toBeInTheDocument();
    expect(screen.getByText("SOFTWARE & PLATFORMS")).toBeInTheDocument();

    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("Flutter")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    expect(screen.getByText("Supabase")).toBeInTheDocument();
    expect(screen.getByText("Firebase Firestore")).toBeInTheDocument();
    expect(screen.getByText("Visual Studio Code")).toBeInTheDocument();
    expect(screen.getByText("ESP32")).toBeInTheDocument();
    expect(screen.getByText("Gemini AI")).toBeInTheDocument();
    expect(screen.getByText("Kali Linux")).toBeInTheDocument();
    expect(screen.getByText("Anaconda")).toBeInTheDocument();

    // Ensure every tech icon uses geometric SVG paths/shapes rather than fallback <text> badges
    expect(container.querySelectorAll("svg text")).toHaveLength(0);
  });

  it("contains no duplicate tech names across all stack categories", async () => {
    const { STACK_CATEGORIES } = await import("@/data/stack");
    const names = STACK_CATEGORIES.flatMap((c) => c.items.map((i) => i.name.toLowerCase()));
    expect(new Set(names).size).toBe(names.length);
  });

  it("wraps PortfolioShell cleanly with reduced-motion accessibility", () => {
    const enriched = mergeGithubStats(PROJECTS, buildFallbackGithubPayload(27));
    render(<PortfolioShell publicReposCount={27} projects={enriched} />);
    expect(screen.getByText("TECH")).toBeInTheDocument();
    expect(screen.queryByText(/Available for OJT/i)).not.toBeInTheDocument();
  });
});

describe("ContactSection", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("shows validation error on short message without calling fetch", () => {
    const fetchSpy = vi.fn();
    global.fetch = fetchSpy as typeof fetch;

    render(<ContactSection />);
    expect(
      screen.queryByText(/Open to OJT internships/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/jedgabrielmalonzo@gmail\.com/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Inquiry Topic/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Freelance \/ Collab/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Alex Rivera" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Hi" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    expect(
      screen.getByText(/Please share at least 10 characters/i)
    ).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits valid contact inquiry to /api/contact and displays success banner", async () => {
    global.fetch = vi.fn(async () =>
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    ) as typeof fetch;

    render(<ContactSection />);
    expect(
      screen.queryByText(/Open to OJT internships/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/jedgabrielmalonzo@gmail\.com/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Inquiry Topic/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Freelance \/ Collab/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Alex Rivera" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: {
        value: "We have an OJT software engineering opening starting next month.",
      },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/Message sent/i);
    });
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("surfaces server error feedback when /api/contact returns 429", async () => {
    global.fetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ ok: false, message: "Too many messages sent recently." }),
        { status: 429 }
      )
    ) as typeof fetch;

    render(<ContactSection />);
    expect(
      screen.queryByText(/Open to OJT internships/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/jedgabrielmalonzo@gmail\.com/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Inquiry Topic/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Freelance \/ Collab/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Alex Rivera" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: {
        value: "Following up on a full-stack collaboration opportunity.",
      },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /Too many messages sent recently/i
      );
    });
  });
});
