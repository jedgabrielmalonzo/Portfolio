"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ProfileCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl bg-white p-6 text-[#151312] shadow-[0_24px_70px_rgba(0,0,0,0.45)] lg:sticky lg:top-24"
    >
      {/* Sawad-inspired decorative dashed orange arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 120"
        className="pointer-events-none absolute -top-6 -left-6 h-32 w-48 text-[#f46c38]/40"
        fill="none"
      >
        <path
          d="M12 108C20 46 82 14 174 22"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      {/* Orange Backdrop Framing Portrait */}
      <div className="relative overflow-hidden rounded-2xl bg-[#f46c38] p-3 pb-0">
        <div className="relative mx-auto aspect-[4/4.2] w-full overflow-hidden rounded-t-xl bg-white shadow-inner">
          <Image
            src={PROFILE.portraitSrc}
            alt={PROFILE.name}
            fill
            sizes="(max-width: 1024px) 100vw, 340px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>

      {/* Name, Role & Bio */}
      <div className="mt-5 text-center">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#151312]">
          {PROFILE.name}
        </h2>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#f46c38]">
          {PROFILE.degree} · TIP QC
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#555250]">
          {PROFILE.bio}
        </p>
        <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#6a6b6e]">
          <MapPin className="h-3.5 w-3.5 text-[#f46c38]" />
          {PROFILE.location}
        </p>
      </div>

      {/* Orange dashed connector flourish */}
      <div className="my-4 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="h-px flex-1 border-t border-dashed border-[#f46c38]/40" />
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f46c38]/15 text-[11px] font-bold text-[#f46c38]">
          ✦
        </span>
        <span className="h-px flex-1 border-t border-dashed border-[#f46c38]/40" />
      </div>

      {/* Social Links + Printable CV CTA */}
      <div className="flex items-center justify-center gap-2.5">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          data-cursor="interactive"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#151312]/10 bg-[#faf7f3] text-[#151312] transition-colors hover:border-[#f46c38] hover:bg-[#f46c38] hover:text-white"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          data-cursor="interactive"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#151312]/10 bg-[#faf7f3] text-[#151312] transition-colors hover:border-[#f46c38] hover:bg-[#f46c38] hover:text-white"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email"
          data-cursor="interactive"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#151312]/10 bg-[#faf7f3] text-[#151312] transition-colors hover:border-[#f46c38] hover:bg-[#f46c38] hover:text-white"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>

      <Link
        href="/cv"
        data-cursor="interactive"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#151312] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#f46c38] hover:text-[#151312]"
      >
        <FileText className="h-4 w-4" />
        View CV
      </Link>
    </motion.aside>
  );
}
