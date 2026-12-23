"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Power } from "lucide-react";
import { experiments } from "@/data/experiments";
import { worldAudio } from "@/lib/sound";

export function RedstoneIslandSection() {
  const [poweredMap, setPoweredMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(experiments.map((e) => [e.id, e.defaultPowered]))
  );

  const activeCount = Object.values(poweredMap).filter(Boolean).length;

  const toggleNode = (id: string) => {
    worldAudio.playBlockClick();
    setPoweredMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    worldAudio.playXpChime();
    const target = activeCount < experiments.length;
    setPoweredMap(Object.fromEntries(experiments.map((e) => [e.id, target])));
  };

  return (
    <section
      id="redstone"
      aria-label="Redstone Island Technical Laboratory"
      className="relative py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-10 h-80 w-80 rounded-full bg-rose-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/10 px-3.5 py-1 text-xs text-rose-300">
              <Zap className="h-3.5 w-3.5" />
              <span className="font-pixel text-[10px] tracking-widest uppercase">
                05 · Redstone Island
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              REDSTONE LAB
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className={`mc-glass flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition ${
              activeCount === experiments.length
                ? "border-rose-400/60 text-rose-200 shadow-[0_0_25px_rgba(244,63,94,0.28)]"
                : "text-slate-200 hover:border-rose-400/40"
            }`}
          >
            <Power
              className={`h-4 w-4 ${
                activeCount > 0 ? "text-rose-400" : "text-slate-500"
              }`}
            />
            <span>
              {activeCount === experiments.length ? "POWER OFF" : "ENERGIZE ALL"}
            </span>
          </button>
        </div>

        {/* Redstone Experiment Nodes */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {experiments.map((exp, idx) => {
            const isPowered = Boolean(poweredMap[exp.id]);
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`mc-glass relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
                  isPowered
                    ? "border-rose-400/50 shadow-[0_0_36px_-10px_rgba(244,63,94,0.35)]"
                    : "border-white/10"
                }`}
              >
                <div
                  className={`mb-4 flex items-center justify-between border-b pb-4 transition-colors ${
                    isPowered ? "border-rose-400/30" : "border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center">
                      <div className="h-7 w-5 rounded-l-sm border border-slate-600 bg-slate-800" />
                      <div
                        className={`h-2 bg-amber-600 transition-all duration-300 ${
                          isPowered ? "w-5" : "w-1"
                        }`}
                      />
                      <div
                        className={`h-7 w-2.5 rounded-r-sm transition-colors duration-300 ${
                          isPowered
                            ? "bg-amber-400 shadow-[0_0_12px_#fbbf24]"
                            : "bg-amber-800"
                        }`}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleNode(exp.id)}
                    aria-pressed={isPowered}
                    className={`mc-slot flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      isPowered
                        ? "border-rose-400/70 text-rose-200"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        isPowered
                          ? "bg-rose-400 shadow-[0_0_10px_#fb7185]"
                          : "bg-slate-600"
                      }`}
                    />
                    <span>{isPowered ? "ON" : "OFF"}</span>
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {exp.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-slate-900/75 px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
