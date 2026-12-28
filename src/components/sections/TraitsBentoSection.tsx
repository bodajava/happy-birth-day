import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, Heart, Sparkles, Star, Trophy } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { MONIKA_TRAITS, type TraitCard } from "@/data/monika";

gsap.registerPlugin(ScrollTrigger);

interface TraitsBentoSectionProps {
  isDark: boolean;
}

interface CountdownState {
  isBirthdayToday: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
}

function getBirthdayCountdown(): CountdownState {
  const now = new Date();
  const isDec31 = now.getMonth() === 11 && now.getDate() === 31;
  if (isDec31) {
    return {
      isBirthdayToday: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetYear: now.getFullYear(),
    };
  }
  const targetYear = now.getFullYear();
  const target = new Date(targetYear, 11, 31, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { isBirthdayToday: false, days, hours, minutes, seconds, targetYear };
}

const ICONS: Record<TraitCard["accent"], typeof Sparkles> = {
  pink: Sparkles,
  primary: Heart,
  violet: Star,
  teal: Trophy,
};

const ACCENT_FILLS: Record<TraitCard["accent"], string> = {
  pink: "var(--accent)",
  primary: "var(--primary)",
  violet: "var(--chart-3)",
  teal: "var(--chart-4)",
};

export function TraitsBentoSection({ isDark }: TraitsBentoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [countdown, setCountdown] = useState<CountdownState>(getBirthdayCountdown);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getBirthdayCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".trait-bento-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".trait-bento-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translate(-3px, -3px)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };

  const marqueeItems = [
    "HAPPY 18TH MONIKA",
    "31 DECEMBER EDITION",
    "NEW YEAR'S EVE ICON",
    "JUDE BELLINGHAM #5 CLUB",
    "TWO-INK RISO × LIQUID GLASS",
    "CHAPTER EIGHTEEN",
  ];

  return (
    <section id="story" ref={sectionRef} className="relative z-10">
      {/* Two-Ink Editorial Ticker Strip */}
      <div
        className="border-y-2 overflow-hidden py-3 select-none"
        style={{
          borderColor: "var(--primary)",
          background: "var(--glass-surface)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div className="riso-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 font-code text-xs sm:text-sm font-medium uppercase tracking-[0.14em]"
            >
              <span>{text}</span>
              <span
                className="w-2.5 h-2.5 inline-block rotate-45"
                style={{ background: idx % 2 === 0 ? "var(--accent)" : "var(--primary)" }}
              />
            </span>
          ))}
        </div>
      </div>

      <div className="riso-section riso-container">
        {/* Folio Section Break */}
        <div className="folio-rule">
          <span className="badge badge-solid">FOLIO 02</span>
          <span className="type-label text-muted-foreground">THE MONIKA EDITION</span>
          <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
            TWO INKS · RISO BLUE &amp; FLUO PINK
          </span>
        </div>

        {/* 12-column Zine Spread Header (DESIGN.md: 8 cols headline, 3 cols mono colophon) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-8">
            <h2 className="type-h1 mb-4">
              Eighteen looks effortless on{" "}
              <span
                className="inline-block px-2"
                style={{
                  background: "var(--secondary)",
                  color: "var(--secondary-foreground)",
                }}
              >
                Monika.
              </span>
            </h2>
            <p className="type-body text-muted-foreground max-w-[60ch]">
              Some birthdays are just dates on a calendar. December 31st is a global finale — and
              turning 18 on the very last day of the year is pure main-character choreography.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <LiquidGlass
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius={14}
              tint={isDark ? "#4a54d6" : "#1d3aa8"}
              className="lg-colophon-box inline-block w-full lg:w-auto"
            >
              <div className="type-label opacity-75 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> COLOPHON · ISSUE 18
              </div>
              <div className="type-mono text-xs space-y-0.5">
                <div>SUBJECT: MONIKA (AGE 18)</div>
                <div>BIRTHDAY: 31 / 12</div>
                <div>STAR PLAYER: JUDE #5</div>
              </div>
            </LiquidGlass>
          </div>
        </div>

        {/* Live 31/12 Countdown Liquid Glass Banner */}
        <div className="mb-10">
          <div className="riso-glass-panel p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-[4px] border-2 flex items-center justify-center shrink-0"
                style={{
                  borderColor: "var(--primary)",
                  background: "var(--secondary)",
                  color: "var(--secondary-foreground)",
                }}
              >
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="type-label text-muted-foreground">
                  {countdown.isBirthdayToday
                    ? "THE CLOCK STRUCK 31.12"
                    : `COUNTDOWN TO DECEMBER 31, ${countdown.targetYear}`}
                </div>
                <div className="type-h3">
                  {countdown.isBirthdayToday
                    ? "Happy 18th Birthday, Monika! Today is officially yours!"
                    : "Until Monika officially turns 18"}
                </div>
              </div>
            </div>

            {countdown.isBirthdayToday ? (
              <LiquidGlass
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                tint="#ff48a0"
                className="lg-badge-pill"
              >
                <span className="font-code text-sm font-medium uppercase tracking-widest">
                  31.12 · OFFICIALLY 18 TODAY!
                </span>
              </LiquidGlass>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full md:w-auto">
                {[
                  { label: "DAYS", val: countdown.days },
                  { label: "HRS", val: countdown.hours },
                  { label: "MIN", val: countdown.minutes },
                  { label: "SEC", val: countdown.seconds },
                ].map((unit) => (
                  <LiquidGlass
                    key={unit.label}
                    variant="regular"
                    tone={isDark ? "dark" : "light"}
                    radius={10}
                    className="lg-stat-box text-center"
                  >
                    <div className="font-heading font-extrabold text-xl sm:text-2xl leading-none tabular-nums">
                      {String(unit.val).padStart(2, "0")}
                    </div>
                    <div className="font-code text-[10px] tracking-widest opacity-70 mt-1">
                      {unit.label}
                    </div>
                  </LiquidGlass>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 4 Interactive Liquid Glass × Risograph Bento Cards */}
        <div className="trait-bento-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {MONIKA_TRAITS.map((item) => {
            const Icon = ICONS[item.accent];
            return (
              <div
                key={item.id}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="trait-bento-card riso-glass-panel riso-glass-interactive p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-default will-change-transform"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-code text-xs font-medium px-2 py-1"
                      style={{
                        background: "var(--primary)",
                        color: "var(--primary-foreground)",
                      }}
                    >
                      {item.number}
                    </span>
                    <span className="type-label text-muted-foreground">{item.tag}</span>
                  </div>

                  <div
                    className="w-10 h-10 rounded-[2px] border-2 flex items-center justify-center shrink-0"
                    style={{
                      borderColor: "var(--primary)",
                      background: ACCENT_FILLS[item.accent],
                      color: item.accent === "pink" ? "var(--accent-foreground)" : "#fbf7ea",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="type-h2 mb-2.5">{item.title}</h3>
                  <p className="type-body text-muted-foreground">{item.description}</p>
                </div>

                <div
                  className="pt-4 border-t border-dashed flex items-center justify-between"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="badge badge-soft" data-tone={item.accent === "pink" ? "pink" : undefined}>
                    {item.stamp}
                  </span>
                  <span className="type-mono text-xs opacity-65">ISSUE 18 / 31.12</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
