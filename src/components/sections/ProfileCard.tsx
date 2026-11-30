"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { FileText, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  applyDragStep,
  createInitialPendulumState,
  getContrastInkColor,
  isPendulumSettled,
  stepPendulumPhysics,
  type PendulumState,
} from "@/lib/pendulum-physics";

interface ProfileCardProps {
  name?: string;
  accentColor?: string;
}

const BARCODE_WEIGHTS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2,
];

const BARCODE_BARS = (() => {
  let x = 0;
  const bars: Array<{ x: number; width: number }> = [];
  for (const w of BARCODE_WEIGHTS) {
    bars.push({ x, width: w * 2 });
    x += w * 2 + 2;
  }
  return { bars, totalWidth: Math.max(1, x - 2) };
})();

const ANCHOR_X = 170;
const REST_CLIP_Y = 172;

export function ProfileCard({
  name = PROFILE.name,
  accentColor = "#4A90E2",
}: ProfileCardProps) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);
  const strapStitchRef = useRef<SVGPathElement>(null);

  const physicsRef = useRef<PendulumState>(createInitialPendulumState());
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const lastPointerRef = useRef<{ x: number; y: number; time: number } | null>(
    null
  );

  const panelInk = getContrastInkColor(accentColor);

  const renderTransforms = useCallback((state: PendulumState) => {
    const cssAngle = -state.angle;
    const deg = (cssAngle * 180) / Math.PI;
    if (cardRef.current) {
      cardRef.current.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${deg.toFixed(3)}deg)`;
    }

    const tipX = ANCHOR_X + state.x;
    const tipY = REST_CLIP_Y + state.y;
    const ctrlX = ANCHOR_X + state.x * 0.42;
    const ctrlY = tipY * 0.52;
    const d = `M ${ANCHOR_X} 0 Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${tipX.toFixed(2)} ${tipY.toFixed(2)}`;

    if (strapPathRef.current) {
      strapPathRef.current.setAttribute("d", d);
    }
    if (strapStitchRef.current) {
      strapStitchRef.current.setAttribute("d", d);
    }
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = 0;
  }, []);

  const startLoop = useCallback(() => {
    if (reducedMotion || rafRef.current !== null) return;

    const tick = (now: number) => {
      const dt = lastFrameRef.current ? (now - lastFrameRef.current) / 1000 : 1 / 60;
      lastFrameRef.current = now;

      if (!draggingRef.current) {
        physicsRef.current = stepPendulumPhysics(physicsRef.current, dt);
      }

      renderTransforms(physicsRef.current);

      if (!draggingRef.current && isPendulumSettled(physicsRef.current)) {
        physicsRef.current = createInitialPendulumState();
        renderTransforms(physicsRef.current);
        if (cardRef.current) {
          cardRef.current.style.transform = "";
        }
        stopLoop();
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [reducedMotion, renderTransforms, stopLoop]);

  useEffect(() => {
    if (reducedMotion) {
      stopLoop();
      physicsRef.current = createInitialPendulumState();
      renderTransforms(physicsRef.current);
    }
    return () => stopLoop();
  }, [reducedMotion, renderTransforms, stopLoop]);

  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current || reducedMotion) return;
      const now = performance.now();
      const prev = lastPointerRef.current;
      if (prev) {
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        const dt = Math.max(8, now - prev.time) / 1000;
        physicsRef.current = applyDragStep(physicsRef.current, { dx, dy, dt });
        renderTransforms(physicsRef.current);
      }
      lastPointerRef.current = { x: e.clientX, y: e.clientY, time: now };
    };

    const onWindowPointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      startLoop();
    };

    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
    };
  }, [reducedMotion, renderTransforms, startLoop]);

  const handleCardPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY, time: performance.now() };
  };

  return (
    <aside className="relative z-20 -mt-28 overflow-visible lg:-mt-32 lg:sticky lg:top-0">
      <div
        data-testid="lanyard-stage"
        className="relative overflow-visible pt-44 pb-2"
      >
        {/* Top-Edge Anchored Dynamic Dark Lanyard Strap */}
        <svg
          data-testid="lanyard-strap"
          viewBox="0 0 340 176"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={strapPathRef}
            d={`M ${ANCHOR_X} 0 Q ${ANCHOR_X} ${REST_CLIP_Y / 2} ${ANCHOR_X} ${REST_CLIP_Y}`}
            stroke="#0b0b0b"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            ref={strapStitchRef}
            d={`M ${ANCHOR_X} 0 Q ${ANCHOR_X} ${REST_CLIP_Y / 2} ${ANCHOR_X} ${REST_CLIP_Y}`}
            stroke="#2a2827"
            strokeWidth="12"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
        </svg>

        {/* Freely Draggable Cream ID Badge */}
        <div
          ref={cardRef}
          data-testid="lanyard-card"
          onPointerDown={handleCardPointerDown}
          style={{ transformOrigin: "50% 0px", touchAction: "none" }}
          className="relative z-20 mx-auto max-w-[276px] cursor-grab select-none rounded-2xl border border-black/10 bg-[#f4f2ec] px-5 pt-6 pb-5 text-[#151312] shadow-[0_28px_60px_rgba(0,0,0,0.55)] active:cursor-grabbing"
        >
          {/* Metallic Clip + Slot Cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
          >
            <div className="h-6 w-6 rounded-md border border-black/25 bg-gradient-to-b from-zinc-100 via-zinc-400 to-zinc-600 shadow-md" />
          </div>
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-2 w-12 rounded-full bg-[#1a1918] shadow-inner"
          />

          {/* Top ID Metadata */}
          <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6a6b6e]">
            <span>PERSONAL ID</span>
            <span>001 / JM</span>
          </div>

          {/* Colored Accent Panel with Sharp 600x600 Headshot + jm. */}
          <div
            data-testid="badge-accent-panel"
            style={{ backgroundColor: accentColor, color: panelInk }}
            className="mt-3 flex items-center justify-between gap-3 rounded-xl p-3.5 shadow-inner"
          >
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-white shadow-sm ring-2 ring-white/60">
              <Image
                src={PROFILE.portraitSrc}
                alt={name}
                fill
                unoptimized
                className="object-cover object-top"
                priority
                draggable={false}
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-end justify-between self-stretch text-right">
              <span className="font-display text-4xl font-black leading-none tracking-tighter">
                jm.
              </span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] opacity-85">
                NICE TO MEET YOU
              </span>
            </div>
          </div>

          {/* Identity & Tagline */}
          <div className="mt-4">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-[#151312]">
              {name}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555250]">
              A Software &amp; AI Developer building practical web, mobile, and
              smart systems.
            </p>
          </div>

          {/* Kept 3 Profile Links: 1. GitHub, 2. LinkedIn, 3. CV */}
          <div className="mt-4 flex items-center justify-between gap-1.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onPointerDown={(e) => e.stopPropagation()}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#151312]/15 bg-white/80 px-2 py-1.5 font-mono text-[11px] font-semibold text-[#151312] transition-colors hover:border-[#00509d] hover:bg-[#00509d] hover:text-white"
            >
              <Github className="h-3.5 w-3.5 shrink-0" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onPointerDown={(e) => e.stopPropagation()}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#151312]/15 bg-white/80 px-2 py-1.5 font-mono text-[11px] font-semibold text-[#151312] transition-colors hover:border-[#00509d] hover:bg-[#00509d] hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 shrink-0" />
              LinkedIn
            </a>
            <Link
              href="/cv"
              aria-label="View CV"
              onPointerDown={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#151312]/15 bg-white/80 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#151312] transition-colors hover:border-[#00509d] hover:bg-[#00509d] hover:text-white"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" />
              CV
            </Link>
          </div>

          {/* Bottom Barcode + ALL ACCESS */}
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-black/10 pt-3">
            <svg
              data-testid="badge-barcode"
              viewBox={`0 0 ${BARCODE_BARS.totalWidth} 24`}
              className="h-6 w-28 text-[#151312]"
              fill="currentColor"
              aria-hidden="true"
            >
              {BARCODE_BARS.bars.map((bar) => (
                <rect
                  key={bar.x}
                  x={bar.x}
                  y={0}
                  width={bar.width}
                  height={24}
                />
              ))}
            </svg>
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#6a6b6e]">
              ALL ACCESS
            </span>
          </div>
        </div>

        {/* Instruction Caption */}
        <p className="mt-4 text-center font-mono text-[11px] text-[#998f8f]">
          Click and drag the badge to swing it.
        </p>
      </div>
    </aside>
  );
}
