"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";

/*
  Sits on the bg-sunken band of How it works; the last step masks the rail
  with that colour.

  Numbered steps on a rail that fills as you scroll past them. Each number
  lights up once its step reaches the middle of the screen, so the list reads
  as a sequence you are moving through.
*/
type Step = { title: string; body: string };

function StepItem({
  step,
  index,
  first,
  last,
}: {
  step: Step;
  index: number;
  first: boolean;
  last: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduce = useReducedMotion();
  const on = reached || reduce;

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative grid grid-cols-[3rem_1fr] gap-5 py-7 ${first ? "lg:pt-0" : ""}`}
    >
      {/* Hides the rail below the last number. Matches the section's band. */}
      {last ? <span aria-hidden className="absolute bottom-0 left-0 top-[3.25rem] w-12 bg-sunken" /> : null}
      <span
        aria-hidden
        className={`relative z-10 grid size-12 place-items-center rounded-full border font-mono text-sm tabular-nums transition-[background-color,border-color,color,box-shadow,scale] duration-500 ease-[var(--ease-out-soft)] ${
          on
            ? "scale-100 border-accent bg-accent text-accent-contrast shadow-[0_0_0_6px_var(--accent-soft)]"
            : "scale-90 border-line-strong bg-sunken text-subtle"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="pt-2.5">
        <h3 className="text-xl font-semibold">{step.title}</h3>
        <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-muted">{step.body}</p>
      </div>
    </motion.li>
  );
}

export function StepsRail({ steps, className = "" }: { steps: Step[]; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <ol ref={ref} className={`relative ${className}`}>
      {/* The rail runs through the centre of the number circles. */}
      <span aria-hidden className="absolute bottom-0 left-6 top-[3.25rem] w-px -translate-x-1/2 bg-line-strong lg:top-6" />
      <motion.span
        aria-hidden
        style={{ scaleY: fill }}
        className="absolute bottom-0 left-6 top-[3.25rem] w-0.5 origin-top -translate-x-1/2 rounded-full bg-accent lg:top-6"
      />
      {steps.map((step, i) => (
        <StepItem key={step.title} step={step} index={i} first={i === 0} last={i === steps.length - 1} />
      ))}
    </ol>
  );
}
