import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Flame, Heart, Sparkles, Star, Trophy } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { JUDE_PHOTOS } from "@/data/monika";
import { launchRisoConfetti } from "@/lib/confetti";
import { playBelligol } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface JudeTributeSectionProps {
  isDark: boolean;
}

const BELLIGOL_CHANTS = [
  "90+5' Winner Energy: Monika officially turns 18 — pure class, zero offsides! ♡",
  "Arms wide open to Sweet 18! The whole stadium is cheering for our Dec 31st queen.",
  "HEY JUDE — tell Monika she's rated 99 OVR in beauty, kindness, and iconic style.",
  "New Year's Eve sparkle + #05 aura: this year is already trophy-winning! ✨",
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
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          CHAPTER 04
        </span>
        <span className="type-label text-muted-foreground">
          VIP BIRTHDAY GUEST · JUDE BELLINGHAM #5
        </span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          MONIKA&apos;S #1 FAVORITE ♡
        </span>
      </div>

      <div className="riso-glass-panel p-6 sm:p-10 relative overflow-hidden">
        {/* Soft blush #05 watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 font-heading italic font-bold leading-none select-none"
          style={{
            fontSize: "clamp(140px, 24vw, 280px)",
            color: isDark ? "rgba(255, 119, 183, 0.08)" : "rgba(232, 76, 150, 0.08)",
          }}
        >
          05
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          {/* Left: Glossy Pink-Framed Collectible Jude Card */}
          <div className="jude-reveal lg:col-span-5 flex flex-col gap-4 max-w-[380px] mx-auto w-full">
            <div className="relative group">
              <div
                className="absolute -inset-2 rounded-[30px] blur-2xl opacity-45 pointer-events-none"
                style={{ background: "linear-gradient(135deg, #ff9ed0, #e5a8ff)" }}
              />
              <div
                className="relative rounded-[26px] overflow-hidden border-[3px] aspect-[4/5]"
                style={{
                  borderColor: "rgba(255, 255, 255, 0.92)",
                  background: "var(--muted)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={`Jude Bellingham — ${currentPhoto.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Top Liquid Glass Pills */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    className="lg-photo-tag text-white text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider max-w-[75%] overflow-hidden"
                  >
                    <span className="truncate">{currentPhoto.tag}</span>
                  </LiquidGlass>
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    tint="#e13c88"
                    className="lg-photo-tag text-white font-heading font-bold text-xs sm:text-sm shrink-0"
                  >
                    #5
                  </LiquidGlass>
                </div>

                {/* Bottom Liquid Glass Caption */}
                <div className="absolute bottom-3 left-3 right-3">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius={18}
                    bezel={12}
                    className="lg-photo-caption text-white w-full"
                  >
                    <div className="font-heading italic font-bold text-lg leading-tight">
                      Jude Bellingham
                    </div>
                    <div className="text-[11px] opacity-90 mt-0.5">{currentPhoto.caption}</div>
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
                    className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap"
                    style={{
                      background:
                        photoIdx === idx
                          ? "linear-gradient(135deg, #f05ca3, #d6337c)"
                          : "transparent",
                      color: photoIdx === idx ? "#ffffff" : "var(--foreground)",
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </LiquidGlass>
            </div>
          </div>

          {/* Right: Girly VIP Shoutout + Interactive Belligol Celebration */}
          <div className="jude-reveal lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-solid">
                <Trophy className="w-3 h-3" /> OFFICIAL VIP CAMEO
              </span>
              <span className="badge badge-soft" data-tone="pink">
                <Heart className="w-3 h-3" fill="currentColor" /> MONIKA&apos;S FAVORITE #5
              </span>
            </div>

            <h2 className="type-h1">
              Hey Jude —{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                Monika&apos;s 18!
              </span>
            </h2>

            <p className="type-body text-muted-foreground max-w-[54ch]">
              Because we all know how much you adore Jude Bellingham, we couldn&apos;t throw your
              18th birthday celebration without giving #5 his own dreamy pink VIP spot — sending
              90+5&apos; magic and arms-wide-open birthday love! ♡
            </p>

            {/* 4 Liquid Glass Stat Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "JERSEY", value: "#05" },
                { label: "BIRTHDAY", value: "31.12" },
                { label: "NEW ERA", value: "Sweet 18" },
                { label: "RATING", value: "99 ♡" },
              ].map((stat) => (
                <LiquidGlass
                  key={stat.label}
                  variant="regular"
                  tone={isDark ? "dark" : "light"}
                  radius={18}
                  bezel={12}
                  className="lg-stat-box text-center"
                >
                  <div className="text-[10px] font-semibold tracking-widest opacity-65 uppercase">
                    {stat.label}
                  </div>
                  <div
                    className="font-heading font-bold text-xl mt-0.5"
                    style={{ color: "var(--primary)" }}
                  >
                    {stat.value}
                  </div>
                </LiquidGlass>
              ))}
            </div>

            {/* Interactive Celebration Quote + Anime.js Arms-Wide SVG */}
            <div
              className="p-5 rounded-[22px] border flex flex-col sm:flex-row items-center gap-5"
              style={{
                borderColor: "var(--border)",
                background: "var(--glass-surface-strong)",
              }}
            >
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
                <div
                  className="type-label flex items-center justify-center sm:justify-start gap-1.5"
                  style={{ color: "var(--primary)" }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  BELLIGOL BIRTHDAY MESSAGE{" "}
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
                tint="#e13c88"
                onClick={triggerBelligol}
                className="lg-cta-pill cursor-pointer border-0"
              >
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest">
                  <Flame className="w-4 h-4" />
                  Hit the Belligol Celebration
                </span>
              </LiquidGlass>

              <span className="type-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" /> Tap for pink confetti &amp; #5 animation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
