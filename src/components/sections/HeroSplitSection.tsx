import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import { Check } from "lucide-react";
import { ScrollSplitCard, type SplitService } from "@/components/scroll-split-card";
import { LiquidGlass } from "@/components/liquid-glass";

gsap.registerPlugin(ScrollTrigger);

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

function useIsDesktop(breakpoint = 768) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= breakpoint : true
  );

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isDesktop;
}

/** Desktop 12-column unified cover artwork for ScrollSplitCard (no backdrop-filter inside 3D face for Safari safety) */
function MonikaDesktopCoverFront({ isDark }: { isDark: boolean }) {
  const plateBg = isDark ? "rgba(29, 28, 58, 0.9)" : "rgba(251, 247, 234, 0.92)";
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
      {/* Halftone dot screen texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{ backgroundImage: "var(--grain)", backgroundSize: "6px 6px" }}
      />

      {/* Misregistered Fluorescent Pink press block */}
      <div
        className="absolute -left-10 -bottom-16 w-[48%] h-[68%] rounded-[4px] pointer-events-none"
        style={{
          background: isDark ? "rgba(255, 111, 181, 0.22)" : "rgba(255, 183, 217, 0.72)",
          transform: "rotate(-4deg)",
        }}
      />
      <div
        className="absolute -left-9 -bottom-14 w-[48%] h-[68%] rounded-[4px] pointer-events-none border-2"
        style={{ borderColor: "var(--primary)", transform: "rotate(-4deg)", opacity: 0.65 }}
      />

      {/* Giant Background Numeral "18" */}
      <div
        aria-hidden="true"
        className="absolute -left-2 top-[12%] font-heading font-extrabold leading-none pointer-events-none"
        style={{
          fontSize: "clamp(150px, 22vw, 290px)",
          letterSpacing: "-0.06em",
          color: isDark ? "rgba(244, 237, 220, 0.08)" : "rgba(29, 58, 168, 0.09)",
        }}
      >
        18
      </div>

      <div className="relative z-10 w-full h-full grid grid-cols-12 items-stretch p-7 gap-5">
        <div
          className="col-span-12 flex items-center justify-between border-b-2 pb-2.5 self-start"
          style={{ borderColor: "var(--primary)" }}
        >
          <span className="font-code text-xs tracking-[0.12em] uppercase font-medium">
            RISOGRAPH ZINE · ISSUE NO. 18
          </span>
          <span className="font-code text-[11px] tracking-[0.1em] uppercase opacity-80">
            31 DECEMBER · NEW YEAR&apos;S EVE EDITION
          </span>
          <span
            className="font-code text-xs px-3 py-1 uppercase font-medium"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            #05 APPROVED
          </span>
        </div>

        <div className="col-span-7 flex flex-col justify-between py-2 min-w-0">
          <div className="space-y-2">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-current/40"
              style={{ background: plateBg }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
              <span className="font-code text-[11px] uppercase tracking-widest">
                Turning Eighteen
              </span>
            </div>

            <div className="relative pt-1">
              <div
                aria-hidden="true"
                className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] absolute inset-0 translate-x-[3px] translate-y-[3px]"
                style={{
                  fontSize: "clamp(54px, 7.2vw, 94px)",
                  color: "var(--accent)",
                  opacity: isDark ? 0.65 : 0.85,
                }}
              >
                MONIKA
              </div>
              <div
                className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] relative"
                style={{
                  fontSize: "clamp(54px, 7.2vw, 94px)",
                  color: "var(--foreground)",
                }}
              >
                MONIKA
              </div>
            </div>

            <p className="font-body text-base max-w-[34ch] leading-snug opacity-90 pt-1">
              Printed in two inks &amp; liquid glass — celebrating eighteen radiant years on the
              very last night of the year.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {[
              { k: "DATE", v: "31.12" },
              { k: "CHAPTER", v: "NO. 18" },
              { k: "VIP GUEST", v: "JUDE #5" },
            ].map((item) => (
              <div
                key={item.k}
                className="px-3.5 py-2 border"
                style={{ background: plateBg, borderColor: "var(--primary)" }}
              >
                <div className="font-code text-[9px] uppercase tracking-widest opacity-70">
                  {item.k}
                </div>
                <div className="font-heading font-extrabold text-lg leading-tight">{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex items-center justify-center relative py-1">
          <div className="relative w-full h-full max-h-[340px]">
            <div
              className="absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-[4px]"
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
              <div
                className="absolute bottom-2.5 left-2.5 right-2.5 px-3.5 py-2 border text-[10px] font-code uppercase tracking-wider flex items-center justify-between"
                style={{
                  background: plateBg,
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
      </div>
    </div>
  );
}

/** Dedicated Mobile (<768px) Editorial Hero — 100% readable, zero clipping, zero iOS 3D bleed-through */
function MobileEditorialHero({ isDark }: { isDark: boolean }) {
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".mobile-chapter-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mobile-chapters-stack",
          start: "top 86%",
          once: true,
        },
      });
    }, mobileRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={mobileRef} className="riso-container pt-24 pb-12 space-y-10">
      {/* Intro Heading */}
      <div className="flex flex-col items-center text-center gap-3">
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
          <span className="type-label text-[11px]">DEC 31 · COLLECTOR&apos;S ISSUE NO. 18</span>
        </LiquidGlass>

        <h1 className="type-h1 text-foreground">Happy 18th, Monika.</h1>
      </div>

      {/* Full-Height Mobile Zine Cover Card */}
      <article className="riso-glass-panel p-4 sm:p-6 space-y-4 overflow-hidden">
        <div
          className="flex items-center justify-between gap-2 pb-2.5 border-b-2"
          style={{ borderColor: "var(--primary)" }}
        >
          <span className="font-code text-[11px] uppercase tracking-wider font-medium">
            RISO ZINE · ISSUE NO. 18
          </span>
          <span
            className="font-code text-[10px] px-2.5 py-1 uppercase font-medium"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            #05 APPROVED
          </span>
        </div>

        {/* Cover Portrait */}
        <div className="relative pr-1.5 pb-1.5">
          <div
            className="absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-[4px]"
            style={{ background: "var(--accent)", opacity: 0.88 }}
          />
          <div
            className="relative rounded-[4px] overflow-hidden border-2 aspect-[4/3]"
            style={{ borderColor: "var(--primary)" }}
          >
            <img
              src="/images/monika-1.jpg"
              alt="Monika turning 18 cover portrait"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 border text-[10px] font-code uppercase tracking-wider flex items-center justify-between"
              style={{
                background: isDark ? "rgba(21,20,43,0.88)" : "rgba(251,247,234,0.92)",
                borderColor: "var(--primary)",
                color: "var(--foreground)",
              }}
            >
              <span>COVER STAR</span>
              <span>31 / 12</span>
            </div>
          </div>
        </div>

        {/* Cover Editorial Typography */}
        <div className="space-y-3 pt-1">
          <span className="badge badge-soft" data-tone="pink">
            TURNING EIGHTEEN · 31 DECEMBER
          </span>

          <div className="relative">
            <div
              aria-hidden="true"
              className="font-heading font-extrabold uppercase leading-[0.9] tracking-[-0.045em] absolute inset-0 translate-x-[3px] translate-y-[3px]"
              style={{
                fontSize: "clamp(46px, 14vw, 64px)",
                color: "var(--accent)",
                opacity: isDark ? 0.65 : 0.85,
              }}
            >
              MONIKA
            </div>
            <div
              className="font-heading font-extrabold uppercase leading-[0.9] tracking-[-0.045em] relative"
              style={{
                fontSize: "clamp(46px, 14vw, 64px)",
                color: "var(--foreground)",
              }}
            >
              MONIKA
            </div>
          </div>

          <p className="type-small text-muted-foreground leading-relaxed">
            Printed in two inks &amp; liquid glass — celebrating eighteen radiant years on the very
            last night of the year.
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { k: "DATE", v: "31.12" },
              { k: "CHAPTER", v: "NO. 18" },
              { k: "VIP GUEST", v: "JUDE #5" },
            ].map((item) => (
              <div
                key={item.k}
                className="px-2.5 py-2 border-2 text-center"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--primary)",
                }}
              >
                <div className="font-code text-[9px] uppercase tracking-wider opacity-70">
                  {item.k}
                </div>
                <div className="font-heading font-extrabold text-sm leading-tight mt-0.5">
                  {item.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Three Full Chapters Header */}
      <div className="text-center space-y-2.5 pt-2">
        <span className="badge badge-solid" data-tone="pink">
          THREE CHAPTERS · ONE ICONIC NIGHT
        </span>
        <h2 className="type-h1 text-foreground">Eighteen starts at midnight.</h2>
      </div>

      {/* Three Full-Height, 100% Unclipped Chapter Cards */}
      <div className="mobile-chapters-stack space-y-5">
        {HERO_CHAPTERS.map((ch, idx) => (
          <article
            key={ch.kicker}
            className="mobile-chapter-card riso-glass-panel p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center justify-center h-7 px-3 rounded-full font-code text-xs font-medium"
                  style={{
                    background: "var(--foreground)",
                    color: "var(--background)",
                  }}
                >
                  0{idx + 1}
                </span>
                <span className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ background: ch.accent }}
                  />
                  {ch.kicker}
                </span>
              </div>

              {ch.glyph && (
                <span
                  className="font-heading font-extrabold text-2xl leading-none tracking-tight"
                  style={{ color: ch.accent }}
                >
                  {ch.glyph}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="type-h2">{ch.title}</h3>
              <p className="type-small text-muted-foreground leading-relaxed">{ch.body}</p>
            </div>

            <ul className="space-y-2 pt-1">
              {ch.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 type-small font-medium">
                  <Check
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: ch.accent }}
                    strokeWidth={2.5}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div
              className="pt-3 border-t border-dashed font-code text-[11px] uppercase tracking-wider opacity-80"
              style={{ borderColor: "var(--border)" }}
            >
              {ch.meta}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function HeroSplitSection({ isDark }: HeroSplitSectionProps) {
  const isDesktop = useIsDesktop(768);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!isDesktop) return;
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
  }, [isDesktop]);

  const headline = "Happy 18th, Monika.";

  return (
    <section id="cover" className="relative z-10">
      {isDesktop ? (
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
          front={<MonikaDesktopCoverFront isDark={isDark} />}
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
              <h1
                ref={titleRef}
                className="type-h1 text-foreground flex flex-wrap justify-center gap-x-[0.26em]"
              >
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
      ) : (
        <MobileEditorialHero isDark={isDark} />
      )}
    </section>
  );
}
