import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { GlassScope } from "@/components/liquid-glass";
import { FloatingNav, type SectionId } from "@/components/FloatingNav";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { ItalianMusicPlayer } from "@/components/ItalianMusicPlayer";
import { HeroSplitSection } from "@/components/sections/HeroSplitSection";
import { TraitsBentoSection } from "@/components/sections/TraitsBentoSection";
import { PortraitsSection } from "@/components/sections/PortraitsSection";
import { JudeTributeSection } from "@/components/sections/JudeTributeSection";
import { FriendsWallSection } from "@/components/sections/FriendsWallSection";
import { WishFinaleSection } from "@/components/sections/WishFinaleSection";
import { launchRisoConfetti } from "@/lib/confetti";
import { installGlobalClickSounds, setSfxMuted } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS: SectionId[] = ["cover", "story", "frames", "jude", "wishes", "finale"];
const TARGET_MUSIC_VOLUME = 0.42;

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    const params = new URLSearchParams(window.location.search);
    return params.get("skipIntro") !== "1";
  });
  const [activeSection, setActiveSection] = useState<SectionId>("cover");
  const [composerOpen, setComposerOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [sfxMuted, setSfxMutedState] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);

  // Sync `.dark` class on <html> per Risograph Press spec
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Install global tactile Liquid Glass click sound effects across all interactive controls
  useEffect(() => {
    return installGlobalClickSounds();
  }, []);

  // Sync SFX mute state
  useEffect(() => {
    setSfxMuted(sfxMuted);
  }, [sfxMuted]);

  // Gentle Italian Birthday Serenade ("Tanti Auguri a Te") fade-in playback
  const fadeAudioTo = useCallback((el: HTMLAudioElement, target: number, durationMs = 1500) => {
    cancelAnimationFrame(fadeRafRef.current);
    const startVol = el.volume;
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      el.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * t));
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else if (target === 0) {
        el.pause();
      }
    };
    fadeRafRef.current = requestAnimationFrame(step);
  }, []);

  const startItalianMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0;
    el.play()
      .then(() => {
        setIsMusicPlaying(true);
        fadeAudioTo(el, TARGET_MUSIC_VOLUME, 1800);
      })
      .catch(() => {
        // Browser autoplay policy blocked before gesture; user can tap play on floating pill
        setIsMusicPlaying(false);
      });
  }, [fadeAudioTo]);

  const toggleItalianMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isMusicPlaying) {
      setIsMusicPlaying(false);
      fadeAudioTo(el, 0, 420);
    } else {
      startItalianMusic();
    }
  }, [isMusicPlaying, fadeAudioTo, startItalianMusic]);

  useEffect(() => {
    return () => cancelAnimationFrame(fadeRafRef.current);
  }, []);

  // Lenis buttery smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll-spy to keep Liquid Glass Toolbar sliding lens synced with current folio
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Gentle ambient ink blobs drift for authentic Liquid Glass backdrop refraction
  useEffect(() => {
    const blobs = gsap.utils.toArray<HTMLElement>(".ambient-blob");
    const tweens = blobs.map((blob, i) =>
      gsap.to(blob, {
        x: i % 2 === 0 ? 45 : -45,
        y: i % 2 === 0 ? -35 : 35,
        duration: 9 + i * 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    );
    return () => tweens.forEach((t) => t.kill());
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === "cover" ? 0 : -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenComposer = () => {
    setComposerOpen(true);
    scrollToSection("wishes");
  };

  const handleCelebrate = () => {
    launchRisoConfetti({ count: 110, originX: 0.5, originY: 0.25 });
  };

  return (
    <GlassScope>
      <div className="relative min-h-screen riso-grain-bg">
        {/* Gentle Italian Happy Birthday Serenade ("Tanti Auguri a Te") */}
        <audio
          ref={audioRef}
          src="./audio/tanti-auguri-italiana.mp3"
          loop
          preload="auto"
        />

        {/* Ambient two-ink blobs behind the frosted/refractive Liquid Glass surfaces */}
        <div className="ambient-riso-mesh" aria-hidden="true">
          <div
            className="ambient-blob w-[460px] h-[460px] -top-24 -left-24"
            style={{ background: isDark ? "#4a54d6" : "#ffb7d9" }}
          />
          <div
            className="ambient-blob w-[420px] h-[420px] top-[34%] -right-28"
            style={{ background: isDark ? "#ff6fb5" : "#1d3aa8" }}
          />
          <div
            className="ambient-blob w-[480px] h-[480px] bottom-[-140px] left-[22%]"
            style={{ background: isDark ? "#2c2a63" : "#ff7ab8" }}
          />
        </div>

        {/* Sealed Risograph × Liquid Glass Intro */}
        {showIntro && (
          <EnvelopeIntro
            isDark={isDark}
            onBeginOpen={startItalianMusic}
            onComplete={() => {
              setShowIntro(false);
              launchRisoConfetti({ count: 75, originX: 0.5, originY: 0.35 });
              ScrollTrigger.refresh();
            }}
          />
        )}

        {/* Fixed Liquid Glass Floating Toolbar (freedesignmd/glass-toolbar) */}
        <FloatingNav
          activeSection={activeSection}
          onNavigate={scrollToSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onCelebrate={handleCelebrate}
          onOpenComposer={handleOpenComposer}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={toggleItalianMusic}
        />

        {/* Floating Liquid Glass Italian Music & Click SFX Controller */}
        <ItalianMusicPlayer
          isDark={isDark}
          isPlaying={isMusicPlaying}
          onTogglePlay={toggleItalianMusic}
          sfxMuted={sfxMuted}
          onToggleSfx={() => setSfxMutedState((m) => !m)}
        />

        {/* Editorial Zine Journey */}
        <main className="relative z-10">
          <HeroSplitSection isDark={isDark} />
          <TraitsBentoSection isDark={isDark} />
          <PortraitsSection isDark={isDark} />
          <JudeTributeSection isDark={isDark} />
          <FriendsWallSection
            isDark={isDark}
            composerOpen={composerOpen}
            onComposerOpenChange={setComposerOpen}
          />
          <WishFinaleSection isDark={isDark} />
        </main>
      </div>
    </GlassScope>
  );
}

export default App;
