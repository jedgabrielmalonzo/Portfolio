"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/motion/Preloader";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileCard } from "@/components/sections/ProfileCard";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { scrollToSection } from "@/lib/smooth-scroll";
import type { EnrichedProject } from "@/types/portfolio";

interface PortfolioShellProps {
  publicReposCount: number;
  projects: EnrichedProject[];
}

export function PortfolioShell({
  publicReposCount,
  projects,
}: PortfolioShellProps) {
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const timer = window.setTimeout(() => {
      scrollToSection(hash);
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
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
