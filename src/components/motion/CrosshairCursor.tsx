"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CrosshairCursor() {
  const [eligible, setEligible] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [activeTarget, setActiveTarget] = useState(false);
  const [visible, setVisible] = useState(false);
  const coordsRef = useRef<HTMLSpanElement>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 700, damping: 42, mass: 0.25 });
  const y = useSpring(rawY, { stiffness: 700, damping: 42, mass: 0.25 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEligible(finePointer && !reducedMotion);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
        )
      ) {
        return;
      }
      if (event.shiftKey && event.key.toLowerCase() === "c") {
        setEnabled((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (eligible && enabled) {
      root.setAttribute("data-custom-crosshair", "active");
    } else {
      root.removeAttribute("data-custom-crosshair");
    }
    return () => {
      root.removeAttribute("data-custom-crosshair");
    };
  }, [eligible, enabled]);

  useEffect(() => {
    if (!eligible || !enabled) return;

    const onMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      if (coordsRef.current) {
        coordsRef.current.textContent = `X:${Math.round(event.clientX)
          .toString()
          .padStart(4, "0")} Y:${Math.round(event.clientY)
          .toString()
          .padStart(4, "0")}`;
      }

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')
      );
      setActiveTarget(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [eligible, enabled, rawX, rawY]);

  if (!eligible || !enabled) {
    return null;
  }

  return (
    <div
      data-testid="crosshair-cursor"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block print:hidden"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 150ms ease" }}
    >
      {/* Horizontal & Vertical viewport hairlines */}
      <motion.div
        style={{ y }}
        className="fixed inset-x-0 top-0 h-px bg-white/[0.08]"
      />
      <motion.div
        style={{ x }}
        className="fixed inset-y-0 left-0 w-px bg-white/[0.08]"
      />

      {/* Center Reticle + Coordinate badge */}
      <motion.div
        style={{ x, y }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`relative flex items-center justify-center transition-all duration-150 ${
            activeTarget ? "h-8 w-8" : "h-5 w-5"
          }`}
        >
          <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-[#f46c38]" />
          <span className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-[#f46c38]" />
          <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-[#f46c38]" />
          <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-[#f46c38]" />
          <span
            className={`rounded-full transition-transform duration-150 ${
              activeTarget
                ? "h-1.5 w-1.5 scale-125 bg-[#c5ff41]"
                : "h-1 w-1 bg-[#f46c38]"
            }`}
          />
        </div>

        <span
          ref={coordsRef}
          className="absolute top-5 left-4 whitespace-nowrap rounded bg-[#151312]/80 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-[#998f8f] border border-white/10"
        >
          X:0000 Y:0000
        </span>
      </motion.div>
    </div>
  );
}
