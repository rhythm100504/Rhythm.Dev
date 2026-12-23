"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Hammer, ArrowRight, Layers } from "lucide-react";
import { skills, SkillCategory, SkillItem } from "@/data/skills";
import { worldAudio } from "@/lib/sound";

const CATEGORIES: ("All" | SkillCategory)[] = [
  "All",
  "Languages",
  "Frontend & Mobile",
  "Backend & APIs",
  "Cloud & Tools",
];

export function CraftingIslandSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(skills[0]);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const inspected = hoveredSkill ?? selectedSkill;

  return (
    <section
      id="skills"
      aria-label="Crafting Island Skills Inventory"
      className="relative py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-3.5 py-1 text-xs text-sky-300">
              <Hammer className="h-3.5 w-3.5" />
              <span className="font-pixel text-[10px] tracking-widest uppercase">
                03 · Crafting Island
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              TECH INVENTORY
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  worldAudio.playBlockClick();
                  setActiveCategory(cat);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "border border-sky-400/60 bg-sky-500/20 text-sky-200 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                    : "mc-slot text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Crafting Interface Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mc-glass grid grid-cols-1 gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-12"
        >
          {/* Left: Minecraft Inventory Slots (Icons + Names only) */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-pixel text-xs text-slate-300">
                INVENTORY ({visibleSkills.length})
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {visibleSkills.map((skill) => {
                const isSelected = selectedSkill.id === skill.id;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      worldAudio.playBlockClick();
                      setSelectedSkill(skill);
                    }}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`mc-slot group relative flex flex-col items-center justify-center rounded-xl p-4 text-center transition-all duration-200 hover:-translate-y-1 ${
                      isSelected
                        ? "mc-slot-active border-emerald-400/65"
                        : "hover:border-white/30"
                    }`}
                  >
                    <span
                      className="font-pixel mb-2.5 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-xs font-bold text-slate-950 shadow-inner transition-transform group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${skill.accentColor}, #e2e8f0)`,
                        boxShadow: `0 0 18px ${skill.accentColor}44`,
                      }}
                    >
                      {skill.shortCode}
                    </span>
                    <h3 className="text-sm font-bold text-white">{skill.name}</h3>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Compact Crafting Bench */}
          <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-slate-950/65 p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-pixel text-[11px] text-amber-300">
                CRAFTING BENCH
              </span>
              <span className="rounded-md border border-white/10 bg-slate-900 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                {inspected.category}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/70 p-4">
              <div className="grid grid-cols-3 gap-2">
                {inspected.craftRecipe.map((ing, i) => (
                  <div
                    key={i}
                    className="mc-slot flex h-14 w-16 flex-col items-center justify-center rounded-md p-1.5 text-center"
                  >
                    <Layers className="mb-1 h-3.5 w-3.5 text-slate-400" />
                    <span className="text-[9px] leading-tight font-medium text-slate-200">
                      {ing}
                    </span>
                  </div>
                ))}
              </div>

              <ArrowRight className="h-5 w-5 shrink-0 text-emerald-400" />

              <div
                className="mc-slot flex h-16 w-16 flex-col items-center justify-center rounded-lg border"
                style={{
                  borderColor: inspected.accentColor,
                  boxShadow: `0 0 22px ${inspected.accentColor}44`,
                }}
              >
                <span
                  className="font-pixel text-sm font-bold"
                  style={{ color: inspected.accentColor }}
                >
                  {inspected.shortCode}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/70 px-4 py-3">
              <h3 className="text-lg font-bold text-white">{inspected.name}</h3>
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: inspected.accentColor }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
