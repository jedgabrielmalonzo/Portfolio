"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Cpu,
  Gamepad2,
  Globe,
  ShoppingBag,
  Smartphone,
  Ticket,
  Warehouse,
} from "lucide-react";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { filterProjectsByCategory } from "@/lib/portfolio";
import { cn } from "@/lib/utils";
import type { EnrichedProject, ProjectCategory } from "@/types/portfolio";

const FILTER_TABS: Array<ProjectCategory | "All"> = [
  "All",
  "IoT & Mobile",
  "Full-Stack Web",
  "AI & Games",
];

function getProjectIcon(slug: string) {
  switch (slug) {
    case "furfeel":
      return Cpu;
    case "resumate":
      return Bot;
    case "parago":
      return Smartphone;
    case "hydrogate":
      return Cpu;
    case "jayjef-ims":
      return Warehouse;
    case "peakph-commerce":
      return ShoppingBag;
    case "aurora-box":
      return Ticket;
    case "classroom-confidential":
      return Gamepad2;
    default:
      return Globe;
  }
}

export function ProjectsSection({ projects }: { projects: EnrichedProject[] }) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [activeProject, setActiveProject] = useState<EnrichedProject | null>(null);

  const visibleProjects = filterProjectsByCategory(projects, selectedCategory);

  return (
    <section id="projects" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl">
          <span className="block text-[var(--text-ink)]">RECENT</span>
          <span className="block text-[var(--text-subtle)]">PROJECTS</span>
        </h2>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(tab)}
                className={cn(
                  "relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                  active ? "text-white font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#00509d]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sawad Horizontal Project List */}
      <div className="mt-8 space-y-4">
        {visibleProjects.map((project, idx) => {
          const Icon = getProjectIcon(project.slug);
          return (
            <motion.button
              key={project.slug}
              type="button"
              data-testid="project-card"
              aria-label={`Open project details for ${project.title}`}
              onClick={() => setActiveProject(project)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: "easeInOut" }}
              className="group flex w-full items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-left transition-colors hover:border-[#4A90E2]/45 hover:bg-[var(--bg-surface-elevated)] sm:gap-6 sm:p-5"
            >
              {/* Left Thumbnail Logo / Fallback Icon */}
              {project.logoSrc ? (
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] sm:h-20 sm:w-20">
                  <Image
                    src={project.logoSrc}
                    alt={`${project.title} logo`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  className={cn(
                    "flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl sm:h-20 sm:w-20",
                    project.accentColor === "#00509d" ? "text-white" : "text-[#151312]"
                  )}
                  style={{ backgroundColor: project.accentColor }}
                >
                  <Icon className="h-6 w-6 stroke-[1.9]" />
                  <span className="mt-1 font-mono text-[10px] font-bold">
                    {project.year}
                  </span>
                </div>
              )}

              {/* Project Details */}
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-ink)] sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-[var(--text-muted)]">
                  {project.subtitle}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[11px] text-[var(--text-accent)]">
                    {project.logoSrc ? `${project.role} · ${project.year}` : project.role}
                  </span>
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-tertiary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Diagonal Arrow */}
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--text-accent)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
          );
        })}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      </motion.div>
    </section>
  );
}
