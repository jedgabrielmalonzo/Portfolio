import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SoundEffectsProvider } from "@/components/audio/SoundEffectsProvider";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { THEME_STORAGE_KEY, ThemeProvider } from "@/components/theme/ThemeProvider";
import { easeInOutCubic, scrollToSection } from "@/lib/smooth-scroll";
import { __resetSoundStateForTests, playTypingSound } from "@/lib/sound-effects";

describe("easeInOutCubic & scrollToSection", () => {
  const originalScrollTo = window.scrollTo;
  const originalRaf = window.requestAnimationFrame;
  const originalCaf = window.cancelAnimationFrame;

  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    window.scrollTo = originalScrollTo;
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCaf;
    vi.restoreAllMocks();
  });

  it("computes symmetric ease-in-out curve values", () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBe(0.5);
    expect(easeInOutCubic(1)).toBe(1);
    expect(easeInOutCubic(0.25)).toBeLessThan(0.25);
    expect(easeInOutCubic(0.75)).toBeGreaterThan(0.75);
  });

  it("smoothly scrolls to a target section using requestAnimationFrame ease-in-out", () => {
    const section = document.createElement("section");
    section.id = "projects";
    section.style.scrollMarginTop = "112px";
    section.getBoundingClientRect = () =>
      ({ top: 900 } as unknown as DOMRect);
    document.body.appendChild(section);

    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      value: 3000,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 800,
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 0,
    });

    const rafCallbacks: FrameRequestCallback[] = [];
    window.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    window.cancelAnimationFrame = vi.fn();

    let now = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => now);

    try {
      const ok = scrollToSection("projects", 600);
      expect(ok).toBe(true);
      expect(rafCallbacks).toHaveLength(1);

      // Halfway through animation
      now = 1300;
      rafCallbacks[0](now);
      expect(window.scrollTo).toHaveBeenCalledWith(0, (900 - 112) * 0.5);

      // End of animation
      now = 1600;
      rafCallbacks[1](now);
      expect(window.scrollTo).toHaveBeenLastCalledWith(0, 900 - 112);
    } finally {
      section.remove();
    }
  });
});

describe("SoundEffectsProvider", () => {
  let oscCreated = 0;
  let oscTypes: string[] = [];
  let bufferSourcesCreated = 0;
  let filterTypes: string[] = [];
  let resumeSpy: ReturnType<typeof vi.fn>;
  const originalAudioCtx = (window as unknown as { AudioContext?: unknown }).AudioContext;

  beforeEach(() => {
    __resetSoundStateForTests();
    oscCreated = 0;
    oscTypes = [];
    bufferSourcesCreated = 0;
    filterTypes = [];
    resumeSpy = vi.fn().mockResolvedValue(undefined);

    class MockAudioContext {
      state = "running";
      sampleRate = 44100;
      currentTime = 0;
      destination = {};
      resume = resumeSpy;
      createOscillator() {
        oscCreated += 1;
        const osc = {
          type: "sine",
          frequency: {
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn(),
          start: vi.fn(() => {
            oscTypes.push(osc.type);
          }),
          stop: vi.fn(),
        };
        return osc;
      }
      createGain() {
        return {
          gain: {
            setValueAtTime: vi.fn(),
            linearRampToValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn(),
        };
      }
      createBuffer() {
        return { getChannelData: () => new Float32Array(1024) };
      }
      createBufferSource() {
        bufferSourcesCreated += 1;
        return {
          buffer: null,
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        };
      }
      createBiquadFilter() {
        const filter = {
          type: "bandpass",
          frequency: { setValueAtTime: vi.fn() },
          Q: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
        };
        filterTypes.push(filter.type);
        return {
          get type() {
            return filter.type;
          },
          set type(val: string) {
            filter.type = val;
            filterTypes[filterTypes.length - 1] = val;
          },
          frequency: filter.frequency,
          Q: filter.Q,
          connect: filter.connect,
        };
      }
    }

    (window as unknown as { AudioContext: unknown }).AudioContext = MockAudioContext;
  });

  afterEach(() => {
    __resetSoundStateForTests();
    (window as unknown as { AudioContext?: unknown }).AudioContext = originalAudioCtx;
  });

  it("plays click, hover, and typing sounds on corresponding user interactions", () => {
    render(
      <>
        <SoundEffectsProvider />
        <button type="button">
          <span>Action</span>
        </button>
        <input aria-label="Name" type="text" />
      </>
    );

    const button = screen.getByRole("button", { name: "Action" });
    const innerSpan = screen.getByText("Action");
    const input = screen.getByLabelText("Name");

    // Hovering button triggers a hover sound
    fireEvent.mouseOver(button);
    expect(oscCreated).toBe(1);

    // Moving to child span inside same button does not re-trigger hover sound
    fireEvent.mouseOver(innerSpan, { relatedTarget: button });
    expect(oscCreated).toBe(1);

    // Clicking button triggers click sound
    fireEvent.click(button);
    expect(oscCreated).toBe(2);

    // Typing a character in input triggers typing sound, modifier keys do not
    fireEvent.keyDown(input, { key: "Shift" });
    expect(oscCreated).toBe(2);

    fireEvent.keyDown(input, { key: "J" });
    expect(oscCreated).toBe(3);
  });

  it("synthesizes multi-layered mechanical keyboard acoustics including stabilizer bounce on large keys", () => {
    playTypingSound("a");
    expect(oscTypes).toEqual(["triangle"]);
    expect(bufferSourcesCreated).toBe(2);
    expect(filterTypes).toEqual(["highpass", "bandpass"]);

    bufferSourcesCreated = 0;
    filterTypes = [];
    playTypingSound(" ");
    expect(bufferSourcesCreated).toBe(3);
    expect(filterTypes).toEqual(["highpass", "bandpass", "bandpass"]);
  });
});

describe("ThemeProvider and left-to-right mode transition", () => {
  const originalStartViewTransition = (
    document as Document & { startViewTransition?: unknown }
  ).startViewTransition;
  const originalAnimate = document.documentElement.animate;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("light", "dark");
    delete document.documentElement.dataset.theme;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    (
      document as unknown as { startViewTransition?: unknown }
    ).startViewTransition = originalStartViewTransition;
    document.documentElement.animate = originalAnimate;
    document.documentElement.classList.remove("light", "dark");
    delete document.documentElement.dataset.theme;
  });

  it("toggles between dark and light mode using left-to-right View Transition when available", async () => {
    const animateSpy = vi.fn();
    document.documentElement.animate = animateSpy;
    const startViewTransitionSpy = vi.fn((cb: () => void) => {
      cb();
      return {
        ready: Promise.resolve(),
        finished: Promise.resolve(),
      };
    });
    (
      document as unknown as { startViewTransition?: unknown }
    ).startViewTransition = startViewTransitionSpy;

    render(
      <ThemeProvider>
        <FloatingNav activeRoute="/" />
      </ThemeProvider>
    );

    const toggle = screen.getByTestId("theme-toggle");
    expect(document.documentElement).toHaveClass("dark");
    expect(toggle).toHaveAttribute("aria-label", "Switch to light mode");

    await act(async () => {
      fireEvent.click(toggle);
      await Promise.resolve();
    });

    expect(startViewTransitionSpy).toHaveBeenCalledTimes(1);
    expect(document.documentElement).toHaveClass("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(toggle).toHaveAttribute("aria-label", "Switch to dark mode");
    expect(animateSpy).toHaveBeenCalledWith(
      { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] },
      expect.objectContaining({
        pseudoElement: "::view-transition-new(root)",
      })
    );
  });

  it("falls back to left-to-right wipe overlay when View Transitions API is unavailable", () => {
    (
      document as unknown as { startViewTransition?: unknown }
    ).startViewTransition = undefined;

    render(
      <ThemeProvider>
        <FloatingNav activeRoute="/" />
      </ThemeProvider>
    );

    const toggle = screen.getByTestId("theme-toggle");
    fireEvent.click(toggle);

    const wipe = screen.getByTestId("theme-wipe-overlay");
    expect(wipe).toHaveClass("theme-ltr-wipe");

    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(document.documentElement).toHaveClass("light");

    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(screen.queryByTestId("theme-wipe-overlay")).not.toBeInTheDocument();
  });
});
