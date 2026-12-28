import { useEffect, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import { playToggle } from "@/lib/sound";

interface ItalianMusicPlayerProps {
  isDark: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
  sfxMuted: boolean;
  onToggleSfx: () => void;
}

const ITALIAN_LYRICS = [
  "Tanti auguri a te… 🇮🇹",
  "Tanti auguri cara Monika… ✨",
  "Buon 18° compleanno · 31.12",
  "Serenata Italiana · Piano & Guitar",
];

export function ItalianMusicPlayer({
  isDark,
  isPlaying,
  onTogglePlay,
  sfxMuted,
  onToggleSfx,
}: ItalianMusicPlayerProps) {
  const [lyricIdx, setLyricIdx] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setLyricIdx((i) => (i + 1) % ITALIAN_LYRICS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <div className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] right-3 sm:right-4 sm:bottom-4 z-50 pointer-events-auto max-w-[calc(100vw-1.5rem)]">
      <LiquidGlass
        variant="regular"
        tone={isDark ? "dark" : "light"}
        radius="capsule"
        bezel={14}
        className="lg-music-pill"
      >
        <button
          type="button"
          data-sound="custom"
          onClick={() => {
            playToggle(!isPlaying);
            onTogglePlay();
          }}
          aria-label={isPlaying ? "Pause Italian birthday song" : "Play Italian birthday song"}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-90 text-white"
          style={{
            background: "linear-gradient(135deg, #f05ca3, #d6337c)",
            boxShadow: "0 6px 14px -4px rgba(214, 51, 124, 0.45)",
          }}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 translate-x-[1px]" />}
        </button>

        <div className="min-w-0 pr-0.5 text-left">
          <div className="flex items-center gap-1.5">
            <Music2 className="w-3 h-3 shrink-0 opacity-75" />
            <span className="font-code text-[10px] sm:text-[11px] font-medium uppercase tracking-wider truncate">
              Tanti Auguri a Te
            </span>
            {isPlaying && (
              <span className="inline-flex items-end gap-[2px] h-3 ml-1" aria-hidden="true">
                <span className="eq-bar eq-bar-1" />
                <span className="eq-bar eq-bar-2" />
                <span className="eq-bar eq-bar-3" />
              </span>
            )}
          </div>
          <div className="font-body text-[11px] sm:text-[12px] opacity-75 truncate max-w-[165px] sm:max-w-[225px]">
            {isPlaying ? ITALIAN_LYRICS[lyricIdx] : "Tap play · Italian Serenade"}
          </div>
        </div>

        <button
          type="button"
          data-sound="custom"
          onClick={() => {
            const nextMuted = !sfxMuted;
            onToggleSfx();
            if (!nextMuted) {
              // Play confirmation chime when unmuting clicks
              window.setTimeout(() => playToggle(true), 20);
            }
          }}
          aria-label={sfxMuted ? "Unmute click sounds" : "Mute click sounds"}
          title={sfxMuted ? "Click SFX: Off" : "Click SFX: On"}
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer border transition-colors"
          style={{
            borderColor: "var(--border)",
            background: sfxMuted ? "transparent" : "var(--glass-surface)",
            color: "var(--foreground)",
          }}
        >
          {sfxMuted ? <VolumeX className="w-3.5 h-3.5 opacity-60" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </LiquidGlass>
    </div>
  );
}
