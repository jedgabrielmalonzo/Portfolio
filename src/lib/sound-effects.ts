/**
 * Lightweight Web Audio API synthesizer for UI feedback sounds (click, hover, typing).
 * Produces zero-latency, asset-free procedural audio and degrades gracefully when
 * AudioContext is unavailable (e.g. SSR or test environments).
 */

let sharedAudioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let lastHoverTime = 0;

const HOVER_COOLDOWN_MS = 45;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as Window &
    typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export function getAudioContext(): AudioContext | null {
  if (sharedAudioCtx) return sharedAudioCtx;
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return null;
  try {
    sharedAudioCtx = new Ctor();
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  try {
    const length = Math.floor(ctx.sampleRate * 0.04);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return buffer;
  } catch {
    return null;
  }
}

export function playClickSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }

  try {
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.032);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.036);

    const buffer = getNoiseBuffer(ctx);
    if (buffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(1800, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.045, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.016);
    }
  } catch {
    // Ignore audio errors when context is blocked or disposed
  }
}

export function playHoverSound(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
  if (nowMs - lastHoverTime < HOVER_COOLDOWN_MS) return;
  lastHoverTime = nowMs;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(940, now + 0.022);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.028, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  } catch {
    // Ignore audio errors
  }
}

function getKeyPitchFactor(key?: string): number {
  if (!key) return 1;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) % 17;
  }
  return 0.93 + (hash / 16) * 0.14;
}

export function playTypingSound(key?: string): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }

  try {
    const now = ctx.currentTime;
    const microJitter = 0.96 + Math.random() * 0.08;
    const keyFactor = getKeyPitchFactor(key);
    const pitch = keyFactor * microJitter;
    const isLargeKey = key === " " || key === "Enter" || key === "Backspace";

    // Layer 1: Switch housing & plate "thock" (fast-decaying triangle transient)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    const startFreq = (isLargeKey ? 185 : 310) * pitch;
    const endFreq = (isLargeKey ? 62 : 95) * pitch;
    const thockDuration = isLargeKey ? 0.036 : 0.026;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + thockDuration);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(isLargeKey ? 0.11 : 0.085, now + 0.0015);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + thockDuration);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + thockDuration + 0.002);

    const buffer = getNoiseBuffer(ctx);
    if (buffer) {
      // Layer 2: Crisp tactile stem/leaf snap (sharp high-frequency click impulse)
      const clickNoise = ctx.createBufferSource();
      clickNoise.buffer = buffer;

      const clickFilter = ctx.createBiquadFilter();
      clickFilter.type = "highpass";
      clickFilter.frequency.setValueAtTime((isLargeKey ? 2800 : 3700) * pitch, now);
      clickFilter.Q.setValueAtTime(1.6, now);

      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.001, now);
      clickGain.gain.linearRampToValueAtTime(isLargeKey ? 0.075 : 0.095, now + 0.0008);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.007);

      clickNoise.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickNoise.start(now);
      clickNoise.stop(now + 0.008);

      // Layer 3: Keycap bottom-out clack against switch housing
      const clackNoise = ctx.createBufferSource();
      clackNoise.buffer = buffer;

      const clackFilter = ctx.createBiquadFilter();
      clackFilter.type = "bandpass";
      clackFilter.frequency.setValueAtTime((isLargeKey ? 1050 : 1750) * pitch, now);
      clackFilter.Q.setValueAtTime(2.4, now);

      const clackGain = ctx.createGain();
      const clackDuration = isLargeKey ? 0.028 : 0.019;
      clackGain.gain.setValueAtTime(0.001, now + 0.001);
      clackGain.gain.linearRampToValueAtTime(isLargeKey ? 0.09 : 0.08, now + 0.0025);
      clackGain.gain.exponentialRampToValueAtTime(0.001, now + clackDuration);

      clackNoise.connect(clackFilter);
      clackFilter.connect(clackGain);
      clackGain.connect(ctx.destination);
      clackNoise.start(now);
      clackNoise.stop(now + clackDuration + 0.002);

      // Layer 4: Subtle stabilizer bounce for Space / Enter / Backspace
      if (isLargeKey) {
        const stabTime = now + 0.007;
        const stabNoise = ctx.createBufferSource();
        stabNoise.buffer = buffer;

        const stabFilter = ctx.createBiquadFilter();
        stabFilter.type = "bandpass";
        stabFilter.frequency.setValueAtTime(2300 * microJitter, stabTime);
        stabFilter.Q.setValueAtTime(2.0, stabTime);

        const stabGain = ctx.createGain();
        stabGain.gain.setValueAtTime(0.001, stabTime);
        stabGain.gain.linearRampToValueAtTime(0.04, stabTime + 0.001);
        stabGain.gain.exponentialRampToValueAtTime(0.001, stabTime + 0.011);

        stabNoise.connect(stabFilter);
        stabFilter.connect(stabGain);
        stabGain.connect(ctx.destination);
        stabNoise.start(stabTime);
        stabNoise.stop(stabTime + 0.013);
      }
    }
  } catch {
    // Ignore audio errors
  }
}

export function __resetSoundStateForTests(): void {
  sharedAudioCtx = null;
  noiseBuffer = null;
  lastHoverTime = 0;
}
