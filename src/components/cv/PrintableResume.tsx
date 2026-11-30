"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE, SEMINARS } from "@/data/credentials";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { STACK_CATEGORIES } from "@/data/stack";

export function PrintableResume() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-16 sm:px-6 print:max-w-none print:p-0">
      {/* Screen-only toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          data-cursor="interactive"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1c1a19] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#f46c38]"
        >
          <ArrowLeft className="h-4 w-4 text-[#f46c38]" />
          Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          data-cursor="interactive"
          className="inline-flex items-center gap-2 rounded-xl bg-[#f46c38] px-4 py-2 text-sm font-bold text-[#151312] transition-opacity hover:opacity-90"
        >
          <Printer className="h-4 w-4" />
          Print / Save PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="rounded-3xl bg-white p-7 text-[#151312] shadow-2xl sm:p-12 print:rounded-none print:p-0 print:shadow-none">
        {/* Header */}
        <header className="flex flex-col-reverse justify-between gap-6 border-b border-neutral-200 pb-6 sm:flex-row sm:items-start">
          <div>
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-[#151312]">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-sm font-bold uppercase tracking-wide text-[#f46c38]">
              {PROFILE.degree}
            </p>
            <p className="text-sm font-medium text-neutral-700">
              {PROFILE.institution}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-600">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-neutral-300"
              >
                {PROFILE.email}
              </a>
              <span>·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-neutral-300"
              >
                github.com/{PROFILE.handle}
              </a>
              <span>·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-neutral-300"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.name}
              fill
              sizes="96px"
              className="object-cover object-top"
            />
          </div>
        </header>

        {/* Career Objective */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Career Objective
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
            {PROFILE.careerObjective}
          </p>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Design Projects Completed / Research
          </h2>
          <div className="mt-3 space-y-3.5">
            {PROJECTS.map((project, idx) => (
              <div key={project.slug} data-testid="cv-project-row" className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold text-[#151312]">
                    {idx + 1}. {project.title} – {project.subtitle}
                  </p>
                  <span className="font-mono text-xs text-neutral-500">
                    {project.role}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                  {project.summary}
                </p>
                <p className="mt-1 font-mono text-[11px] text-neutral-600">
                  <strong>Technologies:</strong> {project.technologies.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Co-Curricular */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Practicum, Leadership &amp; Co-Curricular Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCE.map((item) => (
              <div key={item.id} className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold text-[#151312]">{item.role}</p>
                  <span className="font-mono text-xs text-neutral-500">
                    {item.period}
                  </span>
                </div>
                <p className="text-xs italic text-neutral-600">
                  {item.organization} · {item.context}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-neutral-700">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical & Personal Skills */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Technical Knowledge &amp; Skills
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-neutral-700 sm:grid-cols-2">
            {STACK_CATEGORIES.map((category) => (
              <p key={category.id}>
                <strong className="text-[#151312]">{category.label}:</strong>{" "}
                {category.items.map((item) => item.name).join(", ")}
              </p>
            ))}
            <p className="sm:col-span-2">
              <strong className="text-[#151312]">PERSONAL SKILLS:</strong>{" "}
              {PROFILE.personalSkills.join(", ")}
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Certifications
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} data-testid="cv-cert-row">
                <p className="font-semibold text-[#151312]">{cert.title}</p>
                <p className="text-neutral-600">
                  {cert.issuer} · Issued {cert.issued}
                  {cert.expires ? ` | Expires ${cert.expires}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Seminars */}
        <section className="mt-6">
          <h2 className="bg-neutral-100 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-neutral-800">
            Seminars &amp; Trainings Attended
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
            {SEMINARS.map((seminar) => (
              <div key={seminar.id} data-testid="cv-seminar-row">
                <p className="font-semibold text-[#151312]">{seminar.title}</p>
                <p className="text-neutral-600">
                  {seminar.organizer} · {seminar.date} · {seminar.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Reference */}
        <section className="mt-6 border-t border-neutral-200 pt-4 text-xs text-neutral-700">
          <p className="font-bold uppercase tracking-wider text-[#151312]">
            Reference
          </p>
          <p className="mt-1 font-semibold">{PROFILE.reference.name}</p>
          <p>{PROFILE.reference.title}</p>
          <p className="font-mono text-neutral-600">{PROFILE.reference.email}</p>
        </section>
      </article>
    </div>
  );
}
