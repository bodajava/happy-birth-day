import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import { Check, Heart, Sparkles } from "lucide-react";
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
      "Making every room feel brighter & warmer",
    ],
    meta: "31 DECEMBER · NEW YEAR'S EVE PRINCESS ♡",
    accent: "#e84c96",
    glyph: "31.12",
  },
  {
    kicker: "Chapter 02 · Sweet 18",
    title: "Welcome to Eighteen",
    body: "Officially stepping into your prettiest, boldest chapter yet — bigger dreams, unforgettable nights, and friends loving you at full volume.",
    points: [
      "Fresh adventures & dreamy freedom ahead",
      "Eighteen years of beauty, kindness & grace",
      "A wall full of birthday love waiting below",
    ],
    meta: "SWEET EIGHTEEN · MONIKA'S NEW ERA ✦",
    accent: "#ff6fb5",
    glyph: "18",
  },
  {
    kicker: "Chapter 03 · VIP Guest",
    title: "Jude Bellingham #5 Approved",
    body: "No 18th birthday celebration for Monika is complete without her favorite #5 bringing 90+5' winner energy straight to the party.",
    points: [
      "Official Belligol arms-out tribute",
      "Two exclusive collector portraits inside",
      "Tap to launch the celebration confetti",
    ],
    meta: "KIT NO. 05 · HEY JUDE VIP CAMEO ♡",
    accent: "#c46de6",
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

function DelicateBowMark({ className = "w-9 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M38 26 C26 10, 6 10, 8 24 C10 36, 28 34, 38 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M42 26 C54 10, 74 10, 72 24 C70 36, 52 34, 42 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M38 30 C32 40, 26 48, 20 52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 30 C48 40, 54 48, 60 52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="40" cy="27" r="4.5" fill="currentColor" />
    </svg>
  );
}

/** Desktop 12-column dreamy blush-pink cover artwork for ScrollSplitCard */
function MonikaDesktopCoverFront({ isDark }: { isDark: boolean }) {
  const pillBg = isDark ? "rgba(46, 21, 43, 0.88)" : "rgba(255, 255, 255, 0.86)";
  const pillBorder = isDark ? "rgba(255, 179, 217, 0.35)" : "rgba(255, 150, 200, 0.55)";

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: isDark
          ? "radial-gradient(85% 95% at 15% 15%, rgba(255, 119, 183, 0.32), transparent 60%), radial-gradient(75% 80% at 88% 85%, rgba(216, 150, 255, 0.24), transparent 62%), linear-gradient(135deg, #2b1328 0%, #1d0c1b 100%)"
          : "radial-gradient(80% 90% at 12% 14%, rgba(255, 173, 214, 0.65), transparent 60%), radial-gradient(75% 85% at 90% 88%, rgba(255, 214, 236, 0.85), transparent 62%), linear-gradient(135deg, #fff9fc 0%, #ffe6f2 52%, #fff2f8 100%)",
        color: "var(--foreground)",
      }}
    >
      {/* Giant soft watermark "18" */}
      <div
        aria-hidden="true"
        className="absolute -left-2 top-[8%] font-heading italic font-bold leading-none pointer-events-none"
        style={{
          fontSize: "clamp(160px, 23vw, 290px)",
          color: isDark ? "rgba(255, 153, 203, 0.1)" : "rgba(232, 76, 150, 0.11)",
        }}
      >
        18
      </div>

      {/* Decorative pastel blush glow orb */}
      <div
        aria-hidden="true"
        className="absolute right-[28%] -bottom-16 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(255, 119, 183, 0.25), transparent 70%)"
            : "radial-gradient(circle, rgba(255, 130, 190, 0.38), transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full h-full grid grid-cols-12 items-stretch p-7 gap-6">
        {/* Top delicate ribbon header */}
        <div
          className="col-span-12 flex items-center justify-between pb-3 border-b self-start"
          style={{ borderColor: pillBorder }}
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
            style={{ color: "var(--primary)" }}
          >
            <DelicateBowMark className="w-7 h-5" />
            SWEET EIGHTEEN EDITION
          </span>
          <span className="text-xs font-medium tracking-[0.1em] uppercase opacity-75">
            31 DECEMBER · NEW YEAR&apos;S EVE ♡
          </span>
          <span
            className="text-[11px] font-semibold px-3.5 py-1 rounded-full uppercase tracking-wider"
            style={{
              background: "linear-gradient(135deg, #f05ca3, #d6337c)",
              color: "#ffffff",
            }}
          >
            #05 VIP APPROVED
          </span>
        </div>

        {/* Left Romantic Editorial Column */}
        <div className="col-span-7 flex flex-col justify-between py-2 min-w-0">
          <div className="space-y-3">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ background: pillBg, borderColor: pillBorder, color: "var(--primary)" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Turning Eighteen
            </div>

            <div className="pt-1">
              <div
                className="font-heading italic font-bold leading-[0.94] tracking-[-0.02em]"
                style={{
                  fontSize: "clamp(56px, 7.2vw, 94px)",
                  color: "var(--primary)",
                  textShadow: isDark
                    ? "0 8px 30px rgba(255, 119, 183, 0.35)"
                    : "0 10px 26px rgba(232, 76, 150, 0.22)",
                }}
              >
                Monika
              </div>
            </div>

            <p className="font-body text-base max-w-[36ch] leading-relaxed opacity-85">
              Wrapped in blush silk &amp; liquid glass — celebrating eighteen radiant, unforgettable
              years on the very last night of the year. ♡
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {[
              { k: "BIRTHDAY", v: "31.12" },
              { k: "NEW ERA", v: "Sweet 18" },
              { k: "VIP GUEST", v: "Jude #5" },
            ].map((item) => (
              <div
                key={item.k}
                className="px-4 py-2.5 rounded-2xl border"
                style={{ background: pillBg, borderColor: pillBorder }}
              >
                <div className="text-[9.5px] font-semibold uppercase tracking-widest opacity-65">
                  {item.k}
                </div>
                <div
                  className="font-heading font-bold text-base leading-tight mt-0.5"
                  style={{ color: "var(--primary)" }}
                >
                  {item.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Portrait Frame (Soft Rounded Couture Card) */}
        <div className="col-span-5 flex items-center justify-center relative py-1">
          <div className="relative w-full h-full max-h-[340px]">
            <div
              className="relative w-full h-full rounded-[24px] overflow-hidden border-[3px]"
              style={{
                borderColor: "rgba(255, 255, 255, 0.92)",
                boxShadow: "0 20px 45px -16px rgba(217, 56, 132, 0.38)",
              }}
            >
              <img
                src="/images/monika-1.jpg"
                alt="Monika turning 18 cover portrait"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute bottom-3 left-3 right-3 px-4 py-2 rounded-full border text-[11px] font-semibold uppercase tracking-wider flex items-center justify-between"
                style={{
                  background: pillBg,
                  borderColor: pillBorder,
                  color: "var(--primary)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3 h-3" fill="currentColor" /> BIRTHDAY QUEEN
                </span>
                <span>31.12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Dedicated Mobile (<768px) Dreamy Pink Hero — 100% full text, zero clipping */
function MobileEditorialHero({ isDark }: { isDark: boolean }) {
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".mobile-chapter-card", {
        y: 24,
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
    <div ref={mobileRef} className="riso-container pt-24 pb-12 space-y-9">
      <div className="flex flex-col items-center text-center gap-3">
        <LiquidGlass
          variant="regular"
          tone={isDark ? "dark" : "light"}
          radius="capsule"
          bezel={12}
          tint="#e13c88"
          className="lg-badge-pill"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="type-label text-[11px]">DEC 31 · SWEET EIGHTEEN ♡</span>
        </LiquidGlass>

        <h1 className="type-h1 text-foreground">
          Happy 18th, <span className="italic" style={{ color: "var(--primary)" }}>Monika.</span>
        </h1>
      </div>

      {/* Full-Height Plush Pink Mobile Cover Card */}
      <article className="riso-glass-panel p-4 sm:p-6 space-y-4 overflow-hidden">
        <div
          className="flex items-center justify-between gap-2 pb-3 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: "var(--primary)" }}
          >
            <DelicateBowMark className="w-6 h-4" /> SWEET EIGHTEEN
          </span>
          <span className="badge badge-solid !min-h-[24px] !py-1 !px-3 !text-[10px]">
            #05 VIP ♡
          </span>
        </div>

        {/* Cover Portrait */}
        <div className="relative">
          <div
            className="relative rounded-[20px] overflow-hidden border-[3px] aspect-[4/3]"
            style={{
              borderColor: "rgba(255, 255, 255, 0.9)",
              boxShadow: "0 16px 36px -14px rgba(217, 56, 132, 0.34)",
            }}
          >
            <img
              src="/images/monika-1.jpg"
              alt="Monika turning 18 cover portrait"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute bottom-2.5 left-2.5 right-2.5 px-3.5 py-1.5 rounded-full text-[10.5px] font-semibold uppercase tracking-wider flex items-center justify-between"
              style={{
                background: isDark ? "rgba(40,19,37,0.88)" : "rgba(255,255,255,0.92)",
                color: "var(--primary)",
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-3 h-3" fill="currentColor" /> BIRTHDAY QUEEN
              </span>
              <span>31 / 12</span>
            </div>
          </div>
        </div>

        {/* Cover Typography */}
        <div className="space-y-3 pt-1 text-center">
          <span className="badge badge-soft" data-tone="pink">
            <Sparkles className="w-3 h-3" /> Turning Eighteen · 31 December
          </span>

          <div
            className="font-heading italic font-bold leading-[0.95]"
            style={{
              fontSize: "clamp(48px, 14vw, 66px)",
              color: "var(--primary)",
            }}
          >
            Monika
          </div>

          <p className="type-small text-muted-foreground leading-relaxed max-w-[36ch] mx-auto">
            Wrapped in blush silk &amp; liquid glass — celebrating eighteen radiant years on the
            very last night of the year. ♡
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { k: "BIRTHDAY", v: "31.12" },
              { k: "ERA", v: "Sweet 18" },
              { k: "VIP", v: "Jude #5" },
            ].map((item) => (
              <div
                key={item.k}
                className="px-2.5 py-2.5 rounded-2xl border text-center"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="text-[9px] font-semibold uppercase tracking-wider opacity-65">
                  {item.k}
                </div>
                <div
                  className="font-heading font-bold text-sm leading-tight mt-0.5"
                  style={{ color: "var(--primary)" }}
                >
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
          THREE CHAPTERS · ONE MAGICAL NIGHT
        </span>
        <h2 className="type-h1 text-foreground">
          Eighteen starts at <span className="italic" style={{ color: "var(--primary)" }}>midnight.</span>
        </h2>
      </div>

      {/* Three Full-Height, 100% Unclipped Plush Pink Chapter Cards */}
      <div className="mobile-chapters-stack space-y-5">
        {HERO_CHAPTERS.map((ch, idx) => (
          <article
            key={ch.kicker}
            className="mobile-chapter-card riso-glass-panel p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center justify-center h-7 px-3 rounded-full text-xs font-semibold"
                  style={{
                    background: "linear-gradient(135deg, #f05ca3, #d6337c)",
                    color: "#ffffff",
                  }}
                >
                  0{idx + 1}
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ background: ch.accent }}
                  />
                  {ch.kicker}
                </span>
              </div>

              {ch.glyph && (
                <span
                  className="font-heading italic font-bold text-2xl leading-none"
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
              className="pt-3 border-t text-[11px] font-semibold uppercase tracking-wider"
              style={{ borderColor: "var(--border)", color: "var(--primary)" }}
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
      delay: stagger(30, { start: 180 }),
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
          cue="Scroll to open your 3 chapters"
          front={<MonikaDesktopCoverFront isDark={isDark} />}
          services={HERO_CHAPTERS}
          intro={
            <div className="flex flex-col items-center gap-2.5">
              <LiquidGlass
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={12}
                tint="#e13c88"
                className="lg-badge-pill"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="type-label">DEC 31 · SWEET EIGHTEEN EDITION ♡</span>
              </LiquidGlass>
              <h1
                ref={titleRef}
                className="type-h1 text-foreground flex flex-wrap justify-center gap-x-[0.26em]"
              >
                {headline.split(" ").map((word, wIdx) => (
                  <span
                    key={wIdx}
                    className={`inline-block whitespace-nowrap ${
                      word.includes("Monika") ? "italic" : ""
                    }`}
                    style={word.includes("Monika") ? { color: "var(--primary)" } : undefined}
                  >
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
                THREE CHAPTERS · ONE MAGICAL NIGHT
              </span>
              <h2 className="type-h1 text-foreground">
                Eighteen starts at{" "}
                <span className="italic" style={{ color: "var(--primary)" }}>
                  midnight.
                </span>
              </h2>
            </div>
          }
        />
      ) : (
        <MobileEditorialHero isDark={isDark} />
      )}
    </section>
  );
}
