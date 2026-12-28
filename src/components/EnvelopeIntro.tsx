import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { animate, stagger, svg } from "animejs";
import { ArrowRight, Music2, Sparkles } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { playOpenSeal } from "@/lib/sound";

interface EnvelopeIntroProps {
  isDark: boolean;
  onBeginOpen?: () => void;
  onComplete: () => void;
}

export function EnvelopeIntro({ isDark, onBeginOpen, onComplete }: EnvelopeIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const blueWipeRef = useRef<HTMLDivElement>(null);
  const pinkWipeRef = useRef<HTMLDivElement>(null);
  const sealSvgRef = useRef<SVGSVGElement>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const root = sealSvgRef.current;
    if (!root) return;
    const paths = root.querySelectorAll("path, circle");
    const drawables = svg.createDrawable(paths);
    const anim = animate(drawables, {
      draw: ["0 0", "0 1"],
      duration: 1500,
      delay: stagger(160),
      ease: "inOutQuad",
    });

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 18, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }
      );
    }

    return () => {
      anim.pause();
    };
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    playOpenSeal();
    onBeginOpen?.();

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // Risograph Press "Second Drum" stepped two-pass wipe: Blue pass first, Pink 60ms later!
    tl.to(cardRef.current, {
      y: -16,
      opacity: 0,
      scale: 0.96,
      duration: 0.3,
      ease: "power2.in",
    })
      .fromTo(
        blueWipeRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.34, ease: "power3.inOut" },
        "-=0.1"
      )
      .fromTo(
        pinkWipeRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.34, ease: "power3.inOut" },
        "-=0.28" // 60ms offset second drum
      )
      .to(overlayRef.current, {
        yPercent: -100,
        duration: 0.56,
        ease: "power4.inOut",
      });
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 riso-grain-bg"
      style={{ backgroundColor: "var(--background)" }}
    >
      {/* Subtle ambient ink glow behind Liquid Glass */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full blur-3xl opacity-45"
        style={{ background: "var(--secondary)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-30"
        style={{ background: "var(--primary)" }}
      />

      {/* Two-pass risograph drum curtains */}
      <div
        ref={blueWipeRef}
        className="pointer-events-none fixed inset-0 z-30"
        style={{ background: "var(--primary)", transform: "scaleY(0)" }}
      />
      <div
        ref={pinkWipeRef}
        className="pointer-events-none fixed inset-0 z-40 mix-blend-multiply"
        style={{ background: "var(--accent)", transform: "scaleY(0)" }}
      />

      <div ref={cardRef} className="relative z-20 w-full max-w-lg">
        <div className="riso-glass-panel p-8 sm:p-10 text-center">
          {/* Registration corner marks */}
          <div className="flex items-center justify-between mb-4 type-mono text-[11px] opacity-65">
            <span>+ ISSUE 01 / 18</span>
            <span>31.12 EDITION</span>
          </div>

          {/* Anime.js live-drawn SVG Riso Star Seal */}
          <div className="mx-auto mb-5 w-20 h-20 flex items-center justify-center">
            <svg
              ref={sealSvgRef}
              viewBox="0 0 96 96"
              className="w-20 h-20"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="48"
                cy="48"
                r="42"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle
                cx="50.5"
                cy="50.5"
                r="34"
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <path
                d="M48 18 L53 41 L76 48 L53 55 L48 78 L43 55 L20 48 L43 41 Z"
                stroke="var(--primary)"
                strokeWidth="2.2"
                strokeLinejoin="miter"
              />
            </svg>
          </div>

          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="badge badge-soft" data-tone="pink">
              <Sparkles className="w-3 h-3" /> Special Birthday Press
            </span>
          </div>

          <p className="type-label text-muted-foreground mb-2">
            PRINTED EXCLUSIVELY FOR
          </p>

          <h1 className="type-h1 mb-3 relative inline-block">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[3px] translate-y-[3px] select-none pointer-events-none"
              style={{ color: "var(--accent)", opacity: 0.65 }}
            >
              Monika, 18.
            </span>
            <span className="relative">Monika, 18.</span>
          </h1>

          <p className="type-body text-muted-foreground max-w-sm mx-auto mb-7">
            A two-ink riso &amp; liquid-glass zine from the friends who adore you — featuring
            your portraits, birthday wishes, and one very special #5 guest.
          </p>

          <div className="flex flex-col items-center gap-3">
            <LiquidGlass
              as="button"
              data-sound="custom"
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={14}
              interactive
              tint={isDark ? "#ff6fb5" : "#1d3aa8"}
              onClick={handleOpen}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2.5 font-code text-xs sm:text-sm font-medium tracking-widest uppercase">
                Open Issue No. 18
                <ArrowRight className="w-4 h-4" />
              </span>
            </LiquidGlass>
            <span className="type-mono text-[11px] text-muted-foreground inline-flex items-center gap-1.5">
              <Music2 className="w-3.5 h-3.5" /> EDITION 31.12 · PLAYS &ldquo;TANTI AUGURI A TE&rdquo; 🇮🇹
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
