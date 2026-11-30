/**
 * Smoothly scrolls the window to a target section using a cubic ease-in-out curve.
 * Respects `prefers-reduced-motion` and section `scroll-margin-top`.
 */

let activeScrollRaf: number | null = null;
let detachCancelListeners: (() => void) | null = null;

export function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

export function cancelSmoothScroll(): void {
  if (activeScrollRaf !== null && typeof window !== "undefined") {
    window.cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }
  if (detachCancelListeners) {
    detachCancelListeners();
    detachCancelListeners = null;
  }
}

export function scrollToSection(sectionId: string, durationMs = 750): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return false;
  }

  cancelSmoothScroll();

  const computedMargin = Number.parseFloat(
    window.getComputedStyle(target).scrollMarginTop || "0"
  );
  const offset = Number.isFinite(computedMargin) && computedMargin > 0 ? computedMargin : 112;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const targetTop = Math.min(
    maxScroll,
    Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
  );

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (reducedMotion || durationMs <= 0) {
    window.scrollTo(0, targetTop);
    return true;
  }

  const startTop = window.scrollY;
  const distance = targetTop - startTop;
  if (Math.abs(distance) < 1) {
    return true;
  }

  const startTime = performance.now();

  const onUserInterrupt = () => cancelSmoothScroll();
  window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
  window.addEventListener("touchstart", onUserInterrupt, { passive: true, once: true });

  detachCancelListeners = () => {
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchstart", onUserInterrupt);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startTop + distance * eased);

    if (progress < 1) {
      activeScrollRaf = window.requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
    }
  };

  activeScrollRaf = window.requestAnimationFrame(step);
  return true;
}
