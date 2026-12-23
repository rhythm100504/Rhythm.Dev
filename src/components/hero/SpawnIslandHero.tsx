"use client";

import { motion } from "framer-motion";
import { ArrowDown, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { SpawnIslandCanvas } from "@/components/hero/SpawnIslandCanvas";
import { worldAudio } from "@/lib/sound";

export function SpawnIslandHero({ isDay = false }: { isDay?: boolean }) {
  const scrollTo = (id: string) => {
    worldAudio.playBlockClick();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="spawn"
      aria-label="Spawn Island Hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-20 pb-28"
    >
      {/* Interactive 3D Floating Spawn Island */}
      <SpawnIslandCanvas isDay={isDay} />

      {/* Readability radial scrim on the left where typography sits */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0 transition-colors duration-500"
      />
      <div
        aria-hidden="true"
        className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-32 transition-colors duration-500"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Greeting Tag */}
          <div className="mc-glass mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="font-pixel text-[11px] tracking-widest text-emerald-300">
              {profile.greeting}
            </span>
          </div>

          <h1 className="text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.heroDescription}
          </p>

          {/* Action Button */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="voxel-shadow group inline-flex items-center gap-2.5 rounded-lg border border-emerald-300/50 bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-sm font-bold tracking-wide text-slate-950 transition hover:brightness-110 active:translate-y-0.5"
            >
              <Layers className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              <span>EXPLORE PROJECTS</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo("about")}
        className="group absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium tracking-[0.2em] text-slate-300 transition hover:text-emerald-300 sm:bottom-24"
      >
        <span className="font-pixel text-[10px]">SCROLL TO EXPLORE</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-emerald-300" />
      </button>
    </section>
  );
}
