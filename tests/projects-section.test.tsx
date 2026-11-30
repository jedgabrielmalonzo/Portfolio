import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfileCard } from "@/components/sections/ProfileCard";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PROJECTS } from "@/data/projects";
import { mergeGithubStats } from "@/lib/portfolio";
import { buildFallbackGithubPayload } from "@/lib/portfolio";

describe("ProfileCard", () => {
  it("renders Jed's portrait, bio, location, and verified social links without availability badge", () => {
    render(<ProfileCard />);
    expect(screen.getByText("Jed Gabriel Malonzo")).toBeInTheDocument();
    expect(screen.getByText(/Antipolo City, Philippines/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/Available for OJT & Software Roles/i)
    ).not.toBeInTheDocument();

    const img = screen.getByRole("img", { name: /Jed Gabriel Malonzo/i });
    expect(img.getAttribute("src")).toMatch(/profile\.jpg/);

    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/jedgabrielmalonzo"
    );
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jed-gabriel-malonzo-3990a3359/"
    );
    expect(screen.getByRole("link", { name: /View CV/i })).toHaveAttribute(
      "href",
      "/cv"
    );
  });
});

describe("HeroSection", () => {
  it("renders stacked Sawad headline, live repo metric, and orange/lime bento cards", () => {
    render(<HeroSection publicReposCount={29} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /SOFTWARE &/i
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /IOT DEVELOPER/i
    );
    expect(screen.getByText("+29")).toBeInTheDocument();
    expect(screen.getByText(/FULL-STACK WEB & MOBILE/i)).toBeInTheDocument();
    expect(screen.getByText(/IOT, AI & CLOUD SYSTEMS/i)).toBeInTheDocument();
  });
});

describe("ProjectsSection and ProjectModal", () => {
  const enrichedProjects = mergeGithubStats(
    PROJECTS,
    buildFallbackGithubPayload(27)
  );

  it("renders all 8 CV projects without star badges and filters accurately by category tab", () => {
    render(<ProjectsSection projects={enrichedProjects} />);

    expect(screen.getAllByTestId("project-card")).toHaveLength(8);
    expect(screen.queryByTestId("project-star-badge")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Full-Stack Web" }));
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
    expect(screen.getByText("JayJef Auto Parts IMS")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "IoT & Mobile" }));
    expect(screen.getAllByTestId("project-card")).toHaveLength(3);
    expect(screen.getByText("FurFeel")).toBeInTheDocument();
    expect(screen.getByText("HydroGate")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "AI & Games" }));
    expect(screen.getAllByTestId("project-card")).toHaveLength(2);
    expect(screen.getByText("ResuMate")).toBeInTheDocument();
  });

  it("opens ProjectModal on card click and closes cleanly on Escape", async () => {
    render(<ProjectsSection projects={enrichedProjects} />);

    const trigger = screen.getByRole("button", {
      name: /Open project details for FurFeel/i,
    });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent("Main Developer & Academic Team Leader");
    expect(
      screen.getByRole("link", { name: /View Repository on GitHub/i })
    ).toHaveAttribute("href", "https://github.com/jedgabrielmalonzo/furfeel-capstone");

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(trigger);
  });
});
