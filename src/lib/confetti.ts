// Custom dreamy pink, rose-gold & pearl Canvas confetti burst

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: "heart" | "circle" | "star" | "ribbon";
  alpha: number;
  decay: number;
}

const PINK_GLAM_COLORS = [
  "#ff6fb5",
  "#d6337c",
  "#ffb3d9",
  "#ffd6ea",
  "#f6c28b",
  "#e2a8ff",
  "#ffffff",
];

export function launchRisoConfetti(options?: {
  count?: number;
  originX?: number;
  originY?: number;
  spread?: number;
}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const count = options?.count ?? 95;
  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const ox = (options?.originX ?? 0.5) * w;
  const oy = (options?.originY ?? 0.45) * h;
  const spread = options?.spread ?? 1;

  const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45 * spread;
    const speed = 5.5 + Math.random() * 13;
    const shapes: Particle["shape"][] = ["heart", "star", "ribbon", "circle"];
    return {
      x: ox + (Math.random() - 0.5) * 90,
      y: oy + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: 6 + Math.random() * 8,
      color: PINK_GLAM_COLORS[idx % PINK_GLAM_COLORS.length],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.24,
      shape: shapes[idx % shapes.length],
      alpha: 1,
      decay: 0.0075 + Math.random() * 0.0085,
    };
  });

  const drawStar = (c: CanvasRenderingContext2D, r: number) => {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.36;
      const a = (i * Math.PI) / 4;
      if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
    c.fill();
  };

  const drawHeart = (c: CanvasRenderingContext2D, s: number) => {
    c.beginPath();
    c.moveTo(0, s * 0.35);
    c.bezierCurveTo(-s * 0.6, -s * 0.2, -s * 0.5, -s * 0.75, 0, -s * 0.3);
    c.bezierCurveTo(s * 0.5, -s * 0.75, s * 0.6, -s * 0.2, 0, s * 0.35);
    c.closePath();
    c.fill();
  };

  let raf = 0;
  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    let alive = 0;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.988;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > h + 40) continue;
      alive++;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "ribbon") {
        ctx.fillRect(-p.size / 2, -p.size * 0.28, p.size, p.size * 0.56);
      } else if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.34, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        drawHeart(ctx, p.size * 0.9);
      } else {
        drawStar(ctx, p.size * 0.55);
      }
      ctx.restore();
    }

    if (alive > 0) {
      raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      canvas.remove();
    }
  };

  raf = requestAnimationFrame(frame);
}
