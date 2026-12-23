"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function VoxelCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    setEnabled(true);
    document.documentElement.classList.add("has-voxel-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest("a, button, [role='button'], [data-interactive='true']")
      );
      setHovering(interactive);
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("has-voxel-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
    >
      <div
        className={`relative flex items-center justify-center transition-transform duration-150 ${
          clicking ? "scale-75" : hovering ? "scale-125" : "scale-100"
        }`}
      >
        <div
          className={`h-6 w-6 rotate-45 border transition-colors duration-150 ${
            hovering
              ? "border-emerald-300 bg-emerald-400/15 shadow-[0_0_16px_rgba(52,211,153,0.55)]"
              : "border-white/55 bg-white/5"
          }`}
        />
        <div
          className={`absolute h-1.5 w-1.5 transition-colors ${
            hovering ? "bg-emerald-300" : "bg-white"
          }`}
        />
      </div>
    </div>
  );
}
