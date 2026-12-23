"use client";

import { motion } from "framer-motion";
import { Flame, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { projects } from "@/data/projects";

export function NetherIslandSection() {
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <section
      id="nether"
      aria-label="Nether Island Featured Project"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-rose-950/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-rose-600/20 via-purple-600/20 to-fuchsia-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-500/40 bg-rose-500/15 px-3.5 py-1 text-xs text-rose-300">
            <Flame className="h-3.5 w-3.5" />
            <span className="font-pixel text-[10px] tracking-widest uppercase">
              07 · Nether Island
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            FEATURED BUILD
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          data-preserve-dark="true"
          className="mc-glass relative overflow-hidden rounded-3xl border border-rose-500/35 bg-gradient-to-br from-[#1b0816]/90 via-[#120718]/95 to-[#090612]/95 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Animated Obsidian Nether Portal */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative flex h-72 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0b0411] p-4 shadow-[0_0_60px_rgba(168,85,247,0.22)]">
                <svg
                  viewBox="0 0 240 240"
                  className="h-full w-full"
                  aria-label="Glowing Nether Portal surrounded by floating dark stone"
                >
                  <rect x="18" y="130" width="24" height="65" fill="#1E1B2E" />
                  <rect x="198" y="115" width="24" height="75" fill="#1E1B2E" />
                  <rect x="52" y="24" width="136" height="176" rx="4" fill="#191326" stroke="#3B2D54" strokeWidth="3" />
                  <rect x="68" y="40" width="104" height="144" fill="#090410" />
                  <rect
                    x="70"
                    y="42"
                    width="100"
                    height="140"
                    fill="url(#netherPortalGrad)"
                    className="animate-portal"
                  />
                  <polygon points="34,196 206,196 176,226 120,236 64,224" fill="#2E1025" />
                  <rect x="30" y="186" width="180" height="12" fill="#881337" />
                  <defs>
                    <linearGradient id="netherPortalGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#A855F7" stopOpacity="0.92" />
                      <stop offset="50%" stopColor="#E11D48" stopOpacity="0.82" />
                      <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.95" />
                    </linearGradient>
                  </defs>
                </svg>

                <span className="animate-ember absolute bottom-12 left-1/3 h-2 w-2 rounded-full bg-fuchsia-400" />
                <span
                  className="animate-ember absolute bottom-16 right-1/3 h-1.5 w-1.5 rounded-full bg-rose-400"
                  style={{ animationDelay: "0.9s" }}
                />
              </div>
            </div>

            {/* Right: Concise Featured Showcase */}
            <div className="lg:col-span-7">
              <h3 className="text-3xl font-extrabold text-white sm:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {featured.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {featured.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="mc-slot rounded-md border-rose-500/25 px-3 py-1 text-xs font-medium text-rose-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-500 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_28px_rgba(225,29,72,0.4)] transition hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mc-slot inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-purple-400/50"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
