import { NextResponse } from "next/server";
import { getGithubPortfolioData } from "@/lib/github";

export async function GET() {
  const payload = await getGithubPortfolioData();

  const cacheHeader = payload.fallback
    ? "public, s-maxage=120, stale-while-revalidate=600"
    : "public, s-maxage=3600, stale-while-revalidate=86400";

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": cacheHeader,
    },
  });
}
