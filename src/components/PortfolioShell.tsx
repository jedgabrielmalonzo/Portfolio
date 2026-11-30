"use client";

import { MotionConfig } from "framer-motion";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { CrosshairCursor } from "@/components/motion/CrosshairCursor";
import { Preloader } from "@/components/motion/Preloader";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileCard } from "@/components/sections/ProfileCard";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import type { EnrichedProject } from "@/types/portfolio";

interface PortfolioShellProps {
  publicReposCount: number;
  projects: EnrichedProject[];
}

export function PortfolioShell({
  publicReposCount,
  projects,
}: PortfolioShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CrosshairCursor />
      <FloatingNav activeRoute="/" />

      <main className="mx-auto max-w-6xl px-4 pt-28 pb-12 sm:px-6 lg:pt-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
          <ProfileCard />

          <div className="min-w-0 space-y-24">
            <HeroSection publicReposCount={publicReposCount} />
            <ProjectsSection projects={projects} />
            <ExperienceSection />
            <TechStackSection />
            <ContactSection />
          </div>
        </div>
      </main>

      <Footer />
    </MotionConfig>
  );
}
