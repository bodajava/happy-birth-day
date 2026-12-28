import { useEffect, useState } from "react";
import { Clock, Heart } from "lucide-react";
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
    "HAPPY 18TH MONIKA ♡",
    "31 DECEMBER",
    "WELL, LOOK WHO'S FINALLY 18",
    "BUON COMPLEANNO MONIKA 🇮🇹",
    "SWEET EIGHTEEN ♡",
  ];

  return (
    <section className="relative z-10">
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

      {/* Compact Live 31.12 Countdown */}
      <div className="riso-section riso-container !pb-2">
        <div className="riso-glass-panel p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 max-w-4xl mx-auto">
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
      </div>
    </section>
  );
}
