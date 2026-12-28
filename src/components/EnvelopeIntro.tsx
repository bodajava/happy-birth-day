import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { animate, stagger, svg } from "animejs";
import { ArrowRight, Heart, Music2, Sparkles } from "lucide-react";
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
  const roseWipeRef = useRef<HTMLDivElement>(null);
  const blushWipeRef = useRef<HTMLDivElement>(null);
  const bowSvgRef = useRef<SVGSVGElement>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const root = bowSvgRef.current;
    if (!root) return;
    const paths = root.querySelectorAll("path, circle");
    const drawables = svg.createDrawable(paths);
    const anim = animate(drawables, {
      draw: ["0 0", "0 1"],
      duration: 1600,
      delay: stagger(130),
      ease: "inOutQuad",
    });

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 20, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" }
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

    tl.to(cardRef.current, {
      y: -18,
      opacity: 0,
      scale: 0.96,
      duration: 0.32,
      ease: "power2.in",
    })
      .fromTo(
        roseWipeRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.36, ease: "power3.inOut" },
        "-=0.1"
      )
      .fromTo(
        blushWipeRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.36, ease: "power3.inOut" },
        "-=0.28"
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
      className="fixed inset-0 z-[100] flex items-center justify-center p-5 sm:p-6 riso-grain-bg"
      style={{
        background: isDark
          ? "linear-gradient(145deg, #1b0d19 0%, #2c1228 55%, #190a17 100%)"
          : "linear-gradient(145deg, #fff5f9 0%, #ffd9ec 50%, #fff0f7 100%)",
      }}
    >
      {/* Dreamy pastel aurora orbs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-60"
        style={{ background: "#ff9ed0" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-45"
        style={{ background: "#e5a8ff" }}
      />

      {/* Silky Blush & Rose Curtain Reveal */}
      <div
        ref={roseWipeRef}
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background: "linear-gradient(135deg, #ff7ab8, #d93884)",
          transform: "scaleY(0)",
        }}
      />
      <div
        ref={blushWipeRef}
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background: "linear-gradient(135deg, #ffd6ea, #fff0f7)",
          transform: "scaleY(0)",
        }}
      />

      <div ref={cardRef} className="relative z-20 w-full max-w-lg">
        <div className="riso-glass-panel p-7 sm:p-10 text-center">
          <div className="flex items-center justify-between mb-4 type-mono text-[11px] opacity-70">
            <span className="inline-flex items-center gap-1">
              <Heart className="w-3 h-3" fill="currentColor" /> FOR MONIKA
            </span>
            <span>31 DECEMBER · 18</span>
          </div>

          {/* Anime.js live-drawn Coquette Satin Ribbon Bow + Sparkles SVG */}
          <div className="mx-auto mb-4 w-28 h-24 flex items-center justify-center">
            <svg
              ref={bowSvgRef}
              viewBox="0 0 140 110"
              className="w-28 h-24"
              fill="none"
              aria-hidden="true"
            >
              {/* Left bow loop */}
              <path
                d="M66 52 C48 26, 16 24, 18 48 C20 68, 48 64, 66 54"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Right bow loop */}
              <path
                d="M74 52 C92 26, 124 24, 122 48 C120 68, 92 64, 74 54"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Satin tails */}
              <path
                d="M66 58 C56 76, 44 90, 32 98"
                stroke="var(--accent)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M74 58 C84 76, 96 90, 108 98"
                stroke="var(--accent)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Center pearl knot */}
              <circle cx="70" cy="53" r="8" stroke="var(--primary)" strokeWidth="2.8" />
              {/* Delicate sparkles */}
              <path
                d="M70 10 L72 17 L79 19 L72 21 L70 28 L68 21 L61 19 L68 17 Z"
                stroke="var(--accent)"
                strokeWidth="1.8"
              />
              <path
                d="M116 14 L117.5 18.5 L122 20 L117.5 21.5 L116 26 L114.5 21.5 L110 20 L114.5 18.5 Z"
                stroke="var(--primary)"
                strokeWidth="1.6"
              />
              <path
                d="M24 14 L25.5 18.5 L30 20 L25.5 21.5 L24 26 L22.5 21.5 L18 20 L22.5 18.5 Z"
                stroke="var(--primary)"
                strokeWidth="1.6"
              />
            </svg>
          </div>

          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="badge badge-soft" data-tone="pink">
              <Sparkles className="w-3 h-3" /> Sweet Eighteen Surprise
            </span>
          </div>

          <p className="type-label text-muted-foreground mb-1.5">MADE WITH ENDLESS LOVE FOR</p>

          <h1 className="type-h1 italic mb-3" style={{ color: "var(--primary)" }}>
            Monika, 18 ♡
          </h1>

          <p className="type-body text-muted-foreground max-w-sm mx-auto mb-7">
            A dreamy pink birthday keepsake from the friends who adore you — with your prettiest
            photos, birthday wishes, Italian music, and a special #5 cameo.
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
              tint="#e13c88"
              onClick={handleOpen}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase">
                Open Your 18th Gift
                <ArrowRight className="w-4 h-4" />
              </span>
            </LiquidGlass>
            <span className="type-mono text-[11px] text-muted-foreground inline-flex items-center gap-1.5">
              <Music2 className="w-3.5 h-3.5" /> 31.12 · Plays &ldquo;Tanti Auguri a Te&rdquo; 🇮🇹
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
