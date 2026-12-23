"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";

import { worldStops } from "@/data/worlds";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WorldLoader } from "@/components/layout/WorldLoader";
import { VoxelCursor } from "@/components/navigation/VoxelCursor";
import {
  LightingMode,
  WorldAtmosphere,
} from "@/components/animations/WorldAtmosphere";
import { FloatingHud } from "@/components/navigation/FloatingHud";
import { SpawnIslandHero } from "@/components/hero/SpawnIslandHero";
import { HomeIslandSection } from "@/components/about/HomeIslandSection";
import { CraftingIslandSection } from "@/components/skills/CraftingIslandSection";
import { ProjectsArchipelagoSection } from "@/components/projects/ProjectsArchipelagoSection";
import { RedstoneIslandSection } from "@/components/redstone/RedstoneIslandSection";
import { AchievementIslandSection } from "@/components/achievements/AchievementIslandSection";
import { NetherIslandSection } from "@/components/featured/NetherIslandSection";
import { EndIslandSection } from "@/components/contact/EndIslandSection";
import { worldAudio } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioWorld() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightingMode, setLightingMode] = useState<LightingMode>("auto");
  const [easterEggFound, setEasterEggFound] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const unlockEasterEgg = () => {
    setEasterEggFound(true);
    setToastOpen(true);
    worldAudio.playXpChime();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Global continuous scroll progress for XP bar & sky atmosphere
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      // Track active island section cleanly
      worldStops.forEach((world, idx) => {
        const el = document.getElementById(world.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      // Subtle parallax depth shifts on island headers
      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>("section[id]").forEach((section) => {
          if (section.id === "spawn") return;
          gsap.fromTo(
            section,
            { opacity: 0.92 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                end: "top 30%",
                scrub: true,
              },
            }
          );
        });
      }
    });

    // Keyboard shortcut 1-7 for hotbar quick jump + Konami-style 'c' secret
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const navStops = worldStops.filter((w) => w.showInNav);
      const num = Number(e.key);
      if (num >= 1 && num <= navStops.length) {
        const target = navStops[num - 1];
        document
          .getElementById(target.id)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      ctx.revert();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  const cycleLighting = () => {
    setLightingMode((prev) =>
      prev === "auto" ? "day" : prev === "day" ? "night" : "auto"
    );
  };

  return (
    <div
      data-theme={lightingMode}
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-500"
    >
      <WorldLoader />
      <VoxelCursor />

      <WorldAtmosphere
        activeIndex={activeIndex}
        lightingMode={lightingMode}
        scrollProgress={scrollProgress}
      />

      <FloatingHud
        activeIndex={activeIndex}
        scrollProgress={scrollProgress}
        lightingMode={lightingMode}
        onCycleLighting={cycleLighting}
        onEasterEggUnlock={unlockEasterEgg}
        easterEggFound={easterEggFound}
      />

      {/* Secret Easter Egg Advancement Toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18 }}
            className="mc-glass fixed top-20 right-4 z-[80] flex max-w-xs items-start gap-3 rounded-xl border-emerald-400/60 p-4 shadow-[0_0_32px_rgba(52,211,153,0.35)] sm:right-6"
            role="status"
          >
            <div className="mc-slot flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-emerald-400/60">
              <Sparkles className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="flex-1">
              <p className="font-pixel text-[10px] text-amber-300 uppercase">
                Secret Advancement!
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Creative Explorer
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                You discovered the hidden End Crystal / XP relic in this world.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToastOpen(false)}
              aria-label="Dismiss advancement"
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Connected 8-Island Storytelling Journey */}
      <main>
        <SpawnIslandHero isDay={lightingMode === "day"} />
        <HomeIslandSection />
        <CraftingIslandSection />
        <ProjectsArchipelagoSection />
        <RedstoneIslandSection />
        <AchievementIslandSection />
        <NetherIslandSection />
        <EndIslandSection
          onSecretClick={unlockEasterEgg}
          easterEggFound={easterEggFound}
        />
      </main>
    </div>
  );
}
