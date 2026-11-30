export interface PendulumState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  angularVelocity: number;
}

export interface PendulumOptions {
  stiffnessX?: number;
  stiffnessY?: number;
  dampingX?: number;
  dampingY?: number;
  angularStiffness?: number;
  angularDamping?: number;
}

export interface DragStepInput {
  dx: number;
  dy: number;
  dt: number;
}

export function createInitialPendulumState(): PendulumState {
  return {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    angularVelocity: 0,
  };
}

export function applyDragStep(
  state: PendulumState,
  input: DragStepInput
): PendulumState {
  const dt = Math.max(input.dt, 0.008);
  const nextX = state.x + input.dx;
  const nextY = state.y + input.dy;
  const instantVx = Math.max(-2200, Math.min(2200, input.dx / dt));
  const instantVy = Math.max(-2200, Math.min(2200, input.dy / dt));
  const vx = state.vx * 0.35 + instantVx * 0.65;
  const vy = state.vy * 0.35 + instantVy * 0.65;

  const targetAngle =
    Math.atan2(nextX, 260) * 0.72 +
    Math.max(-0.24, Math.min(0.24, vx * 0.00018));

  return {
    x: nextX,
    y: nextY,
    vx,
    vy,
    angle: state.angle + (targetAngle - state.angle) * 0.45,
    angularVelocity: Math.max(-4.5, Math.min(4.5, (targetAngle - state.angle) * 6)),
  };
}

export function stepPendulumPhysics(
  state: PendulumState,
  rawDt: number,
  options: PendulumOptions = {}
): PendulumState {
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  const {
    stiffnessX = 46,
    stiffnessY = 56,
    dampingX = 5.0,
    dampingY = 6.0,
    angularStiffness = 38,
    angularDamping = 4.2,
  } = options;

  const ax = -stiffnessX * state.x - dampingX * state.vx;
  const ay = -stiffnessY * state.y - dampingY * state.vy;

  const vx = state.vx + ax * dt;
  const vy = state.vy + ay * dt;
  const x = state.x + vx * dt;
  const y = state.y + vy * dt;

  const targetAngle = Math.atan2(x, 260) * 0.65;
  const alpha =
    -angularStiffness * (state.angle - targetAngle) -
    angularDamping * state.angularVelocity -
    ax * 0.00032;

  const angularVelocity = state.angularVelocity + alpha * dt;
  const angle = state.angle + angularVelocity * dt;

  return {
    x,
    y,
    vx,
    vy,
    angle,
    angularVelocity,
  };
}

export function isPendulumSettled(state: PendulumState): boolean {
  return (
    Math.abs(state.x) < 0.12 &&
    Math.abs(state.y) < 0.12 &&
    Math.abs(state.vx) < 0.4 &&
    Math.abs(state.vy) < 0.4 &&
    Math.abs(state.angle) < 0.001 &&
    Math.abs(state.angularVelocity) < 0.002
  );
}

export function getContrastInkColor(hexColor: string): "#ffffff" | "#151312" {
  const clean = hexColor.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return "#151312";
  }

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.22 ? "#151312" : "#ffffff";
}
