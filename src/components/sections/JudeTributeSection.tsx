import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Flame, Heart, Sparkles, Star, Trophy } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { JUDE_PHOTOS, SECOND_VIP_PHOTOS } from "@/data/monika";
import { launchRisoConfetti } from "@/lib/confetti";
import { playBelligol } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface JudeTributeSectionProps {
  isDark: boolean;
}

const VIP_CHANTS = [
  "Official 18th Birthday Approval: Monika turns 18 — pure icon energy, zero competition! ♡",
  "Arms wide open to Sweet 18! Both VIPs showed up for our Dec 31st birthday queen. ✨",
  "90+5' Winner Energy + Starlight Charm: may 18 bring you everything you dream of! ♡",
  "Buon 18° Compleanno Monika — keep mogging everyone as always 🙏😭❤️",
];

export function JudeTributeSection({ isDark }: JudeTributeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const celebSvgRef = useRef<SVGSVGElement>(null);
  const [judeIdx, setJudeIdx] = useState(0);
  const [vip2Idx, setVip2Idx] = useState(0);
  const [chantIdx, setChantIdx] = useState(0);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const currentJude = JUDE_PHOTOS[judeIdx];
  const currentVip2 = SECOND_VIP_PHOTOS[vip2Idx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".jude-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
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
    launchRisoConfetti({ count: 100, originX: 0.5, originY: 0.52 });

    const svgEl = celebSvgRef.current;
    if (svgEl) {
      const shapes = svgEl.querySelectorAll("path, circle, line");
      const drawables = svg.createDrawable(shapes);
      animate(drawables, {
        draw: ["0 0", "0 1"],
        duration: 1050,
        delay: stagger(80),
        ease: "outQuart",
      });
    }
  };

  return (
    <section id="jude" ref={sectionRef} className="riso-section riso-container relative z-10">
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          VIP GUESTS ♡
        </span>
        <span className="type-label text-muted-foreground">
          MONIKA&apos;S SPECIAL BIRTHDAY CAMEOS
        </span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          JUDE #5 &amp; SPECIAL GUEST ✨
        </span>
      </div>

      <div className="riso-glass-panel p-5 sm:p-8 relative overflow-hidden space-y-6">
        {/* Top Intro Header */}
        <div className="jude-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="badge badge-solid">
                <Trophy className="w-3 h-3" /> OFFICIAL VIP APPEARANCES
              </span>
              <span className="badge badge-soft" data-tone="pink">
                <Heart className="w-3 h-3" fill="currentColor" /> MONIKA&apos;S FAVORITES
              </span>
            </div>
            <h2 className="type-h1">
              VIP Birthday Guests for{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                Monika&apos;s 18th!
              </span>
            </h2>
          </div>
          <p className="type-small text-muted-foreground max-w-[40ch]">
            We couldn&apos;t celebrate your 18th without inviting your favorites to the party —
            switch between their photos below! ♡
          </p>
        </div>

        {/* Dual Side-by-Side Glossy VIP Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* VIP Card 1: Jude Bellingham #5 */}
          <div className="jude-reveal flex flex-col items-center gap-3.5">
            <div className="relative group w-full max-w-[320px]">
              <div
                className="absolute -inset-2 rounded-[30px] blur-2xl opacity-40 pointer-events-none"
                style={{ background: "linear-gradient(135deg, #ff9ed0, #e5a8ff)" }}
              />
              <div
                className="relative rounded-[24px] overflow-hidden border-[3px] aspect-[4/5]"
                style={{
                  borderColor: "rgba(255, 255, 255, 0.92)",
                  background: "var(--muted)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  key={currentJude.id}
                  src={currentJude.src}
                  alt={`Jude Bellingham — ${currentJude.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    className="lg-photo-tag text-white text-[10px] font-semibold uppercase tracking-wider max-w-[75%] overflow-hidden"
                  >
                    <span className="truncate">{currentJude.tag}</span>
                  </LiquidGlass>
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    tint="#e13c88"
                    className="lg-photo-tag text-white font-heading font-bold text-xs shrink-0"
                  >
                    #5
                  </LiquidGlass>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius={16}
                    bezel={12}
                    className="lg-photo-caption text-white w-full"
                  >
                    <div className="font-heading italic font-bold text-base leading-tight">
                      Jude Bellingham
                    </div>
                    <div className="text-[11px] opacity-90 mt-0.5">{currentJude.caption}</div>
                  </LiquidGlass>
                </div>
              </div>
            </div>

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
                  onClick={() => setJudeIdx(idx)}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap"
                  style={{
                    background:
                      judeIdx === idx
                        ? "linear-gradient(135deg, #f05ca3, #d6337c)"
                        : "transparent",
                    color: judeIdx === idx ? "#ffffff" : "var(--foreground)",
                  }}
                >
                  {p.label}
                </button>
              ))}
            </LiquidGlass>
          </div>

          {/* VIP Card 2: Special VIP Guest */}
          <div className="jude-reveal flex flex-col items-center gap-3.5">
            <div className="relative group w-full max-w-[320px]">
              <div
                className="absolute -inset-2 rounded-[30px] blur-2xl opacity-40 pointer-events-none"
                style={{ background: "linear-gradient(135deg, #e5a8ff, #ff9ed0)" }}
              />
              <div
                className="relative rounded-[24px] overflow-hidden border-[3px] aspect-[4/5]"
                style={{
                  borderColor: "rgba(255, 255, 255, 0.92)",
                  background: "var(--muted)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  key={currentVip2.id}
                  src={currentVip2.src}
                  alt={`Special Birthday VIP Guest — ${currentVip2.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    className="lg-photo-tag text-white text-[10px] font-semibold uppercase tracking-wider max-w-[75%] overflow-hidden"
                  >
                    <span className="truncate">{currentVip2.tag}</span>
                  </LiquidGlass>
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius="capsule"
                    bezel={10}
                    tint="#e13c88"
                    className="lg-photo-tag text-white font-heading font-bold text-xs shrink-0"
                  >
                    ♡
                  </LiquidGlass>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <LiquidGlass
                    variant="clear"
                    dim
                    radius={16}
                    bezel={12}
                    className="lg-photo-caption text-white w-full"
                  >
                    <div className="font-heading italic font-bold text-base leading-tight">
                      Special Guest ✨
                    </div>
                    <div className="text-[11px] opacity-90 mt-0.5">{currentVip2.caption}</div>
                  </LiquidGlass>
                </div>
              </div>
            </div>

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
                  onClick={() => setVip2Idx(idx)}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap"
                  style={{
                    background:
                      vip2Idx === idx
                        ? "linear-gradient(135deg, #f05ca3, #d6337c)"
                        : "transparent",
                    color: vip2Idx === idx ? "#ffffff" : "var(--foreground)",
                  }}
                >
                  {p.label}
                </button>
              ))}
            </LiquidGlass>
          </div>
        </div>

        {/* Interactive Celebration Strip */}
        <div
          className="jude-reveal p-4 sm:p-5 rounded-[22px] border flex flex-col lg:flex-row items-center justify-between gap-4"
          style={{
            borderColor: "var(--border)",
            background: "var(--glass-surface-strong)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <svg
              ref={celebSvgRef}
              viewBox="0 0 120 96"
              className="w-20 h-16 shrink-0"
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

            <div className="space-y-1">
              <div
                className="type-label flex items-center justify-center sm:justify-start gap-1.5"
                style={{ color: "var(--primary)" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                VIP BIRTHDAY SHOUTOUT {celebrationCount > 0 ? `· ×${celebrationCount}` : ""}
              </div>
              <p className="type-small sm:type-body font-semibold leading-snug">
                &ldquo;{VIP_CHANTS[chantIdx]}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-1.5 shrink-0">
            <LiquidGlass
              as="button"
              data-sound="custom"
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={14}
              interactive
              tint="#e13c88"
              onClick={triggerCelebration}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest">
                <Flame className="w-4 h-4" />
                Hit the Celebration
              </span>
            </LiquidGlass>
            <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
              <Star className="w-3 h-3" /> Tap for pink confetti
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
