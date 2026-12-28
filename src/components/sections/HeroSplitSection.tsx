import { useEffect, useRef } from "react";
import gsap from "gsap";
import { animate, stagger } from "animejs";
import { LiquidGlass } from "@/components/liquid-glass";

interface HeroSplitSectionProps {
  isDark: boolean;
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
          delay: stagger(28, { start: 140 }),
          duration: 600,
          ease: "outExpo",
        })
      : null;

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 22, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.72, ease: "power3.out", delay: 0.08 }
      );
    }

    return () => {
      anim?.pause();
    };
  }, []);

  const headline = "Happy 18th, Monika.";
  const plateBg = isDark ? "rgba(42, 18, 39, 0.88)" : "rgba(255, 244, 249, 0.9)";

  return (
    <section id="cover" className="relative z-10 riso-container pt-24 sm:pt-28 pb-6 sm:pb-10">
      {/* Original Risograph Badge + Animated Bricolage Headline */}
      <div className="flex flex-col items-center text-center gap-2.5 mb-7 sm:mb-9">
        <LiquidGlass
          variant="regular"
          tone={isDark ? "dark" : "light"}
          radius="capsule"
          bezel={12}
          tint="#d61f7a"
          className="lg-badge-pill"
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: isDark ? "#24081d" : "#ffd6ea" }}
          />
          <span className="type-label text-[11px]">DEC 31 · COLLECTOR&apos;S ISSUE NO. 18</span>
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

      {/* Original Risograph Press Zine Cover Card (Pink-Forward Edition) */}
      <article
        ref={cardRef}
        className="relative overflow-hidden max-w-4xl mx-auto rounded-[6px] border-2"
        style={{
          borderColor: "var(--primary)",
          boxShadow: "var(--shadow-lg), 0 28px 60px -28px rgba(214, 31, 122, 0.28)",
          background: isDark
            ? "linear-gradient(135deg, #2d122a 0%, #1d0c1b 52%, #3a1435 100%)"
            : "linear-gradient(135deg, #fff5fa 0%, #fde4f0 48%, #ffcce6 100%)",
          color: "var(--foreground)",
        }}
      >
        {/* Halftone dot screen texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-80"
          style={{ backgroundImage: "var(--grain)", backgroundSize: "6px 6px" }}
        />

        {/* Misregistered Fluorescent Pink press drum shape */}
        <div
          className="absolute -left-10 -bottom-16 w-[52%] h-[68%] rounded-[4px] pointer-events-none"
          style={{
            background: isDark ? "rgba(255, 111, 181, 0.22)" : "rgba(255, 152, 205, 0.65)",
            transform: "rotate(-4deg)",
          }}
        />
        <div
          className="absolute -left-9 -bottom-14 w-[52%] h-[68%] rounded-[4px] pointer-events-none border-2"
          style={{ borderColor: "var(--primary)", transform: "rotate(-4deg)", opacity: 0.6 }}
        />

        {/* Giant Background Numeral "18" */}
        <div
          aria-hidden="true"
          className="absolute -left-2 top-[10%] font-heading font-extrabold leading-none pointer-events-none select-none"
          style={{
            fontSize: "clamp(130px, 22vw, 260px)",
            letterSpacing: "-0.06em",
            color: isDark ? "rgba(255, 183, 217, 0.08)" : "rgba(214, 31, 122, 0.09)",
          }}
        >
          18
        </div>

        <div className="relative z-10 p-5 sm:p-8 space-y-6">
          {/* Top colophon strip */}
          <div
            className="flex items-center justify-between border-b-2 pb-2.5 gap-2"
            style={{ borderColor: "var(--primary)" }}
          >
            <span className="font-code text-[10px] sm:text-xs tracking-[0.12em] uppercase font-medium">
              RISOGRAPH ZINE · ISSUE NO. 18
            </span>
            <span className="hidden sm:inline font-code text-[11px] tracking-[0.1em] uppercase opacity-80">
              31 DECEMBER · NEW YEAR&apos;S EVE EDITION
            </span>
            <span
              className="font-code text-[10px] sm:text-xs px-2.5 py-0.5 uppercase font-medium"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              PINK EDITION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Portrait (Top on mobile, Right on desktop) */}
            <div className="order-1 md:order-2 md:col-span-5">
              <div className="relative max-w-[330px] mx-auto pr-1.5 pb-1.5">
                <div
                  className="absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-[4px]"
                  style={{ background: "var(--accent)", opacity: 0.9 }}
                />
                <div
                  className="relative rounded-[4px] overflow-hidden border-2 aspect-[4/3] md:aspect-[4/5]"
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
                      background: plateBg,
                      borderColor: "var(--primary)",
                      color: "var(--foreground)",
                    }}
                  >
                    <span>COVER STAR</span>
                    <span>31 / 12</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Typography Column */}
            <div className="order-2 md:order-1 md:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 border"
                  style={{ background: plateBg, borderColor: "var(--primary)" }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <span className="font-code text-[11px] uppercase tracking-widest">
                    Turning Eighteen
                  </span>
                </div>

                <div className="relative pt-1">
                  <div
                    aria-hidden="true"
                    className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] absolute inset-0 translate-x-[3px] translate-y-[3px]"
                    style={{
                      fontSize: "clamp(48px, 8vw, 90px)",
                      color: "var(--accent)",
                      opacity: isDark ? 0.65 : 0.85,
                    }}
                  >
                    MONIKA
                  </div>
                  <div
                    className="font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.045em] relative"
                    style={{
                      fontSize: "clamp(48px, 8vw, 90px)",
                      color: "var(--foreground)",
                    }}
                  >
                    MONIKA
                  </div>
                </div>

                <p className="font-body text-lg sm:text-xl font-semibold pt-1">
                  Well, look who&apos;s finally 18
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 max-w-sm pt-1">
                {[
                  { k: "DATE", v: "31.12" },
                  { k: "CHAPTER", v: "NO. 18" },
                  { k: "EDITION", v: "PINK ♡" },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="px-3 py-2 border-2"
                    style={{ background: plateBg, borderColor: "var(--primary)" }}
                  >
                    <div className="font-code text-[9px] uppercase tracking-widest opacity-70">
                      {item.k}
                    </div>
                    <div className="font-heading font-extrabold text-sm sm:text-base leading-tight mt-0.5">
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
