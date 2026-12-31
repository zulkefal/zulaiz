"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/*
  Counts a figure up from zero the first time it scrolls into view. Takes the
  figure as written ("1,000+", "All 300", "4.8", "Up to 30%") and animates only
  the number inside it, keeping the words and symbols around it. The server
  renders the final figure, so it is correct without JavaScript and for
  crawlers; the count only replaces the text once the page is running.
*/
const pattern = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = value.match(pattern);

  const prefix = match?.[1] ?? "";
  const raw = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const target = Number(raw.replace(/,/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const grouped = raw.includes(",");

  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouped,
    })}${suffix}`;

  /* Start from zero if the figure is still off screen when the page loads. */
  useEffect(() => {
    if (!match || reduce || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    if (box.top > window.innerHeight) ref.current.textContent = format(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!match || reduce || !inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        node.textContent = format(n);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return <span ref={ref}>{value}</span>;
}
