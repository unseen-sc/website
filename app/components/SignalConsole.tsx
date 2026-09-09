"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type SignalEntry = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function SignalConsole({
  id,
  heading,
  intro,
  color,
  entries,
}: {
  id: string;
  heading: string;
  intro: string;
  color: "reveal" | "conceal";
  entries: SignalEntry[];
}) {
  const colorVar =
    color === "reveal" ? "var(--color-signal-reveal)" : "var(--color-signal-conceal)";

  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-md text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl"
        >
          {heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-foreground-dim"
        >
          {intro}
        </motion.p>

        <ul className="mt-12 flex flex-col divide-y divide-panel-line/60">
          {entries.map((entry, i) => (
            <motion.li
              key={entry.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="flex items-start gap-4 py-5"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                style={{ background: `color-mix(in srgb, ${colorVar} 15%, transparent)` }}
              >
                <entry.icon
                  className="h-4.5 w-4.5"
                  style={{ color: colorVar }}
                  strokeWidth={1.75}
                />
              </span>
              <div className="flex-1 pt-1">
                <h3 className="text-base font-medium">{entry.title}</h3>
                <p className="mt-1 max-w-lg text-sm leading-relaxed text-foreground-dim">
                  {entry.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
