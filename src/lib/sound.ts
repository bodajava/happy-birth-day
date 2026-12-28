// Web Audio API tactile Liquid Glass & Risograph sound effects engine
// Zero external dependencies, zero latency, gracefully respects mute toggle.

let audioCtx: AudioContext | null = null;
let sfxMuted = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSfxMuted(muted: boolean) {
  sfxMuted = muted;
}

export function isSfxMuted(): boolean {
  return sfxMuted;
}

/** Soft curved-glass tactile click for standard buttons, pills, nav links & tabs */
export function playClick() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Body tap (warm curved glass drop)
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(380, now + 0.036);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.095, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);

  // Subtle high crystal overtone
  const hi = ctx.createOscillator();
  const hiGain = ctx.createGain();
  hi.type = "triangle";
  hi.frequency.setValueAtTime(2200, now);
  hi.frequency.exponentialRampToValueAtTime(1400, now + 0.02);

  hiGain.gain.setValueAtTime(0.0001, now);
  hiGain.gain.linearRampToValueAtTime(0.028, now + 0.002);
  hiGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

  hi.connect(hiGain);
  hiGain.connect(ctx.destination);
  hi.start(now);
  hi.stop(now + 0.03);
}

/** Soft ascending/descending glass toggle chime */
export function playToggle(active: boolean) {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const freqs = active ? [523.25, 783.99] : [659.25, 493.88];
  freqs.forEach((f, i) => {
    const t = now + i * 0.048;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.065, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  });
}

/** Dreamy harp/celesta arpeggio when unsealing Issue No. 18 */
export function playOpenSeal() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [349.23, 440.0, 523.25, 659.25, 698.46, 1046.5]; // Fmaj7 sparkle

  notes.forEach((freq, idx) => {
    const t = now + idx * 0.075;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.7);
  });
}

/** Tactile risograph press stamp thump + chime when posting a friend's wish */
export function playStamp() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Low tactile ink-press thump
  const thump = ctx.createOscillator();
  const tg = ctx.createGain();
  thump.type = "sine";
  thump.frequency.setValueAtTime(145, now);
  thump.frequency.exponentialRampToValueAtTime(52, now + 0.085);
  tg.gain.setValueAtTime(0.0001, now);
  tg.gain.linearRampToValueAtTime(0.16, now + 0.006);
  tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  thump.connect(tg);
  tg.connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.12);

  // Joyful confirmation triad
  [523.25, 698.46, 880.0].forEach((freq, i) => {
    const t = now + 0.05 + i * 0.055;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}

/** Elastic pop when hearting a friend's wish */
export function playHeart() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.085, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/** Triumphant shimmer for Jude Bellingham #5 Belligol celebration */
export function playBelligol() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const chord = [349.23, 523.25, 698.46, 880.0, 1046.5];

  chord.forEach((freq, i) => {
    const t = now + i * 0.045;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.6);
  });
}

/** Soft breath whoosh + twinkling wish chimes when blowing out the 18 candles */
export function playCandleBlow() {
  if (sfxMuted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Filtered noise breath whoosh
  const bufferSize = Math.floor(ctx.sampleRate * 0.42);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.6;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1100, now);
  filter.frequency.exponentialRampToValueAtTime(280, now + 0.38);
  filter.Q.value = 1.6;

  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, now);
  ng.gain.linearRampToValueAtTime(0.14, now + 0.07);
  ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

  noise.connect(filter);
  filter.connect(ng);
  ng.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.42);

  // Twinkling birthday chimes right after the breath
  const sparkles = [1046.5, 880.0, 1396.91, 1760.0];
  sparkles.forEach((freq, idx) => {
    const t = now + 0.24 + idx * 0.085;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.065, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.6);
  });
}

/** Attach one delegated click listener so every button, tab, link & toolbar item clicks crisply */
export function installGlobalClickSounds(): () => void {
  const onPointerDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const interactive = target.closest<HTMLElement>(
      'button, a, [role="tab"], [role="button"], summary'
    );
    if (!interactive) return;
    if (interactive.hasAttribute("disabled") || interactive.getAttribute("aria-disabled") === "true") {
      return;
    }
    if (interactive.dataset.sound === "custom") return;
    playClick();
  };

  document.addEventListener("pointerdown", onPointerDown, { capture: true });
  return () => {
    document.removeEventListener("pointerdown", onPointerDown, { capture: true });
  };
}
