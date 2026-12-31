"use client";

import { motion, useReducedMotion } from "motion/react";

/*
  The brand name across the full width of the footer. Sized in container
  units so it always spans the column, and each letter rises in turn the
  first time the footer scrolls into view. Decorative: the logo above already
  names the site, so this is hidden from screen readers.
*/
export function FooterWordmark({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="@container mt-12 select-none">
      <motion.p
        className="flex justify-between overflow-hidden text-[27cqw] font-black uppercase leading-[0.8] text-accent"
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.07 }}
      >
        {text.split("").map((letter, i) => (
          <motion.span
            key={i}
            className="inline-block pb-[0.06em]"
            variants={{
              hidden: { y: "105%", opacity: 0 },
              shown: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
