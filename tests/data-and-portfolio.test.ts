import { describe, expect, it } from "vitest";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATIONS, EXPERIENCE, SEMINARS } from "@/data/credentials";
import { STACK_CATEGORIES } from "@/data/stack";
import { filterProjectsByCategory, mergeGithubStats } from "@/lib/portfolio";
import type { GithubSyncPayload } from "@/types/portfolio";

describe("CV grounded data modules", () => {
  it("contains all 8 CV projects with unique slugs, verified repos, and no fabricated live URLs", () => {
    expect(PROJECTS).toHaveLength(8);
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(8);

    for (const project of PROJECTS) {
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\//);
      expect(project.repoFullName).toMatch(/^[^/]+\/[^/]+$/);
      expect("liveUrl" in project).toBe(false);
    }

    const hydroGate = PROJECTS.find((p) => p.slug === "hydrogate");
    expect(hydroGate?.repoFullName).toBe("KingAB004/Hydro-Gate-Iot");
  });

  it("contains exact counts of experience, certifications, seminars, and stack categories", () => {
    expect(EXPERIENCE).toHaveLength(3);
    expect(CERTIFICATIONS).toHaveLength(8);
    expect(SEMINARS).toHaveLength(4);
    expect(STACK_CATEGORIES).toHaveLength(4);
  });

  it("protects private street address and personal cell number in public PROFILE", () => {
    const serialized = JSON.stringify(PROFILE);
    expect(serialized).not.toMatch(/Kingsville/i);
    expect(serialized).not.toMatch(/Block 4/i);
    expect(serialized).not.toMatch(/960\s*564/);
    expect(PROFILE.email).toBe("jedgabrielmalonzo@gmail.com");
    expect(PROFILE.linkedinUrl).toBe(
      "https://www.linkedin.com/in/jed-gabriel-malonzo-3990a3359/"
    );
  });
});

describe("portfolio filtering and GitHub stats merge", () => {
  it("filters projects cleanly by category and returns all under All", () => {
    expect(filterProjectsByCategory(PROJECTS, "All")).toHaveLength(8);
    expect(filterProjectsByCategory(PROJECTS, "IoT & Mobile")).toHaveLength(3);
    expect(filterProjectsByCategory(PROJECTS, "Full-Stack Web")).toHaveLength(3);
    expect(filterProjectsByCategory(PROJECTS, "AI & Games")).toHaveLength(2);
  });

  it("merges live GitHub star counts case-insensitively and preserves fallback stars", () => {
    const payload: GithubSyncPayload = {
      publicRepos: 29,
      followers: 4,
      fallback: false,
      fetchedAt: "2026-11-30T12:00:00.000Z",
      reposByFullName: {
        "kingab004/hydro-gate-iot": {
          stars: 11,
          language: "Dart",
          updatedAt: "2026-11-28T00:00:00Z",
        },
      },
    };

    const merged = mergeGithubStats(PROJECTS, payload);
    const hydro = merged.find((p) => p.slug === "hydrogate");
    const resumate = merged.find((p) => p.slug === "resumate");

    expect(hydro?.stars).toBe(11);
    expect(hydro?.updatedAt).toBe("2026-11-28T00:00:00Z");
    expect(resumate?.stars).toBe(1);
  });
});
