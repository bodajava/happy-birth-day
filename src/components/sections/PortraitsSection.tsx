import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Maximize2, Palette, Sparkles, X } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { PORTRAIT_FRAMES, type PortraitFrame } from "@/data/monika";

gsap.registerPlugin(ScrollTrigger);

interface PortraitsSectionProps {
  isDark: boolean;
}

export function PortraitsSection({ isDark }: PortraitsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [duotoneMode, setDuotoneMode] = useState(false);
  const [lightboxFrame, setLightboxFrame] = useState<PortraitFrame | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".portrait-plate").forEach((plate, idx) => {
        gsap.fromTo(
          plate,
          { clipPath: "inset(14% 0% 14% 0%)", opacity: 0, y: 28 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 84%",
              once: true,
            },
          }
        );

        const img = plate.querySelector<HTMLElement>(".portrait-parallax-img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: idx % 2 === 0 ? -5 : 5, scale: 1.08 },
            {
              yPercent: idx % 2 === 0 ? 5 : -5,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: plate,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxFrame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxFrame(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxFrame]);

  return (
    <section id="frames" ref={sectionRef} className="riso-section riso-container relative z-10">
      {/* Folio 03 Rule */}
      <div className="folio-rule">
        <span className="badge badge-solid">FOLIO 03</span>
        <span className="type-label text-muted-foreground">PORTRAIT ARCHIVE · THREE FRAMES</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          CLICK ANY PLATE TO INSPECT
        </span>
      </div>

      {/* Header + Natural vs Riso Two-Ink Duotone Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="type-h1 mb-3">Three Frames of Eighteen.</h2>
          <p className="type-body text-muted-foreground max-w-[56ch]">
            Every portrait is mounted like an indie press print — slightly tilted on a
            misregistered pink block, with an optional live Risograph two-ink halftone toggle.
          </p>
        </div>

        <LiquidGlass
          variant="regular"
          tone={isDark ? "dark" : "light"}
          radius="capsule"
          bezel={14}
          className="lg-switch-shell self-start md:self-auto shrink-0"
        >
          <button
            type="button"
            onClick={() => setDuotoneMode(false)}
            className="px-5 py-2.5 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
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
            className="px-5 py-2.5 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            style={{
              background: duotoneMode ? "var(--accent)" : "transparent",
              color: duotoneMode ? "var(--accent-foreground)" : "var(--foreground)",
            }}
          >
            <Palette className="w-3.5 h-3.5" />
            Riso Two-Ink
          </button>
        </LiquidGlass>
      </div>

      {/* Editorial Asymmetric 3-Frame Spread */}
      <div className="space-y-14">
        {PORTRAIT_FRAMES.map((frame, index) => {
          const reversed = index === 1;
          return (
            <article
              key={frame.id}
              className="portrait-plate grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Photo Plate */}
              <div
                className={`lg:col-span-7 px-3 sm:px-4 py-2 ${reversed ? "lg:order-2" : "lg:order-1"}`}
              >
                <div
                  className="relative group cursor-pointer"
                  style={{ transform: `rotate(${frame.tiltDeg}deg)` }}
                  onClick={() => setLightboxFrame(frame)}
                >
                  {/* Misregistered fluorescent pink offset plate */}
                  <div
                    className="absolute inset-0 translate-x-[8px] translate-y-[8px] rounded-[4px] transition-transform duration-200 group-hover:translate-x-[12px] group-hover:translate-y-[12px]"
                    style={{
                      background:
                        frame.mood === "midnight"
                          ? "var(--primary)"
                          : "var(--accent)",
                      opacity: 0.88,
                    }}
                  />

                  <div
                    className={`relative rounded-[4px] overflow-hidden border-2 aspect-[16/10] riso-duotone-wrap ${
                      duotoneMode ? "is-duotone riso-halftone-overlay" : ""
                    }`}
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <img
                      src={frame.src}
                      alt={`${frame.title} — Monika`}
                      className="portrait-parallax-img w-full h-full object-cover object-center will-change-transform"
                    />

                    {/* Registration crosshairs */}
                    <span
                      className="absolute top-3 left-3 z-10 px-2 py-0.5 font-code text-[11px] uppercase tracking-wider backdrop-blur-md border"
                      style={{
                        background: "var(--glass-surface-strong)",
                        borderColor: "var(--primary)",
                      }}
                    >
                      + {frame.folio}
                    </span>

                    <div className="absolute bottom-3 right-3 z-10">
                      <LiquidGlass
                        variant="clear"
                        dim
                        radius="capsule"
                        interactive
                        className="lg-photo-tag text-white text-xs font-code uppercase tracking-wider"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Inspect
                      </LiquidGlass>
                    </div>
                  </div>
                </div>
              </div>

              {/* Liquid Glass Editorial Caption Card */}
              <div
                className={`lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="riso-glass-panel p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-soft" data-tone="pink">
                      <Sparkles className="w-3 h-3" /> {frame.dateTag}
                    </span>
                    <span className="type-mono text-xs opacity-65">0{index + 1} / 03</span>
                  </div>

                  <h3 className="type-h2">{frame.title}</h3>
                  <p className="type-small font-semibold" style={{ color: "var(--primary)" }}>
                    {frame.subtitle}
                  </p>
                  <p className="type-body text-muted-foreground">{frame.caption}</p>

                  <div
                    className="pt-4 border-t border-dashed flex items-center justify-between"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="type-mono text-xs text-muted-foreground">
                      STOCK: UNCOATED 180GSM
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxFrame(frame)}
                      className="btn btn-outline !min-h-[40px] !py-2 !px-4 !text-xs"
                    >
                      Open Frame
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Liquid Glass Lightbox Modal */}
      {lightboxFrame && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          style={{
            background: "rgba(21, 20, 43, 0.72)",
            backdropFilter: "blur(12px)",
          }}
          onClick={() => setLightboxFrame(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFrame.title}
        >
          <div
            className="riso-glass-panel max-w-4xl w-full p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="badge badge-solid">{lightboxFrame.folio}</span>
                <span className="type-h3">{lightboxFrame.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxFrame(null)}
                aria-label="Close lightbox"
                className="btn btn-outline !h-9 !w-9 !p-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className={`rounded-[4px] overflow-hidden border-2 max-h-[68vh] riso-duotone-wrap ${
                duotoneMode ? "is-duotone riso-halftone-overlay" : ""
              }`}
              style={{ borderColor: "var(--primary)" }}
            >
              <img
                src={lightboxFrame.src}
                alt={lightboxFrame.title}
                className="w-full h-full max-h-[68vh] object-contain bg-black/5"
              />
            </div>

            <p className="type-body text-muted-foreground mt-4">{lightboxFrame.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
