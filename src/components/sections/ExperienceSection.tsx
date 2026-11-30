"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE, SEMINARS } from "@/data/credentials";
import { cn } from "@/lib/utils";

type CredentialTab = "certifications" | "seminars";

export function ExperienceSection() {
  const [tab, setTab] = useState<CredentialTab>("certifications");

  return (
    <section id="experience" className="scroll-mt-28">
      <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl">
        <span className="block text-white">EXPERIENCE</span>
        <span className="block text-[#6a6b6e]">&amp; CREDENTIALS</span>
      </h2>

      {/* Experience & Leadership Timeline */}
      <div className="mt-8 space-y-4">
        {EXPERIENCE.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="rounded-2xl border border-white/[0.08] bg-[#1c1a19] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#f46c38]">
                  {item.organization}
                </p>
                <p className="text-xs text-[#998f8f]">{item.context}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-[#151312] px-3 py-1 font-mono text-xs text-[#c9c2c2]">
                {item.period}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#c9c2c2]">
              {item.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c5ff41]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#151312] px-2.5 py-0.5 font-mono text-[11px] text-[#998f8f]"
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
            className="inline-flex gap-1.5 rounded-2xl border border-white/10 bg-[#1c1a19] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "certifications"}
              onClick={() => setTab("certifications")}
              data-cursor="interactive"
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
                tab === "certifications"
                  ? "text-[#151312]"
                  : "text-[#998f8f] hover:text-white"
              )}
            >
              {tab === "certifications" && (
                <motion.span
                  layoutId="cred-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#c5ff41]"
                />
              )}
              <Award className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">
                Certifications ({CERTIFICATIONS.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === "seminars"}
              onClick={() => setTab("seminars")}
              data-cursor="interactive"
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors",
                tab === "seminars"
                  ? "text-[#151312]"
                  : "text-[#998f8f] hover:text-white"
              )}
            >
              {tab === "seminars" && (
                <motion.span
                  layoutId="cred-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#c5ff41]"
                />
              )}
              <GraduationCap className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Seminars ({SEMINARS.length})</span>
            </button>
          </div>
        </div>

        {tab === "certifications" ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                data-testid="cert-card"
                className="rounded-2xl border border-white/[0.08] bg-[#1c1a19] p-4 transition-colors hover:border-[#c5ff41]/40"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f46c38]">
                  {cert.issuer}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold leading-snug text-white">
                  {cert.title}
                </h4>
                <p className="mt-2 font-mono text-[11px] text-[#998f8f]">
                  Issued {cert.issued}
                  {cert.expires ? ` · Expires ${cert.expires}` : ""}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SEMINARS.map((seminar) => (
              <div
                key={seminar.id}
                data-testid="seminar-card"
                className="rounded-2xl border border-white/[0.08] bg-[#1c1a19] p-4 transition-colors hover:border-[#c5ff41]/40"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#c5ff41]">
                  {seminar.organizer}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold leading-snug text-white">
                  {seminar.title}
                </h4>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#998f8f]">
                  <Calendar className="h-3 w-3 text-[#f46c38]" />
                  {seminar.date} · {seminar.location}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
