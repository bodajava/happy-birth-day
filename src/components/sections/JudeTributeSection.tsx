import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Flame, Heart, Sparkles, Star } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { SECOND_VIP_PHOTOS } from "@/data/monika";
import { launchRisoConfetti } from "@/lib/confetti";
import { playBelligol } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface JudeTributeSectionProps {
  isDark: boolean;
}

const VIP_CHANTS = [
  "Official 18th Birthday Cameo: wishing Monika the happiest 18th! ♡",
  "Buon 18° Compleanno Monika — keep mogging everyone as always 🙏😭❤️",
  "New Year's Eve magic + main-character energy for December 31st! ✨",
  "Turning 18 never looked this iconic — happy birthday Monika! ♡",
];

export function JudeTributeSection({ isDark }: JudeTributeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const starSvgRef = useRef<SVGSVGElement>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [chantIdx, setChantIdx] = useState(0);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const currentPhoto = SECOND_VIP_PHOTOS[photoIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".jude-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const triggerCelebration = () => {
    playBelligol();
    setChantIdx((c) => (c + 1) % VIP_CHANTS.length);
    setCelebrationCount((n) => n + 1);
    launchRisoConfetti({ count: 95, originX: 0.5, originY: 0.55 });

    const svgEl = starSvgRef.current;
    if (svgEl) {
      const shapes = svgEl.querySelectorAll("path, circle");
      const drawables = svg.createDrawable(shapes);
      animate(drawables, {
        draw: ["0 0", "0 1"],
        duration: 1000,
        delay: stagger(90),
        ease: "outQuart",
      });
    }
  };

  return (
    <section id="jude" ref={sectionRef} className="riso-section riso-container relative z-10">
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          FOLIO 03
        </span>
        <span className="type-label text-muted-foreground">SPECIAL VIP BIRTHDAY GUEST</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          COLLECTOR CARD · 31.12
        </span>
      </div>

      <div className="riso-glass-panel p-5 sm:p-8 relative overflow-hidden">
        {/* Giant subtle "18" watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 font-heading font-extrabold leading-none select-none"
          style={{
            fontSize: "clamp(140px, 24vw, 260px)",
            color: isDark ? "rgba(255, 111, 181, 0.08)" : "rgba(214, 31, 122, 0.07)",
            letterSpacing: "-0.06em",
          }}
        >
          18
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center relative z-10">
          {/* Left: Risograph Collectible VIP Photo Card */}
          <div className="jude-reveal lg:col-span-5 flex flex-col gap-3.5 max-w-[330px] mx-auto w-full">
            <div className="relative group pr-1.5 pb-1.5">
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
                  alt={`Special Birthday VIP Guest — ${currentPhoto.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    className="lg-photo-tag text-white font-code text-[10px] uppercase tracking-wider max-w-[75%] overflow-hidden"
                  >
                    <span className="truncate">{currentPhoto.tag}</span>
                  </LiquidGlass>
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    tint="#d61f7a"
                    className="lg-photo-tag text-white font-heading font-extrabold text-xs shrink-0"
                  >
                    VIP
                  </LiquidGlass>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius={10}
                    bezel={10}
                    className="lg-photo-caption text-white w-full"
                  >
                    <div className="font-heading font-extrabold text-base leading-tight">
                      SPECIAL GUEST ✨
                    </div>
                    <div className="font-code text-[10px] opacity-90 uppercase tracking-wider mt-0.5">
                      {currentPhoto.caption}
                    </div>
                  </LiquidGlass>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <LiquidGlass
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                className="lg-switch-shell"
              >
                {SECOND_VIP_PHOTOS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className="px-4 py-2 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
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

          {/* Right: Editorial VIP Tribute + Celebration Button */}
          <div className="jude-reveal lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-solid">
                <Heart className="w-3 h-3" fill="currentColor" /> SPECIAL GUEST CAMEO
              </span>
              <span className="badge badge-soft" data-tone="pink">
                MONIKA&apos;S FAVORITE ✨
              </span>
            </div>

            <h2 className="type-h1">
              A VIP Guest for{" "}
              <span
                className="inline-block px-2"
                style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}
              >
                Monika&apos;s 18th!
              </span>
            </h2>

            <p className="type-body text-muted-foreground max-w-[52ch]">
              Because we know who she likes, we had to give him his own special spot on her 18th
              birthday page — switch between both photos on the left!
            </p>

            {/* Interactive Celebration Quote + Anime.js Starburst */}
            <div
              className="p-4 sm:p-5 rounded-[4px] border-2 flex flex-col sm:flex-row items-center gap-4"
              style={{
                borderColor: "var(--primary)",
                background: "var(--glass-surface-strong)",
              }}
            >
              <svg
                ref={starSvgRef}
                viewBox="0 0 96 96"
                className="w-16 h-16 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <path
                  d="M48 16 L54 40 L78 48 L54 56 L48 80 L42 56 L18 48 L42 40 Z"
                  stroke="var(--primary)"
                  strokeWidth="2.4"
                  strokeLinejoin="miter"
                />
              </svg>

              <div className="space-y-1 text-center sm:text-left">
                <div
                  className="type-label flex items-center justify-center sm:justify-start gap-1.5"
                  style={{ color: "var(--primary)" }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  VIP BIRTHDAY DISPATCH {celebrationCount > 0 ? `· ×${celebrationCount}` : ""}
                </div>
                <p className="type-body font-semibold leading-snug">
                  &ldquo;{VIP_CHANTS[chantIdx]}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <LiquidGlass
                as="button"
                data-sound="custom"
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                interactive
                tint="#d61f7a"
                onClick={triggerCelebration}
                className="lg-cta-pill cursor-pointer border-0"
              >
                <span className="inline-flex items-center gap-2 font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
                  <Flame className="w-4 h-4" />
                  Hit the Celebration
                </span>
              </LiquidGlass>

              <span className="type-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" /> Tap for pink confetti
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
