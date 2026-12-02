"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { getTechIconKey, TechIcon } from "@/components/icons/TechIcons";
import type { EnrichedProject } from "@/types/portfolio";

interface ProjectModalProps {
  project: EnrichedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-surface)] p-6 text-[var(--text-ink)] shadow-2xl focus:outline-none sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                {project.logoSrc && (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] sm:h-16 sm:w-16">
                    <Image
                      src={project.logoSrc}
                      alt={`${project.title} logo`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    <span>{project.year}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-ink)] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-accent)]">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-pill-subtle)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-inset)] hover:text-[var(--text-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A90E2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Role:{" "}
              </span>
              <span className="font-medium text-[var(--text-ink)]">{project.role}</span>
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Key Engineering Contributions
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A90E2]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Technologies
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => {
                  const iconKey = getTechIconKey(tech);
                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-ink)]"
                    >
                      {iconKey && <TechIcon icon={iconKey} className="h-4 w-4 shrink-0" />}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-start border-t border-[var(--border-subtle)] pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00509d] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" />
                View Repository on GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
