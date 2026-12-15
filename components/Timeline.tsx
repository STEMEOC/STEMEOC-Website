"use client";

import { motion, type Variants } from "motion/react";

const COLORS = ["bg-green", "bg-orange", "bg-red", "bg-blue"];
const TEXT_COLORS = ["text-green", "text-orange", "text-red", "text-[#5aa9e6]"];
const EASE = [0.22, 1, 0.36, 1] as const;
const STEP = 0.35;

const line: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.4 + STEP * 4, ease: EASE } },
};
const pill: Variants = {
  hidden: { scale: 0, opacity: 0 },
  shown: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.2 + i * STEP * 0.7, type: "spring", stiffness: 260, damping: 16 },
  }),
};
const text: Variants = {
  hidden: { y: 24, opacity: 0 },
  shown: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.35 + i * STEP * 0.7, duration: 0.7, ease: EASE },
  }),
};

// milestones
export function Timeline({ items }: { items: readonly { year: string; title: string; body: string }[] }) {
  return (
    <motion.ol
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      className="relative grid gap-10 rounded-[1.5rem] bg-navy px-6 py-10 text-white sm:grid-cols-2 md:px-10 md:py-14 lg:grid-cols-5 lg:gap-8"
    >
      <motion.span
        aria-hidden
        variants={line}
        className="absolute left-10 right-10 top-[8.2rem] hidden h-px origin-left bg-white/30 lg:block"
      />
      {items.map((item, i) => (
        <li key={item.year + item.title} className="relative">
          <motion.p custom={i} variants={text} className={`font-display text-5xl font-bold leading-none md:text-6xl ${TEXT_COLORS[i % 4]}`}>
            {item.year}
          </motion.p>
          <motion.span
            aria-hidden
            custom={i}
            variants={pill}
            className={`mt-5 hidden size-3.5 rounded-full ring-4 ring-navy lg:block ${COLORS[i % 4]}`}
          />
          <motion.div custom={i} variants={text}>
            <h3 className="mt-5 font-body text-lg font-bold leading-snug md:text-xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75 md:text-base">{item.body}</p>
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}
