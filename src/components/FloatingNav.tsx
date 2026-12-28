import {
  BookOpen,
  Camera,
  Cake,
  Heart,
  Moon,
  Music2,
  PartyPopper,
  PenLine,
  Sparkles,
  Sun,
  Trophy,
  VolumeX,
} from "lucide-react";
import {
  GlassToolbar,
  ScrollEdge,
  ToolbarGroup,
  ToolbarItem,
  ToolbarSpacer,
} from "@/components/glass-toolbar";
import { LiquidGlass } from "@/components/liquid-glass";

export type SectionId = "cover" | "story" | "frames" | "jude" | "wishes" | "finale";

interface FloatingNavProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onCelebrate: () => void;
  onOpenComposer: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; short: string; icon: typeof Sparkles }[] = [
  { id: "cover", label: "Cover", short: "Cover", icon: Sparkles },
  { id: "story", label: "Sweet 18", short: "Story", icon: BookOpen },
  { id: "frames", label: "Photos", short: "Photos", icon: Camera },
  { id: "jude", label: "VIP Guests", short: "VIPs ♡", icon: Trophy },
  { id: "wishes", label: "Wishes", short: "Wishes", icon: Heart },
  { id: "finale", label: "Make a Wish", short: "Wish", icon: Cake },
];

export function FloatingNav({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
  onCelebrate,
  onOpenComposer,
  isMusicPlaying,
  onToggleMusic,
}: FloatingNavProps) {
  const tone = isDark ? "dark" : "light";

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 pointer-events-none">
        <ScrollEdge edge="top" size={94} tone={tone} />
      </div>

      <header className="fixed inset-x-0 top-[max(10px,env(safe-area-inset-top))] sm:top-4 z-50 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 max-w-full">
          {/* Desktop / Tablet Liquid Glass Toolbar */}
          <div className="hidden md:flex items-center">
            <GlassToolbar label="Monika 18th Birthday Navigation" tone={tone} tooltips="below">
              <LiquidGlass
                as="button"
                variant="regular"
                tone={tone}
                radius="capsule"
                bezel={14}
                interactive
                tint="#e13c88"
                onClick={() => onNavigate("cover")}
                aria-label="Scroll to top cover"
                className="lg-brand-pill cursor-pointer border-0"
              >
                <span className="font-heading italic text-base font-bold tracking-normal">
                  Monika
                </span>
                <span
                  className="inline-flex items-center justify-center px-2.5 py-0.5 text-[11px] font-semibold rounded-full"
                  style={{
                    background: "rgba(255, 255, 255, 0.92)",
                    color: "#c92772",
                  }}
                >
                  18 ♡
                </span>
              </LiquidGlass>

              <ToolbarSpacer />

              <ToolbarGroup
                label="Birthday sections"
                selectable
                value={activeSection}
                onChange={(val) => onNavigate(val as SectionId)}
              >
                {NAV_ITEMS.map((item) => (
                  <ToolbarItem
                    key={item.id}
                    id={item.id}
                    label={item.label}
                    text={item.short}
                  />
                ))}
              </ToolbarGroup>

              <ToolbarSpacer />

              <ToolbarGroup label="Quick actions">
                <ToolbarItem
                  id="music"
                  label={
                    isMusicPlaying
                      ? "Pause Tanti Auguri a Te 🇮🇹"
                      : "Play Italian Birthday Song 🇮🇹"
                  }
                  pressed={isMusicPlaying}
                  icon={
                    isMusicPlaying ? (
                      <Music2 className="w-[18px] h-[18px]" />
                    ) : (
                      <VolumeX className="w-[18px] h-[18px]" />
                    )
                  }
                  onClick={onToggleMusic}
                />
                <ToolbarItem
                  id="sign-wall"
                  label="Write a Wish for Monika"
                  icon={<PenLine className="w-[18px] h-[18px]" />}
                  onClick={onOpenComposer}
                />
                <ToolbarItem
                  id="confetti"
                  label="Pink Confetti Shower"
                  icon={<PartyPopper className="w-[18px] h-[18px]" />}
                  onClick={onCelebrate}
                />
                <ToolbarItem
                  id="theme"
                  label={isDark ? "Switch to Blush Pink Day" : "Switch to Velvet Rose Night"}
                  icon={
                    isDark ? (
                      <Sun className="w-[18px] h-[18px]" />
                    ) : (
                      <Moon className="w-[18px] h-[18px]" />
                    )
                  }
                  onClick={onToggleTheme}
                />
              </ToolbarGroup>
            </GlassToolbar>
          </div>

          {/* Mobile compact Liquid Glass Toolbar */}
          <div className="flex md:hidden items-center">
            <GlassToolbar label="Monika Mobile Navigation" tone={tone} tooltips="below">
              <ToolbarGroup
                label="Sections"
                selectable
                value={activeSection}
                onChange={(val) => onNavigate(val as SectionId)}
              >
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <ToolbarItem
                      key={item.id}
                      id={item.id}
                      label={item.label}
                      icon={<Icon className="w-[17px] h-[17px]" />}
                    />
                  );
                })}
              </ToolbarGroup>

              <ToolbarSpacer />

              <ToolbarGroup label="Actions">
                <ToolbarItem
                  id="m-theme"
                  label={isDark ? "Blush Day" : "Velvet Night"}
                  icon={
                    isDark ? (
                      <Sun className="w-[17px] h-[17px]" />
                    ) : (
                      <Moon className="w-[17px] h-[17px]" />
                    )
                  }
                  onClick={onToggleTheme}
                />
                <ToolbarItem
                  id="m-sign"
                  label="Write a Wish"
                  icon={<PenLine className="w-[17px] h-[17px]" />}
                  onClick={onOpenComposer}
                />
              </ToolbarGroup>
            </GlassToolbar>
          </div>
        </div>
      </header>
    </>
  );
}
