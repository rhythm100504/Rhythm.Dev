"use client";

import { useState } from "react";
import {
  Compass,
  User,
  Hammer,
  Layers,
  Zap,
  Trophy,
  Send,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Sparkles,
  ArrowUp,
} from "lucide-react";
import { worldStops } from "@/data/worlds";
import { LightingMode } from "@/components/animations/WorldAtmosphere";
import { worldAudio } from "@/lib/sound";

interface FloatingHudProps {
  activeIndex: number;
  scrollProgress: number;
  lightingMode: LightingMode;
  onCycleLighting: () => void;
  onEasterEggUnlock: () => void;
  easterEggFound: boolean;
}

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  spawn: Compass,
  about: User,
  skills: Hammer,
  projects: Layers,
  redstone: Zap,
  achievements: Trophy,
  contact: Send,
};

export function FloatingHud({
  activeIndex,
  scrollProgress,
  lightingMode,
  onCycleLighting,
  onEasterEggUnlock,
  easterEggFound,
}: FloatingHudProps) {
  const [soundOn, setSoundOn] = useState(false);
  const [xpClicks, setXpClicks] = useState(0);

  const navItems = worldStops.filter((w) => w.showInNav);
  const activeWorld = worldStops[activeIndex] ?? worldStops[0];
  const xpLevel = Math.min(8, Math.max(1, activeIndex + 1));

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    worldAudio.setEnabled(next);
    if (next) worldAudio.playXpChime();
  };

  const scrollToSection = (id: string) => {
    worldAudio.playBlockClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleXpClick = () => {
    worldAudio.playXpChime();
    const next = xpClicks + 1;
    setXpClicks(next);
    if (next >= 5 && !easterEggFound) {
      onEasterEggUnlock();
    }
  };

  return (
    <>
      {/* Top World Status Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Biome & Coordinate Pill */}
        <div className="pointer-events-auto mc-glass flex items-center gap-3 rounded-lg px-3 py-2 shadow-lg">
          <span
            className="h-2.5 w-2.5 rounded-[2px] shadow-sm"
            style={{
              backgroundColor: activeWorld.accentColor,
              boxShadow: `0 0 10px ${activeWorld.accentColor}`,
            }}
          />
          <div className="leading-tight">
            <p className="font-pixel text-[10px] tracking-wider text-slate-200 uppercase sm:text-[11px]">
              {activeWorld.islandName}
            </p>
            <p className="font-mono-tech hidden text-[10px] text-slate-400 sm:block">
              {activeWorld.biomeLabel} · XYZ {activeWorld.coords}
            </p>
          </div>
        </div>

        {/* Utility Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
            <button
            type="button"
            onClick={() => {
              worldAudio.playBlockClick();
              onCycleLighting();
            }}
            aria-label={`Switch theme (current: ${lightingMode})`}
            title={`Theme: ${lightingMode === "day" ? "Light" : lightingMode === "night" ? "Dark" : "Auto"} (Click to switch)`}
            className="mc-glass flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/50 hover:text-white"
          >
            {lightingMode === "day" ? (
              <Sun className="h-3.5 w-3.5 text-amber-500" />
            ) : lightingMode === "night" ? (
              <Moon className="h-3.5 w-3.5 text-violet-300" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            )}
            <span className="hidden sm:inline">
              {lightingMode === "day"
                ? "Light"
                : lightingMode === "night"
                  ? "Dark"
                  : "Auto"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
            aria-pressed={soundOn}
            className={`mc-glass flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
              soundOn
                ? "border-emerald-400/50 text-emerald-300"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundOn ? "Sound On" : "Sound Off"}
            </span>
          </button>
        </div>
      </header>

      {/* Ender Pearl Teleport Back-to-Top */}
      {scrollProgress > 0.14 && (
        <button
          type="button"
          onClick={() => scrollToSection("spawn")}
          aria-label="Teleport back to Spawn Island"
          className="mc-glass fixed right-4 bottom-24 z-40 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-teal-200 transition hover:scale-105 hover:border-teal-400/60 hover:text-white sm:right-6 sm:bottom-24"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-300" />
          </span>
          <span className="font-mono-tech hidden sm:inline">/tp Spawn</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Bottom Minecraft Hotbar Navigation + XP Progress Bar */}
      <nav
        aria-label="World Navigation Hotbar"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex flex-col items-center px-3 sm:bottom-4"
      >
        {/* Experience (XP) Progress Bar */}
        <div className="pointer-events-auto mb-1.5 flex w-full max-w-md items-center gap-2 px-2">
          <button
            type="button"
            onClick={handleXpClick}
            title="World Exploration Level"
            className="font-pixel flex h-5 min-w-[2.2rem] items-center justify-center rounded border border-emerald-400/40 bg-slate-950/85 px-1.5 text-[10px] text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.3)] transition hover:scale-105"
          >
            L{xpLevel}
          </button>
          <div className="mc-slot relative h-2.5 flex-1 overflow-hidden rounded-full p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-teal-300 transition-all duration-200"
              style={{ width: `${Math.max(4, Math.round(scrollProgress * 100))}%` }}
            />
          </div>
          <span className="font-mono-tech hidden text-[10px] text-emerald-300/80 sm:inline">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        {/* Hotbar Inventory Slots */}
        <div className="mc-glass pointer-events-auto flex items-center gap-1 rounded-xl p-1.5 sm:gap-1.5 sm:p-2">
          {navItems.map((item, idx) => {
            const Icon = NAV_ICONS[item.id] ?? Compass;
            const isActive =
              activeWorld.id === item.id ||
              (activeWorld.id === "nether" && item.id === "projects");

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={`Jump to ${item.islandName}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative flex flex-col items-center justify-center rounded-md px-2 py-1.5 transition-all sm:px-3 sm:py-2 ${
                  isActive
                    ? "mc-slot mc-slot-active -translate-y-0.5 text-emerald-300"
                    : "mc-slot text-slate-400 hover:-translate-y-0.5 hover:text-slate-100"
                }`}
              >
                <span className="font-mono-tech absolute top-0.5 left-1 hidden text-[8px] text-slate-500 sm:block">
                  {idx + 1}
                </span>
                <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                <span className="mt-0.5 hidden text-[10px] font-medium tracking-tight md:block">
                  {item.navLabel}
                </span>

                {/* Tooltip on hover for compact screens */}
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-slate-700 bg-slate-950/95 px-2 py-0.5 text-[10px] font-medium text-slate-100 opacity-0 shadow-lg transition group-hover:opacity-100 md:hidden">
                  {item.navLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
