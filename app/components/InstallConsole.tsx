"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { DOWNLOAD_URL, useLatestVersion } from "../lib/useLatestVersion";

const steps = [
  {
    n: "1",
    title: "Download the extension",
    body: "Grabs the current build directly — the source stays on a private repo, the download doesn't.",
  },
  {
    n: "2",
    title: "Unzip it",
    body: "Anywhere on your computer. Keep the folder — Chrome reads the extension straight from it.",
  },
  {
    n: "3",
    title: "Load it unpacked",
    body: "Chrome → Extensions → enable Developer mode → Load unpacked → select the unzipped folder.",
  },
];

export function InstallConsole({ id }: { id: string }) {
  const version = useLatestVersion();
  const disabled = version.status === "ready" && !version.data.hasDownload;

  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="max-w-md text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl"
          >
            Getting it running
          </motion.h2>
          <p className="text-sm text-foreground-faint">
            Not on the Chrome Web Store
          </p>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-foreground-dim"
        >
          What Unseen does likely isn&apos;t something the Web Store would
          list, so it ships as a direct download instead. Three steps, all
          manual.
        </motion.p>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              <span className="text-3xl font-semibold text-panel-line">
                {step.n}
              </span>
              <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground-dim">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-col items-start gap-4 rounded-lg bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm text-foreground-faint">
              {version.status === "ready"
                ? `Version ${version.data.latest} · released ${new Date(
                    version.data.publishedAt,
                  ).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}`
                : version.status === "error"
                  ? "Version check unavailable"
                  : "Checking latest version···"}
            </p>
            <p className="mt-1 text-sm text-foreground-dim">
              {disabled
                ? "No downloadable build is published right now."
                : "Beta · updated regularly."}
            </p>
          </div>
          <a
            href={disabled ? undefined : DOWNLOAD_URL}
            aria-disabled={disabled}
            className="flex items-center gap-2 rounded-md bg-signal-reveal px-6 py-3 text-sm font-semibold text-[#04141c] transition-transform aria-disabled:pointer-events-none aria-disabled:opacity-40 hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4" />
            Download extension
          </a>
        </motion.div>
      </div>
    </section>
  );
}
