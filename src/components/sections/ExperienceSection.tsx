"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap } from "lucide-react";
import { CertificationIssuerLogo } from "@/components/icons/CertificationIcons";
import { CERTIFICATIONS, EXPERIENCE, SEMINARS } from "@/data/credentials";
import { cn } from "@/lib/utils";

type CredentialTab = "certifications" | "seminars";

const CARD_OFFSETS: Array<{ rot: string; ty: string }> = [
  { rot: "-2deg", ty: "2px" },
  { rot: "1.8deg", ty: "-3px" },
  { rot: "-1.5deg", ty: "2px" },
  { rot: "2.1deg", ty: "-3px" },
  { rot: "-1.9deg", ty: "3px" },
  { rot: "1.6deg", ty: "-2px" },
  { rot: "-2deg", ty: "2px" },
  { rot: "1.9deg", ty: "-2px" },
  { rot: "-1.6deg", ty: "2px" },
];

export function ExperienceSection() {
  const [tab, setTab] = useState<CredentialTab>("certifications");

  return (
    <section id="experience" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      >
        <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl">
          <span className="block text-[var(--text-ink)]">EXPERIENCE</span>
          <span className="block text-[var(--text-subtle)]">&amp; CREDENTIALS</span>
        </h2>

        {/* Experience & Leadership Timeline */}
        <div className="mt-8 space-y-4">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeInOut" }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
            >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-ink)] sm:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-accent)]">
                  {item.organization}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{item.context}</p>
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1 font-mono text-xs text-[var(--text-tertiary)]">
                {item.period}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[var(--text-tertiary)]">
              {item.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A90E2]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Certifications & Seminars Tabs */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Certifications and seminars"
            className="inline-flex gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "certifications"}
              onClick={() => setTab("certifications")}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
                tab === "certifications"
                  ? "text-[#151312]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-ink)]"
              )}
            >
              {tab === "certifications" && (
                <motion.span
                  layoutId="cred-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#4A90E2]"
                />
              )}
              <Award className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Certifications</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === "seminars"}
              onClick={() => setTab("seminars")}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
                tab === "seminars"
                  ? "text-[#151312]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-ink)]"
              )}
            >
              {tab === "seminars" && (
                <motion.span
                  layoutId="cred-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#4A90E2]"
                />
              )}
              <GraduationCap className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Seminars</span>
            </button>
          </div>
        </div>

        {tab === "certifications" ? (
          <div className="mt-6 grid grid-cols-1 gap-5 py-2 sm:grid-cols-2 xl:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const offset = CARD_OFFSETS[idx % CARD_OFFSETS.length];
              const isExternal = cert.verifyUrl?.startsWith("http");
              return (
                <a
                  key={cert.id}
                  href={cert.verifyUrl ?? "#"}
                  data-testid="cert-card"
                  aria-label={`Verify ${cert.title} credential from ${cert.issuer}`}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : { target: "_blank" })}
                  style={
                    {
                      "--cert-rot": offset.rot,
                      "--cert-ty": offset.ty,
                    } as CSSProperties
                  }
                  className="cert-card group relative flex h-full flex-col items-center rounded-xl bg-gradient-to-b from-[#faf7f3] to-white px-4 py-5 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A90E2]"
                >
                  {/* Inset double border */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] rounded-lg border border-neutral-200/90 transition-colors group-hover:border-[#00509d]/35"
                  />

                  <span className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white p-1.5 shadow-2xs">
                    <CertificationIssuerLogo
                      issuerKey={cert.issuerKey}
                      className="h-6 w-6"
                    />
                  </span>

                  <h4 className="relative mt-3 text-[13px] font-semibold leading-snug text-[#151312]">
                    {cert.title}
                  </h4>

                  <p className="relative mt-1 font-mono text-[9.5px] uppercase tracking-wider text-neutral-500">
                    {cert.issuer}
                  </p>

                  <span className="relative mt-auto flex items-center justify-center pt-4 text-neutral-400 transition-colors group-hover:text-[#00509d]">
                    <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em]">
                      Verify
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SEMINARS.map((seminar) => (
              <div
                key={seminar.id}
                data-testid="seminar-card"
                data-sound="hover"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[#4A90E2]/45"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-accent)]">
                  {seminar.organizer}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text-ink)]">
                  {seminar.title}
                </h4>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <Calendar className="h-3 w-3 text-[var(--text-accent)]" />
                  {seminar.date} · {seminar.location}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      </motion.div>
    </section>
  );
}
