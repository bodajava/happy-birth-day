import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Palette, X } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { PORTRAIT_FRAMES, type PortraitFrame } from "@/data/monika";

gsap.registerPlugin(ScrollTrigger);

interface PortraitsSectionProps {
  isDark: boolean;
}

export function PortraitsSection({ isDark }: PortraitsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [duotoneMode, setDuotoneMode] = useState(false);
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
        <span className="badge badge-solid">FOLIO 02</span>
        <span className="type-label text-muted-foreground">MONIKA · 06 FRAMES</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          TAP ANY PLATE TO INSPECT
        </span>
      </div>

      {/* Header + Natural Color / Pink Riso Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <h2 className="type-h1">
          6 mogging pics of{" "}
          <span
            className="inline-block px-2"
            style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}
          >
            our baddie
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
            onClick={() => setDuotoneMode(false)}
            className="px-4 py-2 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
            style={{
              background: !duotoneMode ? "var(--primary)" : "transparent",
              color: !duotoneMode ? "var(--primary-foreground)" : "var(--foreground)",
            }}
          >
            Natural Color
          </button>
          <button
            type="button"
            onClick={() => setDuotoneMode(true)}
            className="px-4 py-2 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            style={{
              background: duotoneMode ? "var(--accent)" : "transparent",
              color: duotoneMode ? "var(--accent-foreground)" : "var(--foreground)",
            }}
          >
            <Palette className="w-3.5 h-3.5" />
            Pink Riso
          </button>
        </LiquidGlass>
      </div>

      {/* Crisp Risograph 6-Photo Grid — ONLY photos + spaced "m o n i k a" */}
      <div className="gallery-grid grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {PORTRAIT_FRAMES.map((frame, idx) => (
          <article
            key={frame.id}
            onClick={() => setLightboxIdx(idx)}
            className="gallery-tile riso-glass-panel riso-glass-interactive p-3 sm:p-3.5 flex flex-col gap-2.5 cursor-pointer group"
          >
            <div className="relative pr-1 pb-1">
              <div
                className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[4px] transition-transform duration-200 group-hover:translate-x-[7px] group-hover:translate-y-[7px]"
                style={{ background: "var(--accent)", opacity: 0.85 }}
              />
              <div
                className={`relative rounded-[4px] overflow-hidden border-2 aspect-[4/5] riso-duotone-wrap ${
                  duotoneMode ? "is-duotone riso-halftone-overlay" : ""
                }`}
                style={{ borderColor: "var(--primary)" }}
              >
                <img
                  src={frame.src}
                  alt="m o n i k a"
                  className={`w-full h-full object-cover ${
                    frame.orientation === "portrait" ? "object-top" : "object-center"
                  } transition-transform duration-500 group-hover:scale-[1.04]`}
                />
              </div>
            </div>

            <div
              className="text-center font-code text-xs sm:text-sm tracking-[0.42em] pl-[0.42em] lowercase pt-0.5 font-medium"
              style={{ color: "var(--primary)" }}
            >
              monika
            </div>
          </article>
        ))}
      </div>

      {/* Risograph Liquid Glass Lightbox */}
      {lightboxFrame && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          style={{
            background: "rgba(38, 10, 28, 0.76)",
            backdropFilter: "blur(12px)",
          }}
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Monika photo"
        >
          <div
            className="riso-glass-panel max-w-3xl w-full p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span
                className="font-code text-sm tracking-[0.42em] lowercase font-medium"
                style={{ color: "var(--primary)" }}
              >
                monika
              </span>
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
              className={`rounded-[4px] overflow-hidden border-2 max-h-[66vh] flex items-center justify-center bg-black/10 riso-duotone-wrap ${
                duotoneMode ? "is-duotone riso-halftone-overlay" : ""
              }`}
              style={{ borderColor: "var(--primary)" }}
            >
              <img
                src={lightboxFrame.src}
                alt="m o n i k a"
                className="w-full h-full max-h-[66vh] object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + PORTRAIT_FRAMES.length) % PORTRAIT_FRAMES.length
                  )
                }
                className="btn btn-outline !min-h-[40px] !py-2 !px-3.5 !text-xs"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % PORTRAIT_FRAMES.length)}
                className="btn btn-primary !min-h-[40px] !py-2 !px-3.5 !text-xs"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
