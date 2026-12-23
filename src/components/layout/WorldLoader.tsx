"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STAGE_MESSAGES = [
  "Generating Terrain...",
  "Shaping Floating Islands...",
  "Loading Digital Universe...",
];

export function WorldLoader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round(15 + (elapsed / duration) * 85));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 150);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  const stageIndex = Math.min(
    STAGE_MESSAGES.length - 1,
    Math.floor((progress / 100) * STAGE_MESSAGES.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060b16] px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Loading Digital Universe"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(52,211,153,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.18) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="relative mb-7"
          >
            <svg width="84" height="92" viewBox="0 0 88 96" aria-hidden="true">
              <polygon
                points="44,8 80,26 44,44 8,26"
                fill="#34D399"
                stroke="#A7F3D0"
                strokeWidth="1.5"
              />
              <polygon
                points="8,26 44,44 44,86 8,68"
                fill="#784B2A"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <polygon points="8,26 44,44 44,54 8,36" fill="#10B981" />
              <polygon
                points="80,26 44,44 44,86 80,68"
                fill="#5B371E"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <polygon points="80,26 44,44 44,54 80,36" fill="#059669" />
            </svg>
          </motion.div>

          <h2 className="mb-5 text-lg font-semibold text-slate-100">
            {STAGE_MESSAGES[stageIndex]}
          </h2>

          <div className="mc-slot h-3.5 w-full max-w-xs overflow-hidden rounded-sm p-0.5">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-7 rounded border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-emerald-400/50 hover:text-white"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
