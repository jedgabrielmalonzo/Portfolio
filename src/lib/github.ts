import { PROFILE } from "@/data/profile";
import { buildFallbackGithubPayload } from "@/lib/portfolio";
import type { GithubRepoStats, GithubSyncPayload } from "@/types/portfolio";

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
}

interface GitHubRepoResponse {
  full_name?: string;
  stargazers_count?: number;
  language?: string | null;
  updated_at?: string;
}

function buildGithubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "jedgabrielmalonzo-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJsonSafe<T>(url: string, headers: HeadersInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getGithubPortfolioData(): Promise<GithubSyncPayload> {
  const fallbackPayload = buildFallbackGithubPayload(PROFILE.fallbackPublicRepos);
  const headers = buildGithubHeaders();

  const [user, repos, hydroGate] = await Promise.all([
    fetchJsonSafe<GitHubUserResponse>(
      `https://api.github.com/users/${PROFILE.handle}`,
      headers
    ),
    fetchJsonSafe<GitHubRepoResponse[]>(
      `https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`,
      headers
    ),
    fetchJsonSafe<GitHubRepoResponse>(
      "https://api.github.com/repos/KingAB004/Hydro-Gate-Iot",
      headers
    ),
  ]);

  const reposByFullName: Record<string, GithubRepoStats> = {};
  if (Array.isArray(repos)) {
    for (const repo of repos) {
      if (!repo.full_name) continue;
      reposByFullName[repo.full_name.toLowerCase()] = {
        stars: repo.stargazers_count ?? 0,
        language: repo.language ?? null,
        updatedAt: repo.updated_at,
      };
    }
  }

  if (hydroGate?.full_name) {
    reposByFullName[hydroGate.full_name.toLowerCase()] = {
      stars: hydroGate.stargazers_count ?? 0,
      language: hydroGate.language ?? null,
      updatedAt: hydroGate.updated_at,
    };
  }

  const anyFailed = !user || !Array.isArray(repos) || !hydroGate;

  return {
    publicRepos:
      typeof user?.public_repos === "number"
        ? user.public_repos
        : fallbackPayload.publicRepos,
    followers:
      typeof user?.followers === "number"
        ? user.followers
        : fallbackPayload.followers,
    fallback: anyFailed,
    fetchedAt: new Date().toISOString(),
    reposByFullName,
  };
}
