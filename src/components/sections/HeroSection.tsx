"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface HeroSectionProps {
  publicReposCount: number;
}

export function HeroSection({ publicReposCount }: HeroSectionProps) {
  const stats = [
    { value: "+08", label: "PROJECTS\nSHIPPED" },
    { value: "+07", label: "CLOUD & AI\nCERTIFICATIONS" },
    { value: `+${publicReposCount}`, label: "PUBLIC GITHUB\nREPOSITORIES" },
  ];

  return (
    <section id="home" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl xl:text-[72px]">
          <span className="block text-white">SOFTWARE &amp;</span>
          <span className="block text-[#6a6b6e]">IOT DEVELOPER</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#998f8f] sm:text-lg">
          {PROFILE.careerObjective}
        </p>

        {/* Sawad Metric Strip */}
        <div className="mt-10 grid grid-cols-3 gap-4 sm:max-w-lg sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-1.5 whitespace-pre-line font-mono text-[11px] font-medium uppercase tracking-wider text-[#998f8f]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Sawad Orange & Lime Bento Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.a
            href="#projects"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            data-cursor="interactive"
            className="group relative overflow-hidden rounded-2xl bg-[#f46c38] p-6 text-[#151312]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 240 120"
              className="pointer-events-none absolute -right-8 -bottom-6 h-36 w-52 opacity-20"
              fill="none"
            >
              <path
                d="M10 100C55 30 120 90 220 20"
                stroke="#151312"
                strokeWidth="3"
              />
              <path
                d="M10 118C65 48 130 108 230 38"
                stroke="#151312"
                strokeWidth="2"
              />
            </svg>
            <div className="flex items-start justify-between">
              <Layers className="h-7 w-7 stroke-[1.75]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#151312]/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h2 className="mt-8 font-display text-lg font-bold uppercase leading-tight tracking-tight">
              FULL-STACK WEB &amp; MOBILE
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#151312]/75">
              React, Next.js, Flutter, React Native, Node.js
            </p>
          </motion.a>

          <motion.a
            href="#stack"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            data-cursor="interactive"
            className="group relative overflow-hidden rounded-2xl bg-[#c5ff41] p-6 text-[#151312]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 220 120"
              className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-48 opacity-20"
              fill="none"
            >
              <rect x="20" y="20" width="56" height="56" rx="10" stroke="#151312" strokeWidth="2.5" />
              <rect x="92" y="42" width="56" height="56" rx="10" stroke="#151312" strokeWidth="2.5" />
              <rect x="164" y="14" width="44" height="44" rx="8" stroke="#151312" strokeWidth="2.5" />
            </svg>
            <div className="flex items-start justify-between">
              <Cpu className="h-7 w-7 stroke-[1.75]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#151312]/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h2 className="mt-8 font-display text-lg font-bold uppercase leading-tight tracking-tight">
              IOT, AI &amp; CLOUD SYSTEMS
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#151312]/75">
              ESP32, Supabase, Gemini AI, PaddleOCR, OCI &amp; SAP
            </p>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
