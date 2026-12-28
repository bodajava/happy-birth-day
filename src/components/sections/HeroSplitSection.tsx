import { useEffect, useRef } from "react";
import gsap from "gsap";
import { animate, stagger } from "animejs";
import { Heart, Sparkles } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";

interface HeroSplitSectionProps {
  isDark: boolean;
}

function DelicateBowMark({ className = "w-8 h-6" }: { className?: string }) {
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
      <path
        d="M38 30 C32 40, 26 48, 20 52"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M42 30 C48 40, 54 48, 60 52"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="27" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function HeroSplitSection({ isDark }: HeroSplitSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    const anim = el
      ? animate(el.querySelectorAll(".hero-char"), {
          opacity: [0, 1],
          translateY: [16, 0],
          delay: stagger(28, { start: 120 }),
          duration: 580,
          ease: "outExpo",
        })
      : null;

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out", delay: 0.1 }
      );
    }

    return () => {
      anim?.pause();
    };
  }, []);

  const headline = "Happy 18th, Monika.";
  const pillBg = isDark ? "rgba(46, 21, 43, 0.88)" : "rgba(255, 255, 255, 0.88)";
  const pillBorder = isDark ? "rgba(255, 179, 217, 0.32)" : "rgba(255, 150, 200, 0.45)";

  return (
    <section id="cover" className="relative z-10 riso-container pt-24 sm:pt-28 pb-8 sm:pb-12">
      {/* Intro Pill + Animated Headline */}
      <div className="flex flex-col items-center text-center gap-3 mb-7 sm:mb-9">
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

      {/* Main Dreamy Pink Liquid Glass Cover Card */}
      <article
        ref={cardRef}
        className="riso-glass-panel p-5 sm:p-8 lg:p-10 relative overflow-hidden max-w-4xl mx-auto"
      >
        {/* Subtle giant watermark 18 */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -left-3 -bottom-8 font-heading italic font-bold leading-none"
          style={{
            fontSize: "clamp(130px, 22vw, 240px)",
            color: isDark ? "rgba(255, 153, 203, 0.08)" : "rgba(232, 76, 150, 0.09)",
          }}
        >
          18
        </div>

        {/* Top delicate bow strip */}
        <div
          className="flex items-center justify-between pb-3.5 mb-6 border-b"
          style={{ borderColor: pillBorder }}
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
            style={{ color: "var(--primary)" }}
          >
            <DelicateBowMark className="w-7 h-5" />
            SWEET EIGHTEEN
          </span>
          <span className="text-xs font-medium tracking-[0.1em] uppercase opacity-75">
            31 DECEMBER ♡
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Portrait (Top on mobile, Right on desktop) */}
          <div className="order-1 md:order-2 md:col-span-5">
            <div className="relative max-w-[340px] mx-auto">
              <div
                className="absolute -inset-2 rounded-[28px] blur-2xl opacity-45 pointer-events-none"
                style={{ background: "linear-gradient(135deg, #ff9ed0, #e5a8ff)" }}
              />
              <div
                className="relative rounded-[24px] overflow-hidden border-[3px] aspect-[4/3] md:aspect-[4/5]"
                style={{
                  borderColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <img
                  src="/images/monika-1.jpg"
                  alt="Monika"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute bottom-3 left-3 right-3 px-3.5 py-1.5 rounded-full border text-[10.5px] font-semibold uppercase tracking-wider flex items-center justify-between"
                  style={{
                    background: pillBg,
                    borderColor: pillBorder,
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
          </div>

          {/* Left Typography Column */}
          <div className="order-2 md:order-1 md:col-span-7 space-y-5 text-center md:text-left">
            <div className="space-y-3">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{ background: pillBg, borderColor: pillBorder, color: "var(--primary)" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Turning Eighteen · 31 December
              </div>

              <div
                className="font-heading italic font-bold leading-[0.95] tracking-[-0.02em]"
                style={{
                  fontSize: "clamp(54px, 8vw, 88px)",
                  color: "var(--primary)",
                  textShadow: isDark
                    ? "0 8px 28px rgba(255, 119, 183, 0.32)"
                    : "0 10px 24px rgba(232, 76, 150, 0.2)",
                }}
              >
                Monika
              </div>

              <p className="type-h3 font-medium text-foreground/90 pt-1">
                Well, look who&apos;s finally 18
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-sm mx-auto md:mx-0 pt-1">
              {[
                { k: "BIRTHDAY", v: "31.12" },
                { k: "AGE", v: "Sweet 18" },
                { k: "VIPS", v: "Inside ♡" },
              ].map((item) => (
                <div
                  key={item.k}
                  className="px-3 py-2.5 rounded-2xl border text-center"
                  style={{ background: pillBg, borderColor: pillBorder }}
                >
                  <div className="text-[9.5px] font-semibold uppercase tracking-widest opacity-65">
                    {item.k}
                  </div>
                  <div
                    className="font-heading font-bold text-sm sm:text-base leading-tight mt-0.5"
                    style={{ color: "var(--primary)" }}
                  >
                    {item.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
