import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] py-10 text-xs text-[var(--text-muted)] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
