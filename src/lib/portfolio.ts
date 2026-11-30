import type {
  EnrichedProject,
  GithubSyncPayload,
  ProjectCategory,
  ProjectItem,
} from "@/types/portfolio";

export function filterProjectsByCategory<T extends ProjectItem>(
  projects: T[],
  category: ProjectCategory | "All"
): T[] {
  if (category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function mergeGithubStats(
  projects: ProjectItem[],
  github: GithubSyncPayload
): EnrichedProject[] {
  return projects.map((project) => {
    const key = project.repoFullName.toLowerCase();
    const live = github.reposByFullName[key];
    return {
      ...project,
      stars: live ? live.stars : project.fallbackStars,
      updatedAt: live?.updatedAt,
    };
  });
}

export function buildFallbackGithubPayload(publicReposCount: number): GithubSyncPayload {
  return {
    publicRepos: publicReposCount,
    followers: 2,
    fallback: true,
    fetchedAt: new Date().toISOString(),
    reposByFullName: {},
  };
}
