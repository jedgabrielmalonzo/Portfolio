import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SoundEffectsProvider } from "@/components/audio/SoundEffectsProvider";
import { easeInOutCubic, scrollToSection } from "@/lib/smooth-scroll";
import { __resetSoundStateForTests } from "@/lib/sound-effects";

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
  let resumeSpy: ReturnType<typeof vi.fn>;
  const originalAudioCtx = (window as unknown as { AudioContext?: unknown }).AudioContext;

  beforeEach(() => {
    __resetSoundStateForTests();
    oscCreated = 0;
    resumeSpy = vi.fn().mockResolvedValue(undefined);

    class MockAudioContext {
      state = "running";
      sampleRate = 44100;
      currentTime = 0;
      destination = {};
      resume = resumeSpy;
      createOscillator() {
        oscCreated += 1;
        return {
          type: "sine",
          frequency: {
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        };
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
        return {
          buffer: null,
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        };
      }
      createBiquadFilter() {
        return {
          type: "bandpass",
          frequency: { setValueAtTime: vi.fn() },
          Q: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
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
});
