"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Briefcase,
  FileText,
  FolderKanban,
  Home,
  Layers,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/smooth-scroll";

interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  sectionId?: string;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: "home", label: "Home", href: "/", icon: Home, sectionId: "home" },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    icon: FolderKanban,
    sectionId: "projects",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    icon: Briefcase,
    sectionId: "experience",
  },
  { id: "stack", label: "Stack", href: "/#stack", icon: Layers, sectionId: "stack" },
  { id: "cv", label: "CV", href: "/cv", icon: FileText },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    icon: Mail,
    sectionId: "contact",
  },
];

interface DockNavItemProps {
  item: NavItemConfig;
  mouseX: MotionValue<number>;
  isActive: boolean;
  canMagnify: boolean;
  activeRoute: "/" | "/cv";
  onSelect: (id: string) => void;
}

function DockNavItem({
  item,
  mouseX,
  isActive,
  canMagnify,
  activeRoute,
  onSelect,
}: DockNavItemProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    if (!canMagnify || !Number.isFinite(val)) return 999;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 999;
    return val - (bounds.x + bounds.width / 2);
  });

  const targetSize = useTransform(distance, [-130, 0, 130], [36, 52, 36]);
  const size = useSpring(targetSize, {
    mass: 0.15,
    stiffness: 340,
    damping: 26,
  });

  const Icon = item.icon;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onSelect(item.id);
    if (activeRoute === "/" && item.sectionId) {
      const target = document.getElementById(item.sectionId);
      if (target) {
        event.preventDefault();
        window.history.replaceState(null, "", item.href);
        scrollToSection(item.sectionId);
      }
    }
  }

  return (
    <div className="relative flex flex-col items-center">
      <Link
        ref={ref}
        href={item.href}
        aria-label={item.label}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A90E2]"
      >
        <motion.div
          style={canMagnify ? { width: size, height: size } : { width: 38, height: 38 }}
          className={cn(
            "relative flex items-center justify-center rounded-full border transition-colors duration-200",
            isActive
              ? "border-[#4A90E2]/60 bg-[#00509d]/35 text-[#4A90E2]"
              : "border-white/10 bg-[#1a1817]/90 text-[#c9c2c2] hover:border-white/25 hover:text-white"
          )}
        >
          {isActive && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#4A90E2]/25 blur-md"
            />
          )}
          <Icon className="relative z-10 h-4 w-4 shrink-0" strokeWidth={1.9} />
        </motion.div>
      </Link>

      <AnimatePresence>
        {hovered && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: -4, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 8, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="pointer-events-none absolute top-full left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#1c1a19]/95 px-2.5 py-0.5 text-xs font-medium text-white shadow-lg"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FloatingNav({
  activeRoute = "/",
}: {
  activeRoute?: "/" | "/cv";
}) {
  const mouseX = useMotionValue(Infinity);
  const reducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [activeId, setActiveId] = useState(activeRoute === "/cv" ? "cv" : "home");

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (activeRoute !== "/") {
      setActiveId("cv");
      return;
    }

    const sectionIds = ["home", "projects", "experience", "stack", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveId(bestId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.1, 0.35, 0.6, 0.9] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeRoute]);

  const canMagnify = finePointer && !reducedMotion;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4 print:hidden">
      <nav
        aria-label="Primary portfolio navigation"
        onMouseMove={(e) => {
          if (canMagnify) mouseX.set(e.clientX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#b6b4bd]/20 bg-[#222222]/85 px-3 py-1.5 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
      >
        {NAV_ITEMS.map((item) => (
          <DockNavItem
            key={item.id}
            item={item}
            mouseX={mouseX}
            isActive={activeId === item.id}
            canMagnify={canMagnify}
            activeRoute={activeRoute}
            onSelect={setActiveId}
          />
        ))}
      </nav>
    </header>
  );
}
