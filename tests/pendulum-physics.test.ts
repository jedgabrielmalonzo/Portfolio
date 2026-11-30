import { describe, expect, it } from "vitest";
import {
  applyDragStep,
  createInitialPendulumState,
  getContrastInkColor,
  isPendulumSettled,
  stepPendulumPhysics,
} from "@/lib/pendulum-physics";

describe("free 2D lanyard pendulum physics engine", () => {
  it("pulls displaced 2D coordinates and pendulum angle back toward rest with damping", () => {
    let state = {
      ...createInitialPendulumState(),
      x: 140,
      y: 80,
      angle: 0.3,
      vx: 0,
      vy: 0,
      angularVelocity: 0,
    };

    state = stepPendulumPhysics(state, 1 / 60);
    expect(state.vx).toBeLessThan(0);
    expect(state.vy).toBeLessThan(0);
    expect(state.x).toBeLessThan(140);
    expect(state.y).toBeLessThan(80);

    for (let i = 0; i < 480; i++) {
      state = stepPendulumPhysics(state, 1 / 60);
    }

    expect(isPendulumSettled(state)).toBe(true);
    expect(Math.abs(state.x)).toBeLessThan(0.5);
    expect(Math.abs(state.y)).toBeLessThan(0.5);
  });

  it("moves freely in 2D during drag without container box clamping and builds momentum", () => {
    const start = createInitialPendulumState();
    const dragged = applyDragStep(start, { dx: 180, dy: 90, dt: 1 / 60 });

    expect(dragged.x).toBe(180);
    expect(dragged.y).toBe(90);
    expect(dragged.vx).toBeGreaterThan(0);
    expect(dragged.vy).toBeGreaterThan(0);
    expect(dragged.angle).toBeGreaterThan(0);
  });
});

describe("getContrastInkColor", () => {
  it("selects white ink on dark cobalt blue and dark ink on sky blue or lime", () => {
    expect(getContrastInkColor("#00509d")).toBe("#ffffff");
    expect(getContrastInkColor("#4A90E2")).toBe("#151312");
    expect(getContrastInkColor("#c5ff41")).toBe("#151312");
  });
});
