import { useEffect, useRef, type CSSProperties } from "react";
import { animate, stagger } from "animejs";
import { ScrollSplitCard, type SplitService } from "@/components/scroll-split-card";
import { LiquidGlass } from "@/components/liquid-glass";

interface HeroSplitSectionProps {
  isDark: boolean;
}

const HERO_CHAPTERS: [SplitService, SplitService, SplitService] = [
  {
    kicker: "Chapter 01 · 31.12",
    title: "Born on the Grand Finale",
    body: "A December 31st birthday means the entire planet stays awake, counts down to midnight, and lights up the sky just as your day peaks.",
    points: [
      "Global fireworks every single year",
      "Main-character energy since day one",
      "Turning every room warmer instantly",
    ],
    meta: "DATE · 31 DECEMBER · NYE ROYALTY",
    accent: "#ff48a0",
    glyph: "31.12",
  },
  {
    kicker: "Chapter 02 · Milestone",
    title: "Welcome to Eighteen",
    body: "Officially stepping into your boldest chapter yet — bigger dreams, unforgettable late-night stories, and friends cheering at full volume.",
    points: [
      "Fresh adventures & zero limits ahead",
      "Eighteen years of kindness & brilliance",
      "An entire wall of wishes waiting below",
    ],
    meta: "AGE · 18 · COLLECTOR'S ISSUE NO. 18",
    accent: "#1d3aa8",
    glyph: "18",
  },
  {
    kicker: "Chapter 03 · VIP Guest",
    title: "Jude Bellingham #5 Approved",
    body: "No 18th birthday zine for Monika is complete without Real Madrid & England's #5 bringing 90+5' winner clutch energy to the celebration.",
    points: [
      "Official Belligol arms-out tribute",
      "Riso Blue & white matchday palette",
      "Interactive celebration button below",
    ],
    meta: "KIT NO. 05 · HEY JUDE SPECIAL",
    accent: "#4a2a8a",
    glyph: "#05",
  },
];

function MonikaCoverFront({ isDark }: { isDark: boolean }) {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #1a183b 0%, #111026 52%, #2a1844 100%)"
          : "linear-gradient(135deg, #fbf7ea 0%, #f4eddc 50%, #ffe0ef 100%)",
        color: "var(--foreground)",
      }}
    >
      {/* Halftone dot screen texture across the cover */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          backgroundImage: "var(--grain)",
          backgroundSize: "6px 6px",
        }}
      />

      {/* Misregistered Fluorescent Pink geometric press drum shape */}
      <div
        className="absolute -left-10 -bottom-16 w-[48%] h-[68%] rounded-[4px] pointer-events-none"
        style={{
          background: isDark ? "rgba(255, 111, 181, 0.22)" : "rgba(255, 183, 217, 0.72)",
          transform: "rotate(-4deg)",
        }}
      />
      {/* Riso Blue outline offset by 4px for genuine misregistration */}
      <div
        className="absolute -left-9 -bottom-14 w-[48%] h-[68%] rounded-[4px] pointer-events-none border-2"
        style={{
          borderColor: "var(--primary)",
          transform: "rotate(-4deg)",
          opacity: 0.65,
        }}
      />

      {/* Giant Background Numeral "18" */}
      <div
        aria-hidden="true"
        className="absolute -left-2 top-[12%] font-heading font-extrabold leading-none pointer-events-none"
        style={{
          fontSize: "clamp(130px, 24vw, 290px)",
          letterSpacing: "-0.06em",
          color: isDark ? "rgba(244, 237, 220, 0.08)" : "rgba(29, 58, 168, 0.09)",
        }}
      >
        18
      </div>

      {/* Cover layout: Stacked editorial on mobile (<640px), 12-col zine spread on desktop */}
      <div className="relative z-10 w-full h-full flex flex-col sm:grid sm:grid-cols-12 items-stretch p-3.5 sm:p-7 gap-3 sm:gap-5">
        {/* Top colophon strip spanning full width */}
        <div
          className="sm:col-span-12 flex items-center justify-between border-b-2 pb-2 self-start w-full shrink-0"
          style={{ borderColor: "var(--primary)" }}
        >
          <span className="font-code text-[10px] sm:text-xs tracking-[0.1em] uppercase font-medium">
            RISO ZINE · ISSUE NO. 18
          </span>
          <span className="hidden sm:inline font-code text-[11px] tracking-[0.1em] uppercase opacity-80">
            31 DECEMBER · NEW YEAR&apos;S EVE EDITION
          </span>
          <span
            className="font-code text-[10px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 uppercase font-medium"
            style={{
              background: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
          >
            #05 APPROVED
          </span>
        </div>

        {/* Portrait Frame: Top on mobile, Right side on desktop */}
        <div className="order-1 sm:order-2 sm:col-span-5 flex items-center justify-center relative h-[46%] sm:h-auto shrink-0 sm:py-1">
          <div className="relative w-full h-full sm:max-h-[340px]">
            {/* Misregistered Pink offset plate behind photo */}
            <div
              className="absolute inset-0 translate-x-[5px] translate-y-[5px] sm:translate-x-[6px] sm:translate-y-[6px] rounded-[4px]"
              style={{ background: "var(--accent)", opacity: 0.85 }}
            />
            <div
              className="relative w-full h-full rounded-[4px] overflow-hidden border-2"
              style={{ borderColor: "var(--primary)" }}
            >
              <img
                src="/images/monika-1.jpg"
                alt="Monika turning 18 cover portrait"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle edge glass label inside portrait */}
              <div
                className="absolute bottom-2 left-2 right-2 px-3 py-1.5 backdrop-blur-md border text-[10px] font-code uppercase tracking-wider flex items-center justify-between"
                style={{
                  background: isDark ? "rgba(21,20,43,0.72)" : "rgba(251,247,234,0.85)",
                  borderColor: "var(--primary)",
                  color: "var(--foreground)",
                }}
              >
                <span>COVER STAR</span>
                <span>31/12</span>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Typography Block: Below photo on mobile, Left side on desktop */}
        <div className="order-2 sm:order-1 sm:col-span-7 flex flex-col justify-between flex-1 py-0.5 sm:py-2 min-w-0">
          <div className="space-y-1.5 sm:space-y-2">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 border border-current/40 backdrop-blur-md"
              style={{ background: "var(--glass-surface)" }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
              <span className="font-code text-[10px] sm:text-[11px] uppercase tracking-widest">
                Turning Eighteen
              </span>
            </div>

            <div className="relative pt-0.5 sm:pt-1">
              <div
                aria-hidden="true"
                className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] absolute inset-0 translate-x-[3px] translate-y-[3px]"
                style={{
                  fontSize: "clamp(38px, 7.6vw, 96px)",
                  color: "var(--accent)",
                  opacity: isDark ? 0.65 : 0.85,
                }}
              >
                MONIKA
              </div>
              <div
                className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] relative"
                style={{
                  fontSize: "clamp(38px, 7.6vw, 96px)",
                  color: "var(--foreground)",
                }}
              >
                MONIKA
              </div>
            </div>

            <p className="hidden sm:block font-body text-sm sm:text-base max-w-[34ch] leading-snug opacity-90 pt-1">
              Printed in two inks &amp; liquid glass — celebrating eighteen radiant years on the
              very last night of the year.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
            <div
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 border backdrop-blur-md"
              style={{
                background: "var(--glass-surface-strong)",
                borderColor: "var(--primary)",
              }}
            >
              <div className="font-code text-[9px] uppercase tracking-widest opacity-70">DATE</div>
              <div className="font-heading font-extrabold text-sm sm:text-lg leading-tight">
                31.12
              </div>
            </div>
            <div
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 border backdrop-blur-md"
              style={{
                background: "var(--glass-surface-strong)",
                borderColor: "var(--primary)",
              }}
            >
              <div className="font-code text-[9px] uppercase tracking-widest opacity-70">
                CHAPTER
              </div>
              <div className="font-heading font-extrabold text-sm sm:text-lg leading-tight">
                NO. 18
              </div>
            </div>
            <div
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 border backdrop-blur-md"
              style={{
                background: "var(--glass-surface-strong)",
                borderColor: "var(--primary)",
              }}
            >
              <div className="font-code text-[9px] uppercase tracking-widest opacity-70">
                VIP GUEST
              </div>
              <div className="font-heading font-extrabold text-sm sm:text-lg leading-tight">
                JUDE #5
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSplitSection({ isDark }: HeroSplitSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const chars = el.querySelectorAll(".hero-char");
    const anim = animate(chars, {
      opacity: [0, 1],
      translateY: [18, 0],
      delay: stagger(32, { start: 180 }),
      duration: 620,
      ease: "outExpo",
    });
    return () => {
      anim.pause();
    };
  }, []);

  const headline = "Happy 18th, Monika.";

  return (
    <section id="cover" className="relative z-10">
      <ScrollSplitCard
        className="monika-hero-split"
        style={
          {
            "--fd-ssc-bg": "transparent",
            "--fd-ssc-back": "var(--card)",
            "--fd-ssc-ink": "var(--foreground)",
            "--fd-ssc-muted": "var(--muted-foreground)",
          } as CSSProperties
        }
        length={2.9}
        cue="Scroll to split & flip"
        front={<MonikaCoverFront isDark={isDark} />}
        services={HERO_CHAPTERS}
        intro={
          <div className="flex flex-col items-center gap-2.5">
            <LiquidGlass
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={12}
              tint={isDark ? "#ff6fb5" : "#1d3aa8"}
              className="lg-badge-pill"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: isDark ? "#1a0f2e" : "#ffb7d9" }}
              />
              <span className="type-label">DEC 31 · COLLECTOR&apos;S ISSUE NO. 18</span>
            </LiquidGlass>
            <h1 ref={titleRef} className="type-h1 text-foreground flex flex-wrap justify-center gap-x-[0.26em]">
              {headline.split(" ").map((word, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap">
                  {word.split("").map((ch, cIdx) => (
                    <span key={cIdx} className="hero-char inline-block">
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>
        }
        outro={
          <div className="flex flex-col items-center gap-2">
            <span className="badge badge-solid" data-tone="pink">
              THREE CHAPTERS · ONE ICONIC NIGHT
            </span>
            <h2 className="type-h1 text-foreground">Eighteen starts at midnight.</h2>
          </div>
        }
      />
    </section>
  );
}
