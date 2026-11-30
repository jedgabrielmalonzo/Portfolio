import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfileCard } from "@/components/sections/ProfileCard";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { getTechIconKey } from "@/components/icons/TechIcons";
import { PROJECTS } from "@/data/projects";
import { mergeGithubStats } from "@/lib/portfolio";
import { buildFallbackGithubPayload } from "@/lib/portfolio";

describe("ProfileCard", () => {
  it("renders unboxed lanyard badge with headshot, jm. panel, tagline, barcode, and 3 single-row links", () => {
    render(<ProfileCard />);
    expect(screen.getByText("Jed Gabriel Malonzo")).toBeInTheDocument();
    expect(
      screen.getByText(/A Software Developer building practical web, mobile, and smart systems\./i)
    ).toBeInTheDocument();
    expect(screen.getByText("PERSONAL ID")).toBeInTheDocument();
    expect(screen.getByText("001 / JAY")).toBeInTheDocument();
    expect(screen.getByText("jay.")).toBeInTheDocument();
    expect(screen.getByText("NICE TO MEET YOU")).toBeInTheDocument();
    expect(screen.getByText("ALL ACCESS")).toBeInTheDocument();
    expect(
      screen.getByText("Click and drag the badge to swing it.")
    ).toBeInTheDocument();
    expect(screen.getByTestId("badge-barcode")).toBeInTheDocument();
    const barcode = screen.getByTestId("badge-barcode");
    const vbWidth = Number((barcode.getAttribute("viewBox") || "").split(" ")[2]);
    const rects = Array.from(barcode.querySelectorAll("rect"));
    const maxRight = Math.max(
      ...rects.map((r) => Number(r.getAttribute("x")) + Number(r.getAttribute("width")))
    );
    expect(maxRight).toBeLessThanOrEqual(vbWidth);

    expect(screen.getByTestId("lanyard-strap")).toBeInTheDocument();
    const strapPath = screen
      .getByTestId("lanyard-strap")
      .querySelector("path");
    expect(strapPath?.getAttribute("d")).toMatch(/^M 170 0\b/);

    const stage = screen.getByTestId("lanyard-stage");
    expect(stage.className).toContain("overflow-visible");
    const aside = stage.closest("aside");
    expect(aside?.className).toContain("lg:top-0");
    expect(aside?.className).toContain("lg:-mt-32");

    const linkedinLink = screen.getByRole("link", { name: /LinkedIn/i });
    const linkedinIcon = linkedinLink.querySelector("svg");
    expect(linkedinIcon).not.toBeNull();
    expect(linkedinIcon?.getAttribute("class")).toContain("shrink-0");

    const img = screen.getByRole("img", { name: /Jed Gabriel Malonzo/i });
    expect(img.getAttribute("src")).toBe("/images/profile.jpg");

    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/jedgabrielmalonzo"
    );
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jed-gabriel-malonzo-3990a3359/"
    );
    expect(screen.getByRole("link", { name: /View CV/i })).toHaveAttribute(
      "href",
      "/cv"
    );
  });

  it("ignores hover movement and moves freely only on left-click drag", () => {
    render(<ProfileCard />);
    const card = screen.getByTestId("lanyard-card");

    // Hovering / moving cursor over the card without left click must NOT move it
    fireEvent.pointerEnter(card, { clientX: 150, clientY: 220 });
    fireEvent.pointerMove(card, { clientX: 250, clientY: 260 });
    expect(card.style.transform).toBe("");

    // Right click drag must NOT move it
    fireEvent.pointerDown(card, { button: 2, clientX: 150, clientY: 220 });
    fireEvent.pointerMove(window, { clientX: 280, clientY: 290 });
    expect(card.style.transform).toBe("");

    // Left click drag moves card freely in 2D
    fireEvent.pointerDown(card, { button: 0, clientX: 150, clientY: 220 });
    fireEvent.pointerMove(window, { clientX: 310, clientY: 295 });
    expect(card.style.transform).toMatch(/translate3d\(160\.00px,\s*75\.00px,\s*0\)/);
    fireEvent.pointerUp(window);
  });

  it("supports editable name and accentColor props", () => {
    render(<ProfileCard name="Jed Malonzo" accentColor="#00509d" />);
    expect(screen.getByText("Jed Malonzo")).toBeInTheDocument();
    const panel = screen.getByTestId("badge-accent-panel");
    expect(panel).toHaveStyle({ backgroundColor: "rgb(0, 80, 157)" });
  });
});

describe("HeroSection", () => {
  it("renders stacked Sawad headline, live repo metric, and clean bento cards without background SVGs", () => {
    render(<HeroSection publicReposCount={29} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /SOFTWARE/i
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /DEVELOPER/i
    );
    expect(screen.getByText("+29")).toBeInTheDocument();

    const webCard = screen
      .getByText(/FULL-STACK WEB & MOBILE/i)
      .closest("a");
    const iotCard = screen
      .getByText(/IOT, AI & CLOUD SYSTEMS/i)
      .closest("a");
    expect(webCard).not.toBeNull();
    expect(iotCard).not.toBeNull();
    expect(webCard?.querySelectorAll("svg.pointer-events-none")).toHaveLength(0);
    expect(iotCard?.querySelectorAll("svg.pointer-events-none")).toHaveLength(0);
  });
});

describe("ProjectsSection and ProjectModal", () => {
  const enrichedProjects = mergeGithubStats(
    PROJECTS,
    buildFallbackGithubPayload(27)
  );

  it("renders all 8 CV projects with actual project logos and filters accurately by category tab", () => {
    render(<ProjectsSection projects={enrichedProjects} />);

    expect(screen.getAllByTestId("project-card")).toHaveLength(8);
    expect(screen.queryByTestId("project-star-badge")).not.toBeInTheDocument();

    expect(screen.getByAltText("FurFeel logo")).toHaveAttribute(
      "src",
      "/images/projects/furfeel.png"
    );
    expect(screen.getByAltText("ResuMate logo")).toHaveAttribute(
      "src",
      "/images/projects/resumate.png"
    );
    expect(screen.getByAltText("ParaGo logo")).toHaveAttribute(
      "src",
      "/images/projects/parago.png"
    );
    expect(screen.getByAltText("HydroGate logo")).toHaveAttribute(
      "src",
      "/images/projects/hydrogate.png"
    );
    expect(screen.getByAltText("JayJef Auto Parts IMS logo")).toHaveAttribute(
      "src",
      "/images/projects/jayjef-ims.png"
    );
    expect(screen.getByAltText("PeakPH Commerce logo")).toHaveAttribute(
      "src",
      "/images/projects/peakph-commerce.png"
    );
    expect(screen.getByAltText("Aurora Box logo")).toHaveAttribute(
      "src",
      "/images/projects/aurora-box.png"
    );
    expect(screen.getByAltText("Classroom Confidential logo")).toHaveAttribute(
      "src",
      "/images/projects/classroom-confidential.jpg"
    );
    expect(fs.existsSync(path.resolve(process.cwd(), "src/app/icon.png"))).toBe(true);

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
    expect(within(dialog).queryByText("IoT & Mobile")).not.toBeInTheDocument();
    expect(within(dialog).getByAltText("FurFeel logo")).toHaveAttribute(
      "src",
      "/images/projects/furfeel.png"
    );
    expect(
      within(dialog).queryByText("jedgabrielmalonzo/furfeel-capstone")
    ).not.toBeInTheDocument();
    for (const tech of [
      "ESP32",
      "Flutter",
      "React",
      "Supabase",
      "Machine Learning",
      "IoT Sensors",
    ]) {
      const techLabel = within(dialog).getByText(tech);
      expect(techLabel.parentElement?.querySelector("svg")).not.toBeNull();
    }
    const roleLabel = within(dialog).getByText("Main Developer & Academic Team Leader");
    expect(roleLabel.parentElement?.className).not.toContain("border");
    expect(roleLabel.parentElement?.className).not.toContain("rounded-xl");
    expect(roleLabel.parentElement?.className).not.toContain("bg-[#151312]");
    const repoLink = screen.getByRole("link", { name: /View Repository on GitHub/i });
    expect(repoLink).toHaveAttribute("href", "https://github.com/jedgabrielmalonzo/furfeel-capstone");
    expect(repoLink.parentElement?.className).toContain("justify-start");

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

  it("maps every project technology across all 8 projects to a tech icon", () => {
    for (const project of PROJECTS) {
      for (const tech of project.technologies) {
        expect(getTechIconKey(tech), `Missing tech icon for "${tech}"`).not.toBeNull();
      }
    }
  });
});
