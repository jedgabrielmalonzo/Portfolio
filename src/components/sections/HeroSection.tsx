"use client";

import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "@/lib/smooth-scroll";

interface HeroSectionProps {
  publicReposCount: number;
}

export function HeroSection({ publicReposCount }: HeroSectionProps) {
  const stats = [
    { value: "+08", label: "PROJECTS\nSHIPPED" },
    { value: "+09", label: "CLOUD & AI\nCERTIFICATIONS" },
    { value: `+${publicReposCount}`, label: "PUBLIC GITHUB\nREPOSITORIES" },
  ];

  function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    event.preventDefault();
    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, "", `#${sectionId}`);
    }
    scrollToSection(sectionId);
  }

  return (
    <section id="home" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      >
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl xl:text-[72px]">
          <span className="block text-[var(--text-ink)]">SOFTWARE</span>
          <span className="block text-[var(--text-subtle)]">DEVELOPER</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {PROFILE.careerObjective}
        </p>

        {/* Sawad Metric Strip */}
        <div className="mt-10 grid grid-cols-3 gap-4 sm:max-w-lg sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-ink)] sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-1.5 whitespace-pre-line font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Primary & Secondary Blue Bento Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.a
            href="#projects"
            onClick={(e) => handleAnchorClick(e, "projects")}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="group relative overflow-hidden rounded-2xl bg-[#00509d] p-6 text-white"
          >
            <div className="flex items-start justify-between">
              <Layers className="h-7 w-7 stroke-[1.75]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h2 className="mt-8 font-display text-lg font-bold uppercase leading-tight tracking-tight">
              FULL-STACK WEB &amp; MOBILE
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-white/80">
              React, Next.js, Flutter, React Native, Node.js
            </p>
          </motion.a>

          <motion.a
            href="#stack"
            onClick={(e) => handleAnchorClick(e, "stack")}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="group relative overflow-hidden rounded-2xl bg-[#4A90E2] p-6 text-[#151312]"
          >
            <div className="flex items-start justify-between">
              <Cpu className="h-7 w-7 stroke-[1.75]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#151312]/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h2 className="mt-8 font-display text-lg font-bold uppercase leading-tight tracking-tight">
              IOT, AI &amp; CLOUD SYSTEMS
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#151312]/80">
              ESP32, Supabase, Gemini AI, PaddleOCR, OCI &amp; SAP
            </p>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
