"use client";

import { IslandBiome, ProjectItem } from "@/data/projects";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { motion } from "framer-motion";
import { worldAudio } from "@/lib/sound";

interface ProjectIslandCardProps {
  project: ProjectItem;
  index: number;
}

function BiomeArtwork({
  biome,
  accent,
}: {
  biome: IslandBiome;
  accent: string;
}) {
  return (
    <svg
      viewBox="0 0 280 180"
      className="h-44 w-full transition-transform duration-500 group-hover:scale-105"
      aria-hidden="true"
    >
      <ellipse cx="140" cy="118" rx="88" ry="20" fill={accent} opacity="0.16" />

      <polygon
        points="48,112 232,112 204,148 156,170 112,162 72,138"
        fill={biome === "nether" ? "#2E1025" : "#475569"}
      />
      <polygon
        points="68,112 212,112 184,148 138,166 96,144"
        fill={biome === "nether" ? "#1E091A" : "#334155"}
      />
      <rect
        x="40"
        y="100"
        width="200"
        height="13"
        rx="2"
        fill={
          biome === "nether"
            ? "#9F1239"
            : biome === "futuristic"
              ? "#0F766E"
              : biome === "minimal"
                ? "#34D399"
                : "#10B981"
        }
      />

      {biome === "futuristic" && (
        <g>
          <rect x="86" y="42" width="32" height="58" fill="#1E293B" />
          <rect x="92" y="48" width="20" height="8" fill="#38BDF8" />
          <rect x="92" y="64" width="20" height="8" fill="#38BDF8" />
          <rect x="132" y="28" width="44" height="72" fill="#0F172A" />
          <rect x="148" y="14" width="12" height="14" fill="#38BDF8" />
          <rect x="140" y="40" width="28" height="10" fill="#22D3EE" />
          <rect x="186" y="58" width="24" height="42" fill="#1E293B" />
        </g>
      )}

      {biome === "castle" && (
        <g>
          <rect x="78" y="46" width="28" height="54" fill="#64748B" />
          <rect x="74" y="38" width="10" height="10" fill="#94A3B8" />
          <rect x="100" y="38" width="10" height="10" fill="#94A3B8" />
          <rect x="106" y="60" width="68" height="40" fill="#475569" />
          <rect x="132" y="74" width="16" height="26" fill="#1E293B" />
          <rect x="174" y="46" width="28" height="54" fill="#64748B" />
          <rect x="144" y="36" width="14" height="24" fill="#F59E0B" opacity="0.85" />
        </g>
      )}

      {biome === "laboratory" && (
        <g>
          <rect x="88" y="54" width="104" height="46" fill="#1E293B" />
          <rect x="108" y="36" width="64" height="18" fill="#334155" />
          <rect x="128" y="20" width="24" height="16" fill="#F43F5E" />
          <rect x="102" y="66" width="24" height="18" fill="#FB7185" opacity="0.85" />
          <rect x="154" y="66" width="24" height="18" fill="#38BDF8" opacity="0.85" />
        </g>
      )}

      {biome === "minimal" && (
        <g>
          <rect x="96" y="64" width="88" height="36" fill="#F8FAFC" />
          <rect x="92" y="58" width="96" height="8" fill="#334155" />
          <rect x="114" y="74" width="32" height="20" fill="#0F172A" />
          <rect x="196" y="68" width="8" height="32" fill="#78350F" />
          <rect x="184" y="52" width="32" height="20" fill="#F9A8D4" />
          <rect x="212" y="108" width="12" height="52" fill="#38BDF8" opacity="0.85" />
        </g>
      )}

      {biome === "village" && (
        <g>
          <rect x="68" y="68" width="44" height="32" fill="#B45309" />
          <polygon points="62,68 90,46 118,68" fill="#78350F" />
          <rect x="122" y="58" width="52" height="42" fill="#D97706" />
          <polygon points="116,58 148,34 180,58" fill="#92400E" />
          <rect x="184" y="72" width="34" height="28" fill="#B45309" />
          <polygon points="180,72 201,54 222,72" fill="#78350F" />
        </g>
      )}

      {biome === "nether" && (
        <g>
          <rect x="98" y="30" width="84" height="70" fill="#1E1B4B" />
          <rect x="112" y="42" width="56" height="58" fill="#A855F7" opacity="0.85" />
          <rect x="122" y="50" width="36" height="44" fill="#F43F5E" opacity="0.7" />
        </g>
      )}
    </svg>
  );
}

export function ProjectIslandCard({
  project,
  index,
}: ProjectIslandCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.07 }}
      className={index % 2 === 1 ? "md:translate-y-8" : ""}
    >
      <div className="mc-glass group relative flex h-full w-full flex-col overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-2 hover:border-white/30">
        {/* Project Preview or Screenshot */}
        <div className="relative overflow-hidden rounded-xl border border-white/5 bg-gradient-to-b from-slate-900/50 to-slate-950/85">
          {project.screenshot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.screenshot}
              alt={project.name}
              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <BiomeArtwork biome={project.islandBiome} accent={project.accentColor} />
          )}
        </div>

        {/* Project Name + One-line Description */}
        <div className="mt-4 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white transition-colors group-hover:text-emerald-300">
              {project.name}
            </h3>
            <p className="mt-1.5 line-clamp-1 text-sm text-slate-300">
              {project.description}
            </p>
          </div>

          <div>
            {/* Technology Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/10 bg-slate-900/80 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Live Demo & GitHub Buttons */}
            <div className="mt-4 flex items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => worldAudio.playBlockClick()}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="mc-slot inline-flex flex-1 items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold text-emerald-300">
                  {project.statusLabel ?? "Production App"}
                </span>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => worldAudio.playBlockClick()}
                  className="mc-slot inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
