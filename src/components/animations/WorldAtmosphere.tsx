"use client";

import { worldStops } from "@/data/worlds";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type LightingMode = "auto" | "day" | "night";

interface WorldAtmosphereProps {
  activeIndex: number;
  lightingMode: LightingMode;
  scrollProgress: number;
}

const PARTICLES = [
  { left: "8%", top: "18%", size: 6, delay: "0s", dur: "7s" },
  { left: "18%", top: "72%", size: 8, delay: "1.2s", dur: "9s" },
  { left: "29%", top: "32%", size: 5, delay: "0.5s", dur: "6.5s" },
  { left: "44%", top: "82%", size: 7, delay: "2.1s", dur: "8s" },
  { left: "58%", top: "24%", size: 6, delay: "0.9s", dur: "7.5s" },
  { left: "71%", top: "64%", size: 9, delay: "1.7s", dur: "10s" },
  { left: "84%", top: "28%", size: 5, delay: "0.3s", dur: "6.8s" },
  { left: "91%", top: "78%", size: 7, delay: "2.4s", dur: "8.4s" },
];

export function WorldAtmosphere({
  activeIndex,
  lightingMode,
  scrollProgress,
}: WorldAtmosphereProps) {
  const reducedMotion = useReducedMotion();
  const currentWorld = worldStops[activeIndex] ?? worldStops[0];

  const isDay = lightingMode === "day";

  const skyFrom = isDay
    ? "#1E78D6"
    : lightingMode === "night"
      ? "#040612"
      : currentWorld.skyFrom;
  const skyTo = isDay
    ? "#7CC6FA"
    : lightingMode === "night"
      ? "#0F172A"
      : currentWorld.skyTo;
  const skyBottom = isDay ? "#D8F0FF" : "#050914";

  const showStars =
    !isDay && (lightingMode === "night" || (lightingMode === "auto" && activeIndex >= 3));
  const celestialSun =
    isDay || (lightingMode === "auto" && activeIndex <= 2);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: `radial-gradient(circle at 75% 18%, ${currentWorld.accentColor}${isDay ? "18" : "22"} 0%, transparent 45%), linear-gradient(180deg, ${skyFrom} 0%, ${skyTo} 58%, ${skyBottom} 100%)`,
      }}
    >
      {/* Starfield layer for twilight / Nether / End */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: showStars ? 0.72 : isDay ? 0 : 0.14,
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 14% 22%, #fff, transparent), radial-gradient(1.5px 1.5px at 38% 12%, #a5f3fc, transparent), radial-gradient(2px 2px at 66% 18%, #fde68a, transparent), radial-gradient(1.5px 1.5px at 84% 34%, #e9d5ff, transparent), radial-gradient(1px 1px at 24% 48%, #fff, transparent), radial-gradient(1.5px 1.5px at 52% 41%, #fff, transparent), radial-gradient(2px 2px at 92% 14%, #c4b5fd, transparent)",
          backgroundSize: "340px 260px",
        }}
      />

      {/* Square Minecraft-inspired celestial Sun / Moon */}
      <div
        className="absolute right-[8%] top-[10%] transition-all duration-1000"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(0, ${scrollProgress * 60}px, 0)`,
        }}
      >
        <div
          className={`h-16 w-16 rounded-sm transition-all duration-1000 sm:h-20 sm:w-20 ${
            celestialSun
              ? "bg-amber-200 shadow-[0_0_75px_rgba(253,224,71,0.55)]"
              : "bg-slate-200 shadow-[0_0_55px_rgba(192,132,252,0.4)]"
          }`}
        />
      </div>

      {/* Layered drifting voxel clouds */}
      <div
        className={`animate-cloud-drift absolute inset-x-0 top-[14%] transition-opacity duration-700 ${
          isDay ? "opacity-85" : "opacity-35"
        }`}
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(0, ${-scrollProgress * 120}px, 0)`,
        }}
      >
        <div className="mx-auto flex max-w-6xl justify-between px-10">
          <div className="flex flex-col items-start">
            <div className="h-4 w-28 bg-white/40 backdrop-blur-sm" />
            <div className="ml-6 h-3 w-40 bg-white/25" />
          </div>
          <div className="hidden flex-col items-end sm:flex">
            <div className="h-4 w-36 bg-white/35" />
            <div className="mr-8 h-3 w-24 bg-white/20" />
          </div>
        </div>
      </div>

      {/* Distant parallax voxel mountain silhouettes */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-40 w-full opacity-25 sm:h-56"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(0, ${(1 - scrollProgress) * 24}px, 0)`,
        }}
      >
        <path
          d="M0,240 L0,160 L90,160 L90,120 L180,120 L180,95 L260,95 L260,140 L370,140 L370,70 L470,70 L470,115 L590,115 L590,150 L720,150 L720,85 L840,85 L840,125 L980,125 L980,60 L1100,60 L1100,110 L1240,110 L1240,145 L1340,145 L1340,100 L1440,100 L1440,240 Z"
          fill={isDay ? "#4A87B8" : "#050814"}
        />
      </svg>

      {/* Ambient floating cubic particles */}
      {!reducedMotion &&
        PARTICLES.map((p, i) => (
          <span
            key={i}
            className="animate-float-slow absolute rounded-[2px] border border-white/20 transition-colors duration-700"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: `${currentWorld.accentColor}44`,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
    </div>
  );
}
