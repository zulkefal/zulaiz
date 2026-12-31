"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  CalendarCheckIcon,
  ChatCircleTextIcon,
  ChatsCircleIcon,
  CheckIcon,
  PaperPlaneTiltIcon,
  UserCheckIcon,
} from "@phosphor-icons/react/dist/ssr";

/*
  The hero's moving picture: one lead going through the process, a step at a
  time, then starting over. It shows the steps from How it works, not real
  activity, so it carries no names, numbers or "live" claim.
*/
const steps = [
  { icon: PaperPlaneTiltIcon, title: "Connection request sent", sub: "By hand, from your profile" },
  { icon: UserCheckIcon, title: "Request accepted", sub: "A decision-maker on your list" },
  { icon: ChatCircleTextIcon, title: "Welcome message sent", sub: "Approved by you first" },
  { icon: ChatsCircleIcon, title: "Reply received", sub: "Passed straight to you" },
  { icon: CalendarCheckIcon, title: "Meeting booked", sub: "In your calendar" },
];

const STEP_MS = 1300;
const HOLD_MS = 3200;
const GAP_MS = 700;

export function HeroActivity({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [shown, setShown] = useState(0);

  /* Add a step every STEP_MS; after the last, hold, clear, and go again.
     Runs only while the panel is on screen. */
  useEffect(() => {
    if (reduce || !inView) return;
    const wait = shown === 0 ? GAP_MS : shown < steps.length ? STEP_MS : HOLD_MS;
    const timer = setTimeout(() => setShown((n) => (n >= steps.length ? 0 : n + 1)), wait);
    return () => clearTimeout(timer);
  }, [shown, inView, reduce]);

  const visible = reduce ? steps.length : shown;

  return (
    <div
      ref={ref}
      aria-hidden
      className={`rounded-card border border-line bg-raised/90 p-4 shadow-[0_30px_70px_-30px_hsl(var(--shadow-tint)/0.55)] backdrop-blur-md ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-1">
        <p className="text-xs font-semibold text-text">From request to meeting</p>
        <span className="relative flex size-2">
          <span className="animate-ping-soft absolute inset-0 rounded-full bg-accent" />
          <span className="relative size-2 rounded-full bg-accent" />
        </span>
      </div>

      <ul className="mt-3 grid min-h-[16.5rem] content-start gap-2">
        <AnimatePresence initial={false}>
          {steps.slice(0, visible).map((step, i) => {
            const last = i === steps.length - 1;
            const Icon = step.icon;
            return (
              <motion.li
                key={step.title}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3, delay: (steps.length - i) * 0.04 } }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${
                  last ? "border-accent-line bg-accent-soft" : "border-line bg-surface"
                }`}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                    last ? "bg-accent text-accent-contrast" : "bg-accent-soft text-accent"
                  }`}
                >
                  <Icon weight="duotone" className="size-[1.1rem]" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[0.8rem] font-semibold text-text">{step.title}</span>
                  <span className="block truncate text-[0.7rem] text-subtle">{step.sub}</span>
                </span>
                <CheckIcon weight="bold" className="size-3.5 shrink-0 text-accent" />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {/* How far this lead has got. */}
      <div className="mx-1 mt-3 h-1 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full origin-left rounded-full bg-accent"
          initial={false}
          animate={{ scaleX: visible / steps.length }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
        />
      </div>
    </div>
  );
}
