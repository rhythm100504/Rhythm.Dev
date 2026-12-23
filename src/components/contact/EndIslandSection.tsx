"use client";

import { motion } from "framer-motion";
import { Mail, Sparkles, ArrowUpRight, Phone } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/icons/BrandIcons";
import { profile } from "@/data/profile";
import { worldAudio } from "@/lib/sound";

const SOCIAL_ICONS = {
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  phone: Phone,
};

interface EndIslandSectionProps {
  onSecretClick: () => void;
  easterEggFound: boolean;
}

export function EndIslandSection({
  onSecretClick,
  easterEggFound,
}: EndIslandSectionProps) {
  return (
    <footer
      id="contact"
      aria-label="End Island Contact"
      className="relative overflow-hidden pt-24 pb-36 sm:pt-32 sm:pb-40"
    >
      {/* End Dimension Violet Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-4/5 max-w-4xl -translate-x-1/2 rounded-full bg-gradient-to-t from-violet-600/20 via-purple-600/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          data-preserve-dark="true"
          className="mc-glass relative overflow-hidden rounded-3xl border border-violet-400/30 bg-gradient-to-b from-[#130a24]/90 to-[#070411]/95 p-8 text-center sm:p-14"
        >
          {/* End Pillars & Floating End Crystal Artwork */}
          <div className="mx-auto mb-8 flex max-w-xs items-end justify-center gap-8">
            <div className="flex flex-col items-center">
              <div className="animate-float-gentle mb-2 h-5 w-5 rotate-45 border border-fuchsia-300/70 bg-fuchsia-400/30 shadow-[0_0_20px_rgba(232,121,249,0.6)]" />
              <div className="h-14 w-6 rounded-t-sm bg-slate-900 ring-1 ring-violet-500/30" />
            </div>

            <button
              type="button"
              onClick={() => {
                worldAudio.playXpChime();
                onSecretClick();
              }}
              title="Ender Crystal"
              aria-label="Interact with Ender Crystal"
              className="group flex flex-col items-center focus:outline-none"
            >
              <div
                className={`animate-float-slow mb-2 h-8 w-8 rotate-45 border transition duration-300 ${
                  easterEggFound
                    ? "border-emerald-300 bg-emerald-400/40 shadow-[0_0_28px_rgba(52,211,153,0.85)]"
                    : "border-violet-300/80 bg-violet-500/35 shadow-[0_0_28px_rgba(167,139,250,0.65)] group-hover:scale-110"
                }`}
              />
              <div className="h-20 w-9 rounded-t-sm bg-[#120d21] ring-1 ring-violet-400/35" />
            </button>

            <div className="flex flex-col items-center">
              <div className="animate-float-gentle mb-2 h-5 w-5 rotate-45 border border-fuchsia-300/70 bg-fuchsia-400/30 shadow-[0_0_20px_rgba(232,121,249,0.6)]" />
              <div className="h-14 w-6 rounded-t-sm bg-slate-900 ring-1 ring-violet-500/30" />
            </div>
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/10 px-3.5 py-1 text-xs text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-pixel text-[10px] tracking-widest uppercase">
              08 · End Island
            </span>
          </div>

          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {profile.contact.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-slate-300 sm:text-lg">
            {profile.contact.supportingText}
          </p>

          {/* Prominent Mailto Contact CTA */}
          <div className="mt-8 flex justify-center">
            <a
              href={`mailto:${profile.contact.email}?subject=Let's%20Build%20Something%20Extraordinary`}
              onClick={() => worldAudio.playXpChime()}
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-400 px-7 py-4 text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_35px_rgba(167,139,250,0.45)] transition hover:scale-[1.02] hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              <span>{profile.contact.ctaLabel}</span>
            </a>
          </div>

          {/* Social Portals */}
          <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {profile.contact.socials.map((soc) => {
              const Icon = SOCIAL_ICONS[soc.platform];
              return (
                <a
                  key={soc.id}
                  href={soc.href}
                  target={
                    soc.platform === "email" || soc.platform === "phone"
                      ? undefined
                      : "_blank"
                  }
                  rel={
                    soc.platform === "email" || soc.platform === "phone"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="mc-slot group flex items-center justify-between gap-3 rounded-xl p-4 transition hover:-translate-y-1 hover:border-violet-400/50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-violet-300" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">{soc.label}</p>
                      <p className="truncate text-[11px] text-slate-400">
                        {soc.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-violet-300" />
                </a>
              );
            })}
          </div>

          {/* Closing Signature */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="font-pixel text-[11px] tracking-[0.18em] text-violet-300/90">
              {profile.contact.closingLine}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
