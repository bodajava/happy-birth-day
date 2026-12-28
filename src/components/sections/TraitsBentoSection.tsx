import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";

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
  return {
    isBirthdayToday: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    targetYear,
  };
}

export function TraitsBentoSection({ isDark }: TraitsBentoSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getBirthdayCountdown);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getBirthdayCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const marqueeItems = [
    "HAPPY 18TH MONIKA",
    "31 DECEMBER EDITION",
    "WELL, LOOK WHO'S FINALLY 18",
    "BUON COMPLEANNO MONIKA",
    "PINK RISO × LIQUID GLASS",
  ];

  return (
    <section className="relative z-10">
      {/* Original Two-Ink Risograph Ticker Strip */}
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

      {/* Compact Live 31/12 Countdown */}
      <div className="riso-section riso-container !pb-2">
        <div className="riso-glass-panel p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 max-w-4xl mx-auto">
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
                  ? "Happy 18th Birthday, Monika!"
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
              tint="#d61f7a"
              className="lg-badge-pill"
            >
              <span className="font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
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
                  bezel={12}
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
    </section>
  );
}
