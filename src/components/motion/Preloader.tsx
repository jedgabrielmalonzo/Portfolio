"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GREETINGS = [
  "Hello",
  "Kamusta",
  "Namaste",
  "Olá",
  "Konnichiwa",
  "Bonjour",
];

const SESSION_KEY = "portfolio_preloader_seen";

export function Preloader() {
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">("idle");
  const [index, setIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1440);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduced || seen) {
      setPhase("done");
      return;
    }

    setViewportWidth(window.innerWidth || 1440);
    setPhase("playing");

    const stepMs = 220;
    const interval = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    const exitTimer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setPhase("exiting");
    }, GREETINGS.length * stepMs + 260);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, GREETINGS.length * stepMs + 1080);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const curveDepth = 220;
  const initialPath = `M0 0 L${viewportWidth} 0 L${viewportWidth} 100 Q${viewportWidth / 2} ${100 + curveDepth} 0 100 Z`;
  const targetPath = `M0 0 L${viewportWidth} 0 L${viewportWidth} 100 Q${viewportWidth / 2} 100 0 100 Z`;
  const isVisible = phase === "playing" || phase === "exiting";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          data-testid="preloader-overlay"
          initial={{ y: 0 }}
          animate={{ y: phase === "exiting" ? "-115%" : 0 }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151312] pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f46c38]" />
            <span>{GREETINGS[index]}</span>
          </div>

          <svg
            className="pointer-events-none absolute top-[calc(100%-1px)] left-0 h-44 w-full fill-[#151312]"
            viewBox={`0 0 ${viewportWidth} 320`}
            preserveAspectRatio="none"
          >
            <motion.path
              initial={{ d: initialPath }}
              animate={{ d: phase === "exiting" ? targetPath : initialPath }}
              transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
