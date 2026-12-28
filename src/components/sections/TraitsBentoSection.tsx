import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Heart, Sparkles, Star, Trophy } from "lucide-react";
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
    return { isBirthdayToday: true, days: 0, hours: 0, minutes: 0, seconds: 0, targetYear: now.getFullYear() };
  }
  const targetYear = now.getFullYear();
  const target = new Date(targetYear, 11, 31, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    isBirthdayToday: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    targetYear,
  };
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
    const id = window.setInterval(() => setCountdown(getBirthdayCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".trait-bento-card", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".trait-bento-grid", start: "top 86%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const marqueeItems = [
    "HAPPY 18TH MONIKA ♡",
    "31 DECEMBER PRINCESS",
    "SWEET EIGHTEEN ERA",
    "JUDE BELLINGHAM #5 FAN",
    "BUON COMPLEANNO BELLISSIMA",
  ];

  return (
    <section id="story" ref={sectionRef} className="relative z-10">
      {/* Silky Pink Ribbon Ticker */}
      <div
        className="border-y overflow-hidden py-2.5 select-none"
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
              className="inline-flex items-center gap-5 px-5 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: idx % 2 === 0 ? "var(--primary)" : "var(--foreground)" }}
            >
              <span>{text}</span>
              <Heart className="w-3 h-3" fill="var(--accent)" style={{ color: "var(--accent)" }} />
            </span>
          ))}
        </div>
      </div>

      <div className="riso-section riso-container space-y-5">
        {/* Compact Countdown Banner */}
        <div className="riso-glass-panel p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-white"
              style={{ background: "linear-gradient(135deg, #ff7ab8, #d6337c)" }}
            >
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="type-label text-muted-foreground text-[10px]">
                {countdown.isBirthdayToday
                  ? "THE CLOCK STRUCK 31.12 ♡"
                  : `COUNTDOWN TO DECEMBER 31, ${countdown.targetYear}`}
              </div>
              <div className="type-h3 text-lg">
                {countdown.isBirthdayToday
                  ? "Happy 18th Birthday, Monika! ♡"
                  : "Until Monika turns 18"}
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
              <span className="text-xs font-semibold uppercase tracking-widest">
                31.12 · SWEET 18 TODAY ♡
              </span>
            </LiquidGlass>
          ) : (
            <div className="grid grid-cols-4 gap-2 w-full md:w-auto">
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
                  radius={16}
                  bezel={12}
                  className="lg-stat-box text-center"
                >
                  <div
                    className="font-heading font-bold text-lg sm:text-xl leading-none tabular-nums"
                    style={{ color: "var(--primary)" }}
                  >
                    {String(unit.val).padStart(2, "0")}
                  </div>
                  <div className="text-[9.5px] font-semibold tracking-widest opacity-65 mt-0.5">
                    {unit.label}
                  </div>
                </LiquidGlass>
              ))}
            </div>
          )}
        </div>

        {/* Compact 4-up Highlight Row */}
        <div className="trait-bento-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MONIKA_TRAITS.map((item) => {
            const Icon = ICONS[item.accent];
            return (
              <div
                key={item.id}
                className="trait-bento-card riso-glass-panel riso-glass-interactive p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-soft !min-h-[24px] !py-1 !px-2.5 !text-[10px]" data-tone="pink">
                    {item.stamp}
                  </span>
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ background: ICON_GRADIENTS[item.accent] }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h3 className="type-h3 text-[17px] leading-snug mb-1.5">{item.title}</h3>
                  <p className="type-small text-[13.5px] text-muted-foreground leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
