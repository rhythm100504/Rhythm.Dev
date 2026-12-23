"use client";

import { motion } from "framer-motion";
import { Flame, Briefcase } from "lucide-react";
import { profile } from "@/data/profile";

export function HomeIslandSection() {
  return (
    <section
      id="about"
      aria-label="Home Island About Me"
      className="relative py-24 sm:py-32"
    >
      {/* Sunset Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-96 w-[85%] max-w-4xl -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/12 to-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            <span className="font-pixel text-[10px] tracking-widest uppercase">
              02 · Home Island
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {profile.about.heading}
          </h2>
        </div>

        {/* Main Island Diorama + Concise Intro */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Handcrafted Sunset Home Island Diorama + Voxel Avatar */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="mc-glass relative overflow-hidden rounded-2xl border-amber-400/25 p-5 sm:p-6">
              <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#2b1b3d] via-[#7c342b] to-[#131b2e] p-4 sm:h-80">
                <div className="absolute right-8 top-6 h-16 w-16 rounded-sm bg-amber-300/80 shadow-[0_0_55px_rgba(251,191,36,0.7)]" />

                <svg
                  viewBox="0 0 360 250"
                  className="animate-float-gentle relative z-10 h-full w-full drop-shadow-[0_24px_26px_rgba(0,0,0,0.6)]"
                  aria-label="Cozy floating Minecraft-inspired wooden house island"
                >
                  <g>
                    <rect x="8" y="138" width="66" height="7" fill="#78350F" />
                    <rect x="14" y="132" width="4" height="8" fill="#B45309" />
                    <rect x="34" y="132" width="4" height="8" fill="#B45309" />
                    <rect x="54" y="132" width="4" height="8" fill="#B45309" />
                    <line x1="8" y1="132" x2="74" y2="132" stroke="#D97706" strokeWidth="2" />
                  </g>

                  <polygon points="74,154 286,154 252,202 200,234 148,224 102,190" fill="#475569" />
                  <polygon points="102,154 256,154 222,208 164,224 126,188" fill="#334155" />
                  <rect x="166" y="216" width="24" height="18" fill="#1E293B" />

                  <rect x="66" y="142" width="228" height="16" rx="2" fill="#784B2A" />
                  <rect x="62" y="130" width="236" height="14" rx="2" fill="#10B981" />
                  <rect x="62" y="130" width="236" height="5" fill="#34D399" />

                  <rect x="266" y="138" width="18" height="106" fill="#38BDF8" opacity="0.85" />
                  <rect x="271" y="142" width="5" height="96" fill="#BAE6FD" opacity="0.8" />

                  <rect x="128" y="84" width="84" height="46" fill="#92400E" />
                  <rect x="134" y="90" width="72" height="40" fill="#B45309" />
                  <rect x="142" y="98" width="18" height="16" fill="#FDE68A" />
                  <rect x="184" y="98" width="14" height="16" fill="#FCD34D" />
                  <rect x="164" y="102" width="14" height="28" fill="#451A03" />
                  <polygon points="118,86 170,52 222,86" fill="#78350F" />
                  <polygon points="126,84 170,57 214,84" fill="#A16207" />
                  <rect x="192" y="54" width="12" height="22" fill="#64748B" />

                  <rect x="86" y="104" width="10" height="26" fill="#78350F" />
                  <rect x="74" y="82" width="34" height="26" fill="#16A34A" />
                  <rect x="80" y="70" width="22" height="14" fill="#22C55E" />

                  <rect x="234" y="102" width="9" height="28" fill="#78350F" />
                  <rect x="222" y="80" width="32" height="24" fill="#15803D" />

                  <rect x="98" y="124" width="5" height="6" fill="#F43F5E" />
                  <rect x="108" y="125" width="5" height="5" fill="#FACC15" />
                  <rect x="118" y="124" width="5" height="6" fill="#38BDF8" />

                  <rect x="224" y="125" width="18" height="5" fill="#451A03" />
                  <polygon points="228,125 233,110 238,125" fill="#F97316" />
                  <polygon points="231,125 234,115 237,125" fill="#FDE047" />
                </svg>

                <span className="animate-ember absolute bottom-[44%] left-[64%] h-1.5 w-1.5 rounded-full bg-amber-300" />
                <span
                  className="animate-ember absolute bottom-[44%] left-[66%] h-1 w-1 rounded-full bg-orange-400"
                  style={{ animationDelay: "1.1s" }}
                />

                <div className="animate-waterfall pointer-events-none absolute right-[21%] bottom-0 h-[44%] w-4 opacity-50" />
              </div>

              {/* Character Identity Card Footer */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="mc-slot relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                    style={{ backgroundColor: profile.avatar.palette.skin }}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-3.5"
                      style={{ backgroundColor: profile.avatar.palette.hair }}
                    />
                    <div className="mt-1 flex gap-2.5">
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: profile.avatar.palette.eyes }}
                      />
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: profile.avatar.palette.eyes }}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {profile.name}
                    </h3>
                    <p className="text-xs text-amber-300/90">
                      {profile.role}
                    </p>
                  </div>
                </div>
                <span className="font-pixel rounded border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-300">
                  {profile.avatar.title}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Concise Intro + Experience */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="mc-glass rounded-2xl border-amber-400/25 bg-gradient-to-br from-amber-500/10 via-slate-900/80 to-emerald-500/10 p-6 sm:p-8">
              <span className="font-pixel text-[10px] tracking-widest text-amber-300 uppercase">
                About Me
              </span>
              <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
                {profile.about.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                {profile.about.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="mc-slot rounded-md px-3 py-1.5 text-xs font-semibold text-emerald-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience Card */}
            <div className="mc-glass rounded-2xl border-amber-400/25 bg-gradient-to-br from-slate-900/85 via-slate-900/80 to-amber-500/10 p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 text-amber-300" />
                <span className="font-pixel text-[10px] tracking-widest text-amber-300 uppercase">
                  Experience
                </span>
              </div>

              <div className="space-y-3">
                {profile.about.experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="mc-slot rounded-xl p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-white sm:text-base">
                        {exp.company}
                      </h3>
                      <span className="font-mono-tech rounded border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-amber-300/95">
                      {exp.role}
                    </p>
                    {exp.breakdown && (
                      <p className="mt-1 text-xs text-slate-300">
                        {exp.breakdown}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
