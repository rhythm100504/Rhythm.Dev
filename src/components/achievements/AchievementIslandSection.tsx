"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Sparkles, GraduationCap } from "lucide-react";
import { achievements, AchievementTier } from "@/data/achievements";

const TIER_STYLES: Record<
  AchievementTier,
  { border: string; badgeBg: string }
> = {
  Task: {
    border: "border-emerald-400/40",
    badgeBg: "bg-emerald-500/15 text-emerald-300",
  },
  Goal: {
    border: "border-sky-400/45",
    badgeBg: "bg-sky-500/15 text-sky-300",
  },
  Challenge: {
    border: "border-amber-400/55",
    badgeBg: "bg-amber-500/20 text-amber-200",
  },
};

const CATEGORY_ICONS = {
  Certification: Award,
  Milestone: Trophy,
  Engineering: Sparkles,
  Education: GraduationCap,
};

export function AchievementIslandSection() {
  return (
    <section
      id="achievements"
      aria-label="Achievement Island Trophy Hall"
      className="relative py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-72 w-4/5 max-w-4xl -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/10 via-amber-400/12 to-sky-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-xs text-amber-300">
            <Award className="h-3.5 w-3.5" />
            <span className="font-pixel text-[10px] tracking-widest uppercase">
              06 · Achievement Island
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            ACHIEVEMENTS
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const tier = TIER_STYLES[item.tier];
            const Icon = CATEGORY_ICONS[item.category];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`mc-glass group relative overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 ${tier.border}`}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-80"
                  style={{ backgroundColor: item.accentColor }}
                />

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="mc-slot flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        boxShadow: `0 0 20px ${item.accentColor}33`,
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: item.accentColor }}
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-slate-400">
                        {item.category} · {item.meta}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${tier.badgeBg}`}
                  >
                    {item.tier}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
