import { useRef, useState } from "react";
import { animate } from "animejs";
import { Flame, RotateCcw, Shuffle, Sparkles } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { WISH_JAR_NOTES } from "@/data/monika";
import { launchRisoConfetti } from "@/lib/confetti";
import { playCandleBlow } from "@/lib/sound";

interface WishFinaleSectionProps {
  isDark: boolean;
}

export function WishFinaleSection({ isDark }: WishFinaleSectionProps) {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [wishIdx, setWishIdx] = useState(0);
  const flamesRef = useRef<HTMLDivElement>(null);
  const wishCardRef = useRef<HTMLDivElement>(null);

  const handleBlowCandles = () => {
    if (candlesBlown) return;
    playCandleBlow();
    if (flamesRef.current) {
      const flames = flamesRef.current.querySelectorAll(".candle-flame-el");
      animate(flames, {
        scale: [1, 1.4, 0],
        opacity: [1, 0.8, 0],
        translateY: [0, -18],
        duration: 520,
        ease: "inOutQuad",
      });
    }

    setCandlesBlown(true);
    launchRisoConfetti({ count: 145, originX: 0.5, originY: 0.48, spread: 1.3 });
    window.setTimeout(() => {
      launchRisoConfetti({ count: 75, originX: 0.25, originY: 0.52 });
      launchRisoConfetti({ count: 75, originX: 0.75, originY: 0.52 });
    }, 320);
  };

  const handleRelight = () => {
    setCandlesBlown(false);
    window.setTimeout(() => {
      if (flamesRef.current) {
        const flames = flamesRef.current.querySelectorAll(".candle-flame-el");
        animate(flames, {
          scale: [0, 1],
          opacity: [0, 1],
          translateY: [8, 0],
          duration: 420,
          ease: "outBack",
        });
      }
    }, 30);
  };

  const handlePullWish = () => {
    setWishIdx((prev) => (prev + 1) % WISH_JAR_NOTES.length);
    if (wishCardRef.current) {
      animate(wishCardRef.current, {
        scale: [0.95, 1],
        translateY: [10, 0],
        opacity: [0.45, 1],
        duration: 420,
        ease: "outBack",
      });
    }
    launchRisoConfetti({ count: 40, originX: 0.5, originY: 0.65 });
  };

  return (
    <section id="finale" className="riso-section riso-container relative z-10 pb-24 sm:pb-16">
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          FOLIO 05
        </span>
        <span className="type-label text-muted-foreground">MAKE AN 18TH WISH · 31 DECEMBER</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          FINALE SPREAD
        </span>
      </div>

      {/* Original Risograph 18 Candles & Wish Jar Card */}
      <div className="riso-glass-panel p-7 sm:p-10 text-center relative overflow-hidden">
        <div ref={flamesRef} className="mx-auto mb-5 flex items-end justify-center gap-6 sm:gap-9">
          {["1", "8"].map((digit, i) => (
            <div key={digit} className="flex flex-col items-center">
              <div className="h-14 flex items-end justify-center mb-1 relative">
                <svg
                  viewBox="0 0 40 56"
                  className={`candle-flame-el w-9 h-12 ${!candlesBlown ? "flame-flicker" : ""}`}
                  style={{
                    opacity: candlesBlown ? 0 : 1,
                    animationDelay: `${i * 0.25}s`,
                  }}
                  aria-hidden="true"
                >
                  <path
                    d="M20 4 C29 18, 34 30, 32 40 C30 49, 25 53, 20 53 C15 53, 10 49, 8 40 C6 30, 11 18, 20 4 Z"
                    fill="#ff48a0"
                  />
                  <path
                    d="M20 17 C25 26, 27 34, 26 42 C25 47, 22 50, 20 50 C18 50, 15 47, 14 42 C13 34, 15 26, 20 17 Z"
                    fill="#ffc233"
                  />
                  <circle cx="20" cy="42" r="4" fill="#fff5fa" />
                </svg>

                {candlesBlown && (
                  <span className="absolute bottom-2 font-code text-xs uppercase tracking-widest opacity-65">
                    ✦
                  </span>
                )}
              </div>

              <div className="w-[3px] h-3 mb-0.5" style={{ background: "var(--foreground)" }} />

              <div className="relative">
                <div
                  aria-hidden="true"
                  className="font-heading font-extrabold leading-none select-none absolute inset-0 translate-x-[4px] translate-y-[4px]"
                  style={{
                    fontSize: "clamp(64px, 12vw, 96px)",
                    color: "var(--accent)",
                    opacity: 0.85,
                  }}
                >
                  {digit}
                </div>
                <div
                  className="font-heading font-extrabold leading-none select-none relative"
                  style={{
                    fontSize: "clamp(64px, 12vw, 96px)",
                    color: "var(--primary)",
                  }}
                >
                  {digit}
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="type-h1 mb-3">
          {candlesBlown ? "Wish Locked In for 18! ✨" : "Close Your Eyes & Make a Wish."}
        </h2>

        <p className="type-body text-muted-foreground max-w-[54ch] mx-auto mb-6">
          {candlesBlown
            ? "Happy 18th Birthday, Monika! I hope at least one of those wishes comes true this year. ♡"
            : "Tap below, blow out your candles and make a wish. I hope at least one of those wishes comes true this year."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {!candlesBlown ? (
            <LiquidGlass
              as="button"
              data-sound="custom"
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={14}
              interactive
              tint="#d61f7a"
              onClick={handleBlowCandles}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2 font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
                <Flame className="w-4 h-4" />
                Blow Out the Candles
              </span>
            </LiquidGlass>
          ) : (
            <>
              <LiquidGlass
                as="button"
                variant="regular"
                tone={isDark ? "dark" : "light"}
                radius="capsule"
                bezel={14}
                interactive
                tint="#d61f7a"
                onClick={handlePullWish}
                className="lg-cta-pill cursor-pointer border-0"
              >
                <span className="inline-flex items-center gap-2 font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
                  <Shuffle className="w-4 h-4" />
                  Pull Another Wish ({wishIdx + 1}/{WISH_JAR_NOTES.length})
                </span>
              </LiquidGlass>

              <button type="button" onClick={handleRelight} className="btn btn-outline">
                <RotateCcw className="w-4 h-4" />
                Relight Candles
              </button>
            </>
          )}
        </div>

        {/* Risograph Wish Jar Box */}
        <div
          ref={wishCardRef}
          className="max-w-xl mx-auto p-5 sm:p-6 rounded-[4px] border-2 text-left relative"
          style={{
            borderColor: "var(--primary)",
            background: "var(--glass-surface-strong)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="badge badge-soft" data-tone="pink">
              <Sparkles className="w-3 h-3" /> MONIKA&apos;S WISH JAR
            </span>
            <button
              type="button"
              onClick={handlePullWish}
              className="type-mono text-xs underline cursor-pointer"
              style={{ color: "var(--primary)" }}
            >
              Next note →
            </button>
          </div>
          <p className="type-h3 leading-snug">&ldquo;{WISH_JAR_NOTES[wishIdx]}&rdquo;</p>
        </div>
      </div>

      {/* Pink Risograph Colophon Footer */}
      <footer
        className="mt-10 pt-5 border-t-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 type-mono text-xs text-muted-foreground"
        style={{ borderColor: "var(--primary)" }}
      >
        <div>
          <strong className="text-foreground">MONIKA · ISSUE NO. 18</strong> — DECEMBER 31 PINK
          BIRTHDAY PRESS
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>TANTI AUGURI A TE 🇮🇹</span>
          <span>·</span>
          <span>MADE WITH LOVE FOR MONIKA ♡</span>
        </div>
      </footer>
    </section>
  );
}
