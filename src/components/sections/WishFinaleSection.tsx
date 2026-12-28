import { useRef, useState } from "react";
import { animate } from "animejs";
import { Flame, Heart, RotateCcw, Shuffle, Sparkles } from "lucide-react";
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
    launchRisoConfetti({ count: 42, originX: 0.5, originY: 0.65 });
  };

  return (
    <section id="finale" className="riso-section riso-container relative z-10 pb-28 sm:pb-20">
      <div className="folio-rule">
        <span className="badge badge-solid" data-tone="pink">
          CHAPTER 06
        </span>
        <span className="type-label text-muted-foreground">MAKE AN 18TH WISH · 31 DECEMBER</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          SWEET EIGHTEEN FINALE ♡
        </span>
      </div>

      {/* Main Pink Liquid Glass 18 Candles & Wish Jar Card */}
      <div className="riso-glass-panel p-8 sm:p-12 text-center relative overflow-hidden">
        {/* Interactive Pastel Pink "18" Candles */}
        <div ref={flamesRef} className="mx-auto mb-6 flex items-end justify-center gap-6 sm:gap-10">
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
                    fill="#ff5ca8"
                  />
                  <path
                    d="M20 17 C25 26, 27 34, 26 42 C25 47, 22 50, 20 50 C18 50, 15 47, 14 42 C13 34, 15 26, 20 17 Z"
                    fill="#ffd27d"
                  />
                  <circle cx="20" cy="42" r="4" fill="#ffffff" />
                </svg>

                {candlesBlown && (
                  <span
                    className="absolute bottom-2 text-sm"
                    style={{ color: "var(--primary)" }}
                  >
                    ✦
                  </span>
                )}
              </div>

              <div className="w-[3px] h-3 mb-0.5 rounded-full" style={{ background: "var(--primary)" }} />

              <div className="relative">
                <div
                  className="font-heading italic font-bold leading-none select-none"
                  style={{
                    fontSize: "clamp(78px, 15vw, 128px)",
                    background: "linear-gradient(180deg, #ff7ab8 0%, #d6337c 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 12px 22px rgba(214, 51, 124, 0.28))",
                  }}
                >
                  {digit}
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="type-h1 mb-3">
          {candlesBlown ? (
            <>
              Wish Locked In for{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                18! ✨
              </span>
            </>
          ) : (
            <>
              Close Your Eyes &amp;{" "}
              <span className="italic" style={{ color: "var(--primary)" }}>
                Make a Wish.
              </span>
            </>
          )}
        </h2>

        <p className="type-body text-muted-foreground max-w-[54ch] mx-auto mb-7">
          {candlesBlown
            ? "Happy 18th Birthday, Monika! Whenever you want a little sparkle this year, pull a sweet note from your Birthday Wish Jar below. ♡"
            : "December 31st, midnight on the horizon — tap below to blow out your 18th birthday candles and unlock your sweet Wish Jar."}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {!candlesBlown ? (
            <LiquidGlass
              as="button"
              data-sound="custom"
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={14}
              interactive
              tint="#e13c88"
              onClick={handleBlowCandles}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest">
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
                tint="#e13c88"
                onClick={handlePullWish}
                className="lg-cta-pill cursor-pointer border-0"
              >
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest">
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

        {/* Sweet Blush Wish Jar Card */}
        <div
          ref={wishCardRef}
          className="max-w-xl mx-auto p-6 sm:p-7 rounded-[24px] border text-left relative"
          style={{
            borderColor: "var(--border)",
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
              className="text-xs font-semibold underline cursor-pointer"
              style={{ color: "var(--primary)" }}
            >
              Next wish →
            </button>
          </div>
          <p className="type-h3 leading-snug">&ldquo;{WISH_JAR_NOTES[wishIdx]}&rdquo;</p>
        </div>
      </div>

      {/* Sweet Romantic Footer */}
      <footer
        className="mt-14 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-medium text-muted-foreground"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="inline-flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5" fill="var(--primary)" style={{ color: "var(--primary)" }} />
          <strong className="text-foreground">Monika · Sweet 18</strong> — Buon 18° Compleanno · 31
          December
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>Tanti Auguri a Te 🇮🇹</span>
          <span>♡</span>
          <span>Made with endless love for Monika</span>
        </div>
      </footer>
    </section>
  );
}
