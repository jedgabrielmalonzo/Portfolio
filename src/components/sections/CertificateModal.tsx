"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import {
  CertificationIssuerLogo,
  LaurelBranch,
} from "@/components/icons/CertificationIcons";
import type { CertificationItem } from "@/types/portfolio";

interface CertificateModalProps {
  certification: CertificationItem | null;
  currentIndex: number;
  totalCount: number;
  onNavigate: (nextIndex: number) => void;
  onClose: () => void;
}

/**
 * Accessible certificate & credential badge modal viewer.
 * Shows custom certificate/badge imagery when provided, or renders a structured
 * credential certificate card backed by verified portfolio/CV records.
 */
export function CertificateModal({
  certification,
  currentIndex,
  totalCount,
  onNavigate,
  onClose,
}: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = Boolean(certification);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && totalCount > 1) {
        onNavigate((currentIndex - 1 + totalCount) % totalCount);
        return;
      }

      if (event.key === "ArrowRight" && totalCount > 1) {
        onNavigate((currentIndex + 1) % totalCount);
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
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, currentIndex, totalCount, onNavigate, onClose]);

  return (
    <AnimatePresence>
      {certification && (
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
            aria-labelledby="cert-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1c1a19] p-5 text-white shadow-2xl focus:outline-none sm:p-6"
          >
            {/* Top Modal Chrome */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#998f8f]">
                Credential Badge &amp; Certificate
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#151312] text-[#998f8f] transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tactile Cream Certificate / Badge Display Frame */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#faf7f3] to-white p-6 text-center text-[#151312] shadow-lg sm:p-8">
              {/* Double inner border matching Bryl Lim card & ID badge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8px] rounded-xl border border-neutral-200/90"
              />

              {certification.badgeImage ? (
                <div className="relative z-10 space-y-5">
                  <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white p-2 shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={certification.badgeImage}
                      alt={`${certification.title} certificate`}
                      className="mx-auto max-h-72 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00509d]">
                      {certification.issuer}
                    </p>
                    <h3
                      id="cert-modal-title"
                      className="mt-1.5 font-display text-lg font-bold leading-snug text-[#151312] sm:text-xl"
                    >
                      {certification.title}
                    </h3>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex flex-col items-center">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    <LaurelBranch className="h-3.5 w-auto text-[#00509d]" />
                    <span>Official Credential Record</span>
                    <span className="inline-flex -scale-x-100">
                      <LaurelBranch className="h-3.5 w-auto text-[#00509d]" />
                    </span>
                  </div>

                  {/* Issuer Pedestal */}
                  <div className="mt-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-sm">
                    <CertificationIssuerLogo
                      issuerKey={certification.issuerKey}
                      className="h-10 w-10"
                    />
                  </div>

                  <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00509d]">
                    {certification.issuer}
                  </p>

                  {certification.credentialTrack && (
                    <p className="mt-1 text-xs font-medium text-neutral-500">
                      {certification.credentialTrack}
                    </p>
                  )}

                  <h3
                    id="cert-modal-title"
                    className="mt-3 max-w-md font-display text-xl font-bold leading-snug tracking-tight text-[#151312] sm:text-2xl"
                  >
                    {certification.title}
                  </h3>

                  <div className="my-5 h-px w-24 bg-neutral-200" />

                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                    Awarded To
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#151312]">
                    Jed Gabriel Malonzo
                  </p>
                </div>
              )}

              {/* Issued / Expiry Pill Metadata */}
              <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-neutral-600">
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1">
                  Issued {certification.issued}
                </span>
                {certification.expires ? (
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1">
                    Expires {certification.expires}
                  </span>
                ) : (
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1">
                    No Expiration
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Controls & Verification Action */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((currentIndex - 1 + totalCount) % totalCount)
                  }
                  aria-label="Previous certification"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#151312] text-[#c9c2c2] transition-colors hover:border-white/30 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 font-mono text-xs text-[#998f8f]">
                  {currentIndex + 1} / {totalCount}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex + 1) % totalCount)}
                  aria-label="Next certification"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#151312] text-[#c9c2c2] transition-colors hover:border-white/30 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {certification.verifyUrl ? (
                <a
                  href={certification.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00509d] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#4A90E2]"
                >
                  Open Official Verification
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href="/cv"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#151312] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#4A90E2] hover:text-[#4A90E2]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View on Printable CV
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
