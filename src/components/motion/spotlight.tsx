"use client";

import type { ReactNode } from "react";

/*
  A soft light that follows the pointer across a card. The position is
  written to CSS variables on the wrapper, so nothing re-renders. Touch
  screens never hover, so they simply see the card.
*/
export function Spotlight({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`group/spot relative ${className}`}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
      }}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in oklab, var(--accent) 14%, transparent), transparent 65%)",
        }}
      />
    </div>
  );
}
