"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Save, CheckCheck, Trash2, FileDown, ImageDown } from "lucide-react";

type Control = {
  icon: LucideIcon;
  mode: string;
  title: string;
  description: string;
  span: string;
};

const controls: Control[] = [
  {
    icon: Save,
    mode: "Automatic",
    title: "Auto-save",
    description:
      "Every message in an active conversation is saved as it arrives, before Snapchat can make it disappear.",
    span: "sm:col-span-2",
  },
  {
    icon: CheckCheck,
    mode: "One action",
    title: "Mass save / unsave",
    description: "Save or unsave a conversation's full history at once.",
    span: "sm:col-span-1",
  },
  {
    icon: Trash2,
    mode: "In bulk",
    title: "Mass delete",
    description: "Clear messages in bulk instead of one at a time.",
    span: "sm:col-span-1",
  },
  {
    icon: ImageDown,
    mode: "In-chat",
    title: "Media saving",
    description: "Pull images and videos straight out of a conversation.",
    span: "sm:col-span-2",
  },
  {
    icon: FileDown,
    mode: "Export",
    title: "Export a conversation",
    description: "Take a full conversation out as a standalone file.",
    span: "sm:col-span-2",
  },
];

export function ControlBank({ id }: { id: string }) {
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
          Message tools
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-foreground-dim"
        >
          Once presence is visible, the rest is handling it — history and
          media, kept or cleared on your terms.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {controls.map((control, i) => (
            <motion.div
              key={control.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.07)" }}
              className={`rounded-lg bg-white/5 p-6 ${control.span}`}
            >
              <div className="flex items-start justify-between gap-4">
                <control.icon
                  className="h-5 w-5 text-signal-reveal"
                  strokeWidth={1.75}
                />
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-foreground-faint">
                  {control.mode}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-medium">{control.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground-dim">
                {control.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-sm text-foreground-faint"
        >
          Also on board for developers: exposed internal state you can log,
          trigger by hand, and inspect through a full execution history, plus
          Escape to close the active chat.
        </motion.p>
      </div>
    </section>
  );
}
