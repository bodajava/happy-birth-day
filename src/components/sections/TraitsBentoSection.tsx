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

const ICON_GRADIENTS: Record<TraitCard["accent"], string> = {
  pink: "linear-gradient(135deg, #ff8ac4, #e84c96)",
  primary: "linear-gradient(135deg, #f05ca3, #c92772)",
  violet: "linear-gradient(135deg, #e09eff, #b75be0)",
  teal: "linear-gradient(135deg, #ffb6c9, #e8589a)",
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
    card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };

  const marqueeItems = [
    "HAPPY 18TH MONIKA ♡",
    "31 DECEMBER PRINCESS",
    "SWEET EIGHTEEN ERA",
    "JUDE BELLINGHAM #5 FAN",
    "BUON COMPLEANNO BELLISSIMA",
    "NEW YEAR'S EVE SPARKLE",
  ];

  return (
    <section id="story" ref={sectionRef} className="relative z-10">
      {/* Silky Pink Ribbon Ticker */}
      <div
        className="border-y overflow-hidden py-3.5 select-none"
        style={{
          borderColor: "var(--border)",
          background: "var(--glass-surface)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="riso-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]"
              style={{ color: idx % 2 === 0 ? "var(--primary)" : "var(--foreground)" }}
            >
              <span>{text}</span>
              <Heart className="w-3 h-3" fill="var(--accent)" style={{ color: "var(--accent)" }} />
            </span>
          ))}
        </div>
      </div>

      <div className="riso-section riso-container">
        <div className="folio-rule">
          <span className="badge badge-solid">CHAPTER 02</span>
          <span className="type-label text-muted-foreground">WHY WE ADORE MONIKA</span>
          <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
            SWEET EIGHTEEN ♡
          </span>
        </div>

        {/* Spread Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-8">
            <h2 className="type-h1 mb-4">
              Eighteen looks magical on{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                Monika.
              </span>
            </h2>
            <p className="type-body text-muted-foreground max-w-[60ch]">
              Some birthdays are just dates on a calendar. December 31st is a global celebration —
              and turning 18 on the very last night of the year is pure fairytale energy.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <LiquidGlass
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius={22}
              bezel={14}
              tint="#e13c88"
              className="lg-colophon-box inline-block w-full lg:w-auto"
            >
              <div className="type-label opacity-85 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> BIRTHDAY CARD · 18
              </div>
              <div className="text-xs font-medium space-y-0.5 opacity-95">
                <div>BIRTHDAY GIRL: MONIKA (18)</div>
                <div>SPECIAL DATE: 31 DECEMBER</div>
                <div>FAVORITE PLAYER: JUDE #5</div>
              </div>
            </LiquidGlass>
          </div>
        </div>

        {/* Live 31/12 Countdown Liquid Glass Banner */}
        <div className="mb-10">
          <div className="riso-glass-panel p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white"
                style={{
                  background: "linear-gradient(135deg, #ff7ab8, #d6337c)",
                  boxShadow: "0 10px 20px -8px rgba(214, 51, 124, 0.45)",
                }}
              >
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="type-label text-muted-foreground">
                  {countdown.isBirthdayToday
                    ? "THE CLOCK STRUCK 31.12 ♡"
                    : `COUNTDOWN TO DECEMBER 31, ${countdown.targetYear}`}
                </div>
                <div className="type-h3">
                  {countdown.isBirthdayToday
                    ? "Happy 18th Birthday, Monika! Today is all yours! ♡"
                    : "Until Monika officially turns 18"}
                </div>
              </div>
            </div>

            {countdown.isBirthdayToday ? (
              <LiquidGlass
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                tint="#e13c88"
                className="lg-badge-pill"
              >
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest">
                  31.12 · OFFICIALLY 18 TODAY ♡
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
                    radius={18}
                    bezel={12}
                    className="lg-stat-box text-center"
                  >
                    <div
                      className="font-heading font-bold text-xl sm:text-2xl leading-none tabular-nums"
                      style={{ color: "var(--primary)" }}
                    >
                      {String(unit.val).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] font-semibold tracking-widest opacity-65 mt-1">
                      {unit.label}
                    </div>
                  </LiquidGlass>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 4 Pillowy Pink Liquid Glass Bento Cards */}
        <div className="trait-bento-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {MONIKA_TRAITS.map((item) => {
            const Icon = ICONS[item.accent];
            return (
              <div
                key={item.id}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="trait-bento-card riso-glass-panel riso-glass-interactive p-6 sm:p-8 flex flex-col justify-between gap-5 cursor-default will-change-transform"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                      style={{ background: "linear-gradient(135deg, #f05ca3, #d6337c)" }}
                    >
                      {item.number}
                    </span>
                    <span className="type-label text-muted-foreground">{item.tag}</span>
                  </div>

                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-white"
                    style={{
                      background: ICON_GRADIENTS[item.accent],
                      boxShadow: "0 10px 22px -8px rgba(217, 56, 132, 0.42)",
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
                  className="pt-4 border-t flex items-center justify-between"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="badge badge-soft" data-tone="pink">
                    {item.stamp}
                  </span>
                  <span className="type-mono text-xs opacity-60">MONIKA · 18</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
