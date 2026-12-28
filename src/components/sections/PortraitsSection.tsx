import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Maximize2, Palette, Sparkles, X } from "lucide-react";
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

  const featuredFrames = PORTRAIT_FRAMES.filter((f) => f.featured);
  const galleryFrames = PORTRAIT_FRAMES.filter((f) => !f.featured);
  const lightboxFrame: PortraitFrame | null =
    lightboxIdx !== null ? PORTRAIT_FRAMES[lightboxIdx] : null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".portrait-plate").forEach((plate, idx) => {
        gsap.fromTo(
          plate,
          { clipPath: "inset(10% 0% 10% 0%)", opacity: 0, y: 24 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 86%",
              once: true,
            },
          }
        );

        const img = plate.querySelector<HTMLElement>(".portrait-parallax-img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: idx % 2 === 0 ? -4 : 4, scale: 1.06 },
            {
              yPercent: idx % 2 === 0 ? 4 : -4,
              scale: 1.01,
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

      gsap.from(".contact-sheet-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-sheet-grid",
          start: "top 84%",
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

  const openById = (id: string) => {
    const idx = PORTRAIT_FRAMES.findIndex((f) => f.id === id);
    if (idx >= 0) setLightboxIdx(idx);
  };

  return (
    <section id="frames" ref={sectionRef} className="riso-section riso-container relative z-10">
      {/* Folio 03 Rule */}
      <div className="folio-rule">
        <span className="badge badge-solid">FOLIO 03</span>
        <span className="type-label text-muted-foreground">PORTRAIT ARCHIVE · SIX FRAMES</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          TAP ANY PLATE TO INSPECT
        </span>
      </div>

      {/* Header + Natural vs Riso Two-Ink Duotone Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="type-h1 mb-3">Six Frames of Eighteen.</h2>
          <p className="type-body text-muted-foreground max-w-[56ch]">
            Every portrait is mounted like an indie press lookbook — slightly tilted on a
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
            className="px-4 sm:px-5 py-2.5 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap"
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
            className="px-4 sm:px-5 py-2.5 rounded-full font-code text-xs uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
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

      {/* Part 1: Featured 3 Editorial Spreads */}
      <div className="space-y-12 sm:space-y-14 mb-16">
        {featuredFrames.map((frame, index) => {
          const reversed = index === 1;
          const isPortrait = frame.orientation === "portrait";
          return (
            <article
              key={frame.id}
              className="portrait-plate grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center"
            >
              {/* Photo Plate */}
              <div
                className={`lg:col-span-7 px-2 sm:px-4 py-2 ${
                  reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  className={`relative group cursor-pointer ${
                    isPortrait ? "max-w-[400px] mx-auto" : "w-full"
                  }`}
                  style={{ transform: `rotate(${frame.tiltDeg}deg)` }}
                  onClick={() => openById(frame.id)}
                >
                  {/* Misregistered fluorescent pink offset plate */}
                  <div
                    className="absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-[4px] transition-transform duration-200 group-hover:translate-x-[11px] group-hover:translate-y-[11px]"
                    style={{
                      background: frame.mood === "midnight" ? "var(--primary)" : "var(--accent)",
                      opacity: 0.88,
                    }}
                  />

                  <div
                    className={`relative rounded-[4px] overflow-hidden border-2 ${
                      isPortrait ? "aspect-[4/5]" : "aspect-[16/10]"
                    } riso-duotone-wrap ${duotoneMode ? "is-duotone riso-halftone-overlay" : ""}`}
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <img
                      src={frame.src}
                      alt={`${frame.title} — Monika`}
                      className={`portrait-parallax-img w-full h-full object-cover ${
                        isPortrait ? "object-top" : "object-center"
                      } will-change-transform`}
                    />

                    {/* Registration label */}
                    <span
                      className="absolute top-3 left-3 z-10 px-2.5 py-1 font-code text-[11px] uppercase tracking-wider backdrop-blur-md border"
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
                        bezel={12}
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
              <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                <div className="riso-glass-panel p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-soft" data-tone="pink">
                      <Sparkles className="w-3 h-3" /> {frame.dateTag}
                    </span>
                    <span className="type-mono text-xs opacity-65">0{index + 1} / 06</span>
                  </div>

                  <h3 className="type-h2">{frame.title}</h3>
                  <p className="type-small font-semibold" style={{ color: "var(--primary)" }}>
                    {frame.subtitle}
                  </p>
                  <p className="type-body text-muted-foreground">{frame.caption}</p>

                  <div
                    className="pt-4 border-t border-dashed flex items-center justify-between gap-2"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="type-mono text-xs text-muted-foreground">
                      STOCK: UNCOATED 180GSM
                    </span>
                    <button
                      type="button"
                      onClick={() => openById(frame.id)}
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

      {/* Part 2: After-Dark Contact Sheet Triptych (Frames 04, 05, 06) */}
      <div className="space-y-6">
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-dashed"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-2.5">
            <span className="badge badge-solid" data-tone="pink">
              CONTACT SHEET
            </span>
            <span className="type-h3">Evening &amp; After-Dark Prints</span>
          </div>
          <span className="type-mono text-xs text-muted-foreground">FRAMES 04 — 06</span>
        </div>

        <div className="contact-sheet-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {galleryFrames.map((frame, i) => (
            <article
              key={frame.id}
              onClick={() => openById(frame.id)}
              className="contact-sheet-card riso-glass-panel riso-glass-interactive p-4 flex flex-col gap-4 cursor-pointer group"
            >
              <div className="relative">
                <div
                  className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[4px] transition-transform duration-200 group-hover:translate-x-[8px] group-hover:translate-y-[8px]"
                  style={{
                    background: i % 2 === 0 ? "var(--accent)" : "var(--primary)",
                    opacity: 0.85,
                  }}
                />
                <div
                  className={`relative rounded-[4px] overflow-hidden border-2 aspect-[4/5] riso-duotone-wrap ${
                    duotoneMode ? "is-duotone riso-halftone-overlay" : ""
                  }`}
                  style={{ borderColor: "var(--primary)" }}
                >
                  <img
                    src={frame.src}
                    alt={`${frame.title} — Monika`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 font-code text-[10px] uppercase tracking-wider backdrop-blur-md border"
                    style={{
                      background: "var(--glass-surface-strong)",
                      borderColor: "var(--primary)",
                    }}
                  >
                    {frame.folio}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="type-label text-muted-foreground mb-1">{frame.dateTag}</div>
                  <h3 className="type-h3">{frame.title}</h3>
                  <p className="type-small text-muted-foreground mt-1 leading-snug">
                    {frame.caption}
                  </p>
                </div>
                <div
                  className="pt-3 mt-2 border-t border-dashed flex items-center justify-between text-xs font-code"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="opacity-70">TAP TO EXPAND</span>
                  <Maximize2 className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Liquid Glass Lightbox Modal with Prev / Next Navigation */}
      {lightboxFrame && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          style={{
            background: "rgba(21, 20, 43, 0.78)",
            backdropFilter: "blur(12px)",
          }}
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFrame.title}
        >
          <div
            className="riso-glass-panel max-w-4xl w-full p-4 sm:p-6"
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
              className={`rounded-[4px] overflow-hidden border-2 max-h-[62vh] flex items-center justify-center bg-black/10 riso-duotone-wrap ${
                duotoneMode ? "is-duotone riso-halftone-overlay" : ""
              }`}
              style={{ borderColor: "var(--primary)" }}
            >
              <img
                src={lightboxFrame.src}
                alt={lightboxFrame.title}
                className="w-full h-full max-h-[62vh] object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="type-small sm:type-body text-muted-foreground">
                {lightboxFrame.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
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
        </div>
      )}
    </section>
  );
}
