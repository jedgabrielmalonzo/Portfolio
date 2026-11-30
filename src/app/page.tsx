import { PortfolioShell } from "@/components/PortfolioShell";
import { PROJECTS } from "@/data/projects";
import { getGithubPortfolioData } from "@/lib/github";
import { mergeGithubStats } from "@/lib/portfolio";

export const revalidate = 3600;

export default async function HomePage() {
  const githubData = await getGithubPortfolioData();
  const projects = mergeGithubStats(PROJECTS, githubData);

  return (
    <PortfolioShell
      publicReposCount={githubData.publicRepos}
      projects={projects}
    />
  );
}
