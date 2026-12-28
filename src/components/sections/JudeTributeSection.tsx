import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Flame, Sparkles, Star, Trophy } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { JUDE_PHOTOS } from "@/data/monika";
import { launchRisoConfetti } from "@/lib/confetti";
import { playBelligol } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface JudeTributeSectionProps {
  isDark: boolean;
}

const BELLIGOL_CHANTS = [
  "90+5' Winner Energy: Monika officially turns 18 — pure class, zero offsides.",
  "Arms wide open to Chapter 18! The Bernabéu stands up for the Dec 31st icon.",
  "HEY JUDE — tell Monika she's rated 99 OVR in kindness, style, and loyalty.",
  "New Year's Eve magic + #05 aura: this year is already trophy-winning.",
];

export function JudeTributeSection({ isDark }: JudeTributeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const celebSvgRef = useRef<SVGSVGElement>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [chantIdx, setChantIdx] = useState(0);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const currentPhoto = JUDE_PHOTOS[photoIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".jude-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const triggerBelligol = () => {
    playBelligol();
    setChantIdx((c) => (c + 1) % BELLIGOL_CHANTS.length);
    setCelebrationCount((n) => n + 1);
    launchRisoConfetti({ count: 95, originX: 0.5, originY: 0.55 });

    // Anime.js v4 live SVG stroke draw of the iconic arms-wide Bellingham pose + #5 crown
    const svgEl = celebSvgRef.current;
    if (svgEl) {
      const shapes = svgEl.querySelectorAll("path, circle, line");
      const drawables = svg.createDrawable(shapes);
      animate(drawables, {
        draw: ["0 0", "0 1"],
        duration: 1100,
        delay: stagger(80),
        ease: "outQuart",
      });
    }
  };

  return (
    <section id="jude" ref={sectionRef} className="riso-section riso-container relative z-10">
      {/* Folio 04 Rule */}
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          FOLIO 04
        </span>
        <span className="type-label text-muted-foreground">
          SPECIAL GUEST APPEARANCE · JUDE BELLINGHAM #5
        </span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          BELLIGOL COLLECTOR CARD
        </span>
      </div>

      <div className="riso-glass-panel p-6 sm:p-10 relative overflow-hidden">
        {/* Giant #05 watermark in background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 font-heading font-extrabold leading-none select-none"
          style={{
            fontSize: "clamp(140px, 24vw, 280px)",
            color: isDark ? "rgba(255, 111, 181, 0.08)" : "rgba(29, 58, 168, 0.07)",
            letterSpacing: "-0.06em",
          }}
        >
          05
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          {/* Left: Collectible Photo Card with Live Switcher */}
          <div className="jude-reveal lg:col-span-5 flex flex-col gap-4 max-w-[380px] mx-auto w-full">
            <div className="relative group">
              {/* Misregistered pink offset block */}
              <div
                className="absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-[6px]"
                style={{ background: "var(--accent)", opacity: 0.9 }}
              />
              <div
                className="relative rounded-[6px] overflow-hidden border-2 aspect-[4/5]"
                style={{ borderColor: "var(--primary)", background: "var(--muted)" }}
              >
                <img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={`Jude Bellingham — ${currentPhoto.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Top Liquid Glass Player Crest Pill */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    className="lg-photo-tag text-white font-code text-[10px] sm:text-[11px] uppercase tracking-wider max-w-[75%] overflow-hidden"
                  >
                    <span className="truncate">{currentPhoto.tag}</span>
                  </LiquidGlass>
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    tint="#1d3aa8"
                    className="lg-photo-tag text-white font-heading font-extrabold text-xs sm:text-sm shrink-0"
                  >
                    #5
                  </LiquidGlass>
                </div>

                {/* Bottom Liquid Glass Caption Bar */}
                <div className="absolute bottom-3 left-3 right-3">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius={10}
                    className="lg-photo-caption text-white w-full"
                  >
                    <div className="font-heading font-extrabold text-base leading-tight">
                      JUDE BELLINGHAM
                    </div>
                    <div className="font-code text-[10px] opacity-85 uppercase tracking-wider mt-0.5">
                      {currentPhoto.caption}
                    </div>
                  </LiquidGlass>
                </div>
              </div>
            </div>

            {/* Switch between the two real Jude photos */}
            <div className="flex items-center justify-center">
              <LiquidGlass
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                className="lg-switch-shell"
              >
                {JUDE_PHOTOS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className="px-5 py-2.5 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      background: photoIdx === idx ? "var(--primary)" : "transparent",
                      color:
                        photoIdx === idx ? "var(--primary-foreground)" : "var(--foreground)",
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </LiquidGlass>
            </div>
          </div>

          {/* Right: Editorial Tribute + Interactive Belligol Celebration */}
          <div className="jude-reveal lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-solid">
                <Trophy className="w-3 h-3" /> OFFICIAL BIRTHDAY CAMEO
              </span>
              <span className="badge badge-soft" data-tone="pink">
                MONIKA&apos;S FAVORITE #5
              </span>
            </div>

            <h2 className="type-h1">
              Hey Jude —{" "}
              <span
                className="inline-block px-2"
                style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}
              >
                Monika&apos;s 18!
              </span>
            </h2>

            <p className="type-body text-muted-foreground max-w-[54ch]">
              Because we know how much you adore Jude Bellingham, we reserved an entire
              Risograph Blue &amp; Liquid Glass spread for #5 himself — wishing you a 90+5&apos;
              clutch birthday packed with trophies, style, and arms-wide-open energy.
            </p>

            {/* 4 Liquid Glass Matchday Stat Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "JERSEY", value: "#05" },
                { label: "BIRTHDAY", value: "31.12" },
                { label: "NEW ERA", value: "AGE 18" },
                { label: "ICON OVR", value: "99 ★" },
              ].map((stat) => (
                <LiquidGlass
                  key={stat.label}
                  variant="regular"
                  tone={isDark ? "dark" : "light"}
                  radius={10}
                  className="lg-stat-box text-center"
                >
                  <div className="font-code text-[10px] tracking-widest opacity-70 uppercase">
                    {stat.label}
                  </div>
                  <div className="font-heading font-extrabold text-xl mt-0.5">{stat.value}</div>
                </LiquidGlass>
              ))}
            </div>

            {/* Interactive Celebration Quote + Anime.js Arms-Wide SVG */}
            <div
              className="p-5 rounded-[4px] border-2 flex flex-col sm:flex-row items-center gap-5"
              style={{
                borderColor: "var(--primary)",
                background: "var(--glass-surface-strong)",
              }}
            >
              {/* Iconic Arms-Wide Bellingham Silhouette drawn live by Anime.js */}
              <svg
                ref={celebSvgRef}
                viewBox="0 0 120 96"
                className="w-24 h-20 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="60" cy="22" r="9" stroke="var(--primary)" strokeWidth="2.5" />
                <path
                  d="M14 34 L46 40 L60 36 L74 40 L106 34"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M52 40 L52 66 L44 88 M68 40 L68 66 L76 88"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 18 L26 22 M98 18 L94 22 M60 4 L60 9"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="space-y-1.5 text-center sm:text-left">
                <div className="type-label flex items-center justify-center sm:justify-start gap-1.5" style={{ color: "var(--primary)" }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  BELLIGOL BIRTHDAY DISPATCH{" "}
                  {celebrationCount > 0 ? `· ×${celebrationCount}` : ""}
                </div>
                <p className="type-body font-semibold leading-snug">
                  &ldquo;{BELLIGOL_CHANTS[chantIdx]}&rdquo;
                </p>
              </div>
            </div>

            {/* Trigger Celebration Button */}
            <div className="flex flex-wrap items-center gap-4">
              <LiquidGlass
                as="button"
                data-sound="custom"
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                interactive
                tint={isDark ? "#ff6fb5" : "#1d3aa8"}
                onClick={triggerBelligol}
                className="lg-cta-pill cursor-pointer border-0"
              >
                <span className="inline-flex items-center gap-2 font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
                  <Flame className="w-4 h-4" />
                  Hit the Belligol Celebration
                </span>
              </LiquidGlass>

              <span className="type-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" /> Tap to fire Anime.js pose + confetti
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
