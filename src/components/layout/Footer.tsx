import Link from "next/link";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 py-10 text-xs text-[#998f8f] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <span className="hidden font-mono text-[11px] text-[#6a6b6e] md:inline">
            Shift+C: Toggle Crosshair
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <Link href="/cv" className="transition-colors hover:text-[#f46c38]">
            Printable CV
          </Link>
        </div>
      </div>
    </footer>
  );
}
