import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Preloader } from "@/components/motion/Preloader";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { CrosshairCursor } from "@/components/motion/CrosshairCursor";

function mockMatchMedia(opts: { reducedMotion?: boolean; finePointer?: boolean }) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => {
    const matches =
      query.includes("prefers-reduced-motion")
        ? Boolean(opts.reducedMotion)
        : query.includes("pointer: fine")
          ? Boolean(opts.finePointer)
          : false;
    return {
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
  });
}

describe("Preloader", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.useFakeTimers();
    mockMatchMedia({ reducedMotion: false, finePointer: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("skips rendering when already seen in this browser session", () => {
    sessionStorage.setItem("portfolio_preloader_seen", "1");
    render(<Preloader />);
    expect(screen.queryByTestId("preloader-overlay")).not.toBeInTheDocument();
  });

  it("skips rendering when prefers-reduced-motion is enabled", () => {
    mockMatchMedia({ reducedMotion: true, finePointer: true });
    render(<Preloader />);
    expect(screen.queryByTestId("preloader-overlay")).not.toBeInTheDocument();
  });

  it("cycles greetings starting with Hello and records session completion", () => {
    render(<Preloader />);
    expect(screen.getByTestId("preloader-overlay")).toBeInTheDocument();
    expect(screen.getByText("Hello")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByText("Kamusta")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(sessionStorage.getItem("portfolio_preloader_seen")).toBe("1");
  });
});

describe("FloatingNav", () => {
  it("renders all 6 portfolio links without any gear link", () => {
    render(<FloatingNav activeRoute="/" />);
    const labels = ["Home", "Projects", "Experience", "Stack", "CV", "Contact"];
    for (const label of labels) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(screen.queryByRole("link", { name: /gear/i })).not.toBeInTheDocument();
  });
});

describe("CrosshairCursor", () => {
  it("does not render when prefers-reduced-motion is active", () => {
    mockMatchMedia({ reducedMotion: true, finePointer: true });
    render(<CrosshairCursor />);
    expect(screen.queryByTestId("crosshair-cursor")).not.toBeInTheDocument();
  });

  it("does not render on coarse/touch pointers", () => {
    mockMatchMedia({ reducedMotion: false, finePointer: false });
    render(<CrosshairCursor />);
    expect(screen.queryByTestId("crosshair-cursor")).not.toBeInTheDocument();
  });

  it("renders curved pointer arrow cursor without hairlines/coords, hides default cursor, and toggles on Shift+C", () => {
    mockMatchMedia({ reducedMotion: false, finePointer: true });
    render(<CrosshairCursor />);
    expect(screen.getByTestId("crosshair-cursor")).toBeInTheDocument();
    expect(screen.getByTestId("custom-pointer-svg")).toBeInTheDocument();
    expect(screen.queryByText(/X:0000/)).not.toBeInTheDocument();
    expect(document.documentElement.getAttribute("data-custom-crosshair")).toBe(
      "active"
    );

    fireEvent.keyDown(window, { key: "C", shiftKey: true });
    expect(screen.queryByTestId("crosshair-cursor")).not.toBeInTheDocument();
    expect(document.documentElement.getAttribute("data-custom-crosshair")).toBeNull();

    fireEvent.keyDown(window, { key: "C", shiftKey: true });
    expect(screen.getByTestId("crosshair-cursor")).toBeInTheDocument();
    expect(document.documentElement.getAttribute("data-custom-crosshair")).toBe(
      "active"
    );
  });

  it("ignores Shift+C when typing inside an input/textarea or when Ctrl/Meta is held", () => {
    mockMatchMedia({ reducedMotion: false, finePointer: true });
    render(
      <div>
        <CrosshairCursor />
        <input aria-label="Contact Name" />
      </div>
    );
    expect(screen.getByTestId("crosshair-cursor")).toBeInTheDocument();

    const input = screen.getByLabelText("Contact Name");
    fireEvent.keyDown(input, { key: "C", shiftKey: true });
    expect(screen.getByTestId("crosshair-cursor")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "C", shiftKey: true, ctrlKey: true });
    expect(screen.getByTestId("crosshair-cursor")).toBeInTheDocument();
  });
});

describe("FloatingNav active section tracking", () => {
  it("restores active state to an upper section when scrolling up past a lower section", () => {
    let sectionObserverCallback: IntersectionObserverCallback | null = null;
    const OrigObserver = window.IntersectionObserver;

    class TrackableObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [0];
      private readonly cb: IntersectionObserverCallback;
      constructor(cb: IntersectionObserverCallback) {
        this.cb = cb;
      }
      observe(target: Element) {
        if (target.tagName === "SECTION") {
          sectionObserverCallback = this.cb;
        }
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    window.IntersectionObserver = TrackableObserver;

    const projectsEl = document.createElement("section");
    projectsEl.id = "projects";
    const expEl = document.createElement("section");
    expEl.id = "experience";
    document.body.append(projectsEl, expEl);

    try {
      render(<FloatingNav activeRoute="/" />);
      expect(sectionObserverCallback).not.toBeNull();

      act(() => {
        sectionObserverCallback?.(
          [
            {
              target: projectsEl,
              isIntersecting: true,
              intersectionRatio: 0.35,
            } as unknown as IntersectionObserverEntry,
            {
              target: expEl,
              isIntersecting: true,
              intersectionRatio: 0.65,
            } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver
        );
      });

      const expIconBox = screen.getByRole("link", { name: "Experience" }).firstElementChild;
      expect(expIconBox?.className).toContain("text-[#f46c38]");

      // Scroll back up: only #experience exits while #projects remains intersecting
      act(() => {
        sectionObserverCallback?.(
          [
            {
              target: expEl,
              isIntersecting: false,
              intersectionRatio: 0,
            } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver
        );
      });

      const projectsIconBox = screen.getByRole("link", { name: "Projects" }).firstElementChild;
      expect(projectsIconBox?.className).toContain("text-[#f46c38]");
    } finally {
      projectsEl.remove();
      expEl.remove();
      window.IntersectionObserver = OrigObserver;
    }
  });
});
