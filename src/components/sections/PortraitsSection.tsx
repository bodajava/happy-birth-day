import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Heart, Maximize2, Sparkles, X } from "lucide-react";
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

  const featuredFrames = PORTRAIT_FRAMES.filter((f) => f.featured);
  const galleryFrames = PORTRAIT_FRAMES.filter((f) => !f.featured);
  const lightboxFrame: PortraitFrame | null =
    lightboxIdx !== null ? PORTRAIT_FRAMES[lightboxIdx] : null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".portrait-plate").forEach((plate, idx) => {
        gsap.fromTo(
          plate,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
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
      <div className="folio-rule">
        <span className="badge badge-solid">CHAPTER 03</span>
        <span className="type-label text-muted-foreground">MONIKA&apos;S PHOTO GALLERY</span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          TAP ANY PHOTO TO VIEW FULLSCREEN ♡
        </span>
      </div>

      {/* Header + Original Glow vs Blush Film Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="type-h1 mb-3">
            Six Pretty Frames of{" "}
            <span className="italic" style={{ color: "var(--primary)" }}>
              Eighteen.
            </span>
          </h2>
          <p className="type-body text-muted-foreground max-w-[56ch]">
            Every favorite moment wrapped in glossy blush glass — switch on the dreamy Blush Film
            filter anytime for a soft vintage rose glow.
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
            onClick={() => setBlushFilter(false)}
            className="px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap"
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
            className="px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-all whitespace-nowrap"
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

      {/* Featured 3 Editorial Spreads */}
      <div className="space-y-12 sm:space-y-14 mb-16">
        {featuredFrames.map((frame, index) => {
          const reversed = index === 1;
          const isPortrait = frame.orientation === "portrait";
          return (
            <article
              key={frame.id}
              className="portrait-plate grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center"
            >
              {/* Glossy Rounded Photo Plate */}
              <div
                className={`lg:col-span-7 px-1 sm:px-3 py-2 ${
                  reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  className={`relative group cursor-pointer ${
                    isPortrait ? "max-w-[400px] mx-auto" : "w-full"
                  }`}
                  onClick={() => openById(frame.id)}
                >
                  {/* Soft blush halo glow behind photo */}
                  <div
                    className="absolute -inset-2 rounded-[30px] blur-2xl opacity-45 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, #ff9ed0, #e5a8ff)",
                    }}
                  />

                  <div
                    className={`relative rounded-[26px] overflow-hidden border-[3px] ${
                      isPortrait ? "aspect-[4/5]" : "aspect-[16/10]"
                    } riso-duotone-wrap ${blushFilter ? "is-duotone" : ""}`}
                    style={{
                      borderColor: "rgba(255, 255, 255, 0.92)",
                      boxShadow: "var(--shadow-lg)",
                    }}
                  >
                    <img
                      src={frame.src}
                      alt={`${frame.title} — Monika`}
                      className={`portrait-parallax-img w-full h-full object-cover ${
                        isPortrait ? "object-top" : "object-center"
                      } will-change-transform`}
                    />

                    <span
                      className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md border"
                      style={{
                        background: "var(--glass-surface-strong)",
                        borderColor: "rgba(255, 255, 255, 0.85)",
                        color: "var(--primary)",
                      }}
                    >
                      ♡ {frame.folio}
                    </span>

                    <div className="absolute bottom-3.5 right-3.5 z-10">
                      <LiquidGlass
                        variant="clear"
                        dim
                        radius="capsule"
                        bezel={12}
                        interactive
                        className="lg-photo-tag text-white text-xs font-semibold uppercase tracking-wider"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        View
                      </LiquidGlass>
                    </div>
                  </div>
                </div>
              </div>

              {/* Liquid Glass Caption Card */}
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
                    className="pt-4 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="type-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5" fill="var(--accent)" style={{ color: "var(--accent)" }} />
                      MONIKA · 31.12
                    </span>
                    <button
                      type="button"
                      onClick={() => openById(frame.id)}
                      className="btn btn-outline !min-h-[40px] !py-2 !px-5 !text-xs"
                    >
                      Open Photo
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Evening & After-Dark 3-Card Lookbook */}
      <div className="space-y-6">
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-3">
            <span className="badge badge-solid" data-tone="pink">
              MORE MOMENTS ♡
            </span>
            <span className="type-h3">Evening &amp; Starlight Glam</span>
          </div>
          <span className="type-mono text-xs text-muted-foreground">MEMORIES 04 — 06</span>
        </div>

        <div className="contact-sheet-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {galleryFrames.map((frame) => (
            <article
              key={frame.id}
              onClick={() => openById(frame.id)}
              className="contact-sheet-card riso-glass-panel riso-glass-interactive p-4 flex flex-col gap-4 cursor-pointer group"
            >
              <div
                className={`relative rounded-[20px] overflow-hidden border-2 aspect-[4/5] riso-duotone-wrap ${
                  blushFilter ? "is-duotone" : ""
                }`}
                style={{ borderColor: "rgba(255, 255, 255, 0.9)" }}
              >
                <img
                  src={frame.src}
                  alt={`${frame.title} — Monika`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border"
                  style={{
                    background: "var(--glass-surface-strong)",
                    borderColor: "rgba(255, 255, 255, 0.85)",
                    color: "var(--primary)",
                  }}
                >
                  {frame.folio}
                </span>
              </div>

              <div className="space-y-1.5 flex-1 flex flex-col justify-between px-1">
                <div>
                  <div className="type-label text-muted-foreground mb-1">{frame.dateTag}</div>
                  <h3 className="type-h3">{frame.title}</h3>
                  <p className="type-small text-muted-foreground mt-1 leading-snug">
                    {frame.caption}
                  </p>
                </div>
                <div
                  className="pt-3 mt-2 border-t flex items-center justify-between text-xs font-semibold"
                  style={{ borderColor: "var(--border)", color: "var(--primary)" }}
                >
                  <span>Tap to expand</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Liquid Glass Lightbox Modal */}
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
