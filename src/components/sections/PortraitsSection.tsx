import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { PORTRAIT_FRAMES, type PortraitFrame } from "@/data/monika";

gsap.registerPlugin(ScrollTrigger);

interface PortraitsSectionProps {
  isDark: boolean;
}

export function PortraitsSection({ isDark }: PortraitsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [blushFilter, setBlushFilter] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxFrame: PortraitFrame | null =
    lightboxIdx !== null ? PORTRAIT_FRAMES[lightboxIdx] : null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-tile", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % PORTRAIT_FRAMES.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + PORTRAIT_FRAMES.length) % PORTRAIT_FRAMES.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <section id="frames" ref={sectionRef} className="riso-section riso-container relative z-10">
      <div className="folio-rule">
        <span className="badge badge-solid">PHOTOS ♡</span>
        <span className="type-label text-muted-foreground">SIX PRETTY FRAMES OF MONIKA</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          TAP ANY PHOTO TO VIEW FULLSCREEN
        </span>
      </div>

      {/* Compact Header + Original Glow / Blush Film Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <h2 className="type-h1">
          Monika&apos;s{" "}
          <span className="italic" style={{ color: "var(--primary)" }}>
            Gallery.
          </span>
        </h2>

        <LiquidGlass
          variant="regular"
          tone={isDark ? "dark" : "light"}
          radius="capsule"
          bezel={14}
          className="lg-switch-shell self-start sm:self-auto shrink-0"
        >
          <button
            type="button"
            onClick={() => setBlushFilter(false)}
            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap"
            style={{
              background: !blushFilter
                ? "linear-gradient(135deg, #f05ca3, #d6337c)"
                : "transparent",
              color: !blushFilter ? "#ffffff" : "var(--foreground)",
            }}
          >
            Original Glow
          </button>
          <button
            type="button"
            onClick={() => setBlushFilter(true)}
            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-all whitespace-nowrap"
            style={{
              background: blushFilter
                ? "linear-gradient(135deg, #ff8ac4, #e84c96)"
                : "transparent",
              color: blushFilter ? "#ffffff" : "var(--foreground)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Blush Film
          </button>
        </LiquidGlass>
      </div>

      {/* Clean Compact 6-Photo Grid (2x3 mobile, 3x2 desktop!) */}
      <div className="gallery-grid grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {PORTRAIT_FRAMES.map((frame, idx) => (
          <article
            key={frame.id}
            onClick={() => setLightboxIdx(idx)}
            className="gallery-tile riso-glass-panel riso-glass-interactive p-2.5 sm:p-3.5 flex flex-col gap-2.5 cursor-pointer group"
          >
            <div
              className={`relative rounded-[18px] overflow-hidden border-2 aspect-[4/5] riso-duotone-wrap ${
                blushFilter ? "is-duotone" : ""
              }`}
              style={{ borderColor: "rgba(255, 255, 255, 0.9)" }}
            >
              <img
                src={frame.src}
                alt={`${frame.title} — Monika`}
                className={`w-full h-full object-cover ${
                  frame.orientation === "portrait" ? "object-top" : "object-center"
                } transition-transform duration-500 group-hover:scale-[1.05]`}
              />
              <span
                className="absolute top-2 left-2 z-10 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider backdrop-blur-md border"
                style={{
                  background: "var(--glass-surface-strong)",
                  borderColor: "rgba(255, 255, 255, 0.85)",
                  color: "var(--primary)",
                }}
              >
                0{idx + 1} / 06
              </span>
              <span
                className="absolute bottom-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md text-white"
                style={{ background: "rgba(40, 12, 32, 0.45)" }}
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="px-1">
              <h3 className="font-heading font-bold text-sm sm:text-base leading-tight truncate">
                {frame.title}
              </h3>
              <p className="text-[11.5px] sm:text-xs text-muted-foreground truncate mt-0.5">
                {frame.subtitle}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Fullscreen Liquid Glass Lightbox */}
      {lightboxFrame && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          style={{
            background: "rgba(38, 12, 32, 0.72)",
            backdropFilter: "blur(16px)",
          }}
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFrame.title}
        >
          <div
            className="riso-glass-panel max-w-3xl w-full p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="badge badge-solid shrink-0">{lightboxFrame.folio}</span>
                <span className="type-h3 truncate">{lightboxFrame.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="btn btn-outline !min-h-[40px] !w-10 !p-0 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className={`rounded-[20px] overflow-hidden border-2 max-h-[62vh] flex items-center justify-center bg-black/10 riso-duotone-wrap ${
                blushFilter ? "is-duotone" : ""
              }`}
              style={{ borderColor: "rgba(255, 255, 255, 0.8)" }}
            >
              <img
                src={lightboxFrame.src}
                alt={lightboxFrame.title}
                className="w-full h-full max-h-[62vh] object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="type-small text-muted-foreground">{lightboxFrame.caption}</p>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + PORTRAIT_FRAMES.length) % PORTRAIT_FRAMES.length
                    )
                  }
                  className="btn btn-outline !min-h-[40px] !py-2 !px-4 !text-xs"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % PORTRAIT_FRAMES.length)}
                  className="btn btn-primary !min-h-[40px] !py-2 !px-4 !text-xs"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
