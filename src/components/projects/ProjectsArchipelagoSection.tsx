"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import { projects, ProjectCategory } from "@/data/projects";
import { ProjectIslandCard } from "@/components/projects/ProjectIslandCard";
import { worldAudio } from "@/lib/sound";

const PROJECT_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Mobile App",
  "Mobility",
  "Website",
];

export function ProjectsArchipelagoSection() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      aria-label="Creative Islands Projects Archipelago"
      className="relative py-24 sm:py-32"
    >
      {/* Subtle Sky Archipelago Connecting Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-5xl rounded-full bg-gradient-to-r from-sky-500/10 via-emerald-500/10 to-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1 text-xs text-cyan-300">
              <Compass className="h-3.5 w-3.5" />
              <span className="font-pixel text-[10px] tracking-widest uppercase">
                04 · Creative Islands
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              THE CREATIVE ISLANDS
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  worldAudio.playBlockClick();
                  setFilter(cat);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? "border border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                    : "mc-slot text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Archipelago Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:pb-10 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectIslandCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
