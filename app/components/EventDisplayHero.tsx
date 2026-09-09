"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, MessageCircle } from "lucide-react";
import { GhostMark } from "./GhostMark";
import { DOWNLOAD_URL, useLatestVersion } from "../lib/useLatestVersion";

const CENTER = 400;
const RINGS = [170, 280, 380];

const TRACKS = [
  {
    id: "present",
    color: "var(--color-signal-reveal)",
    d: "M400,400 Q340,230 280,140",
    labelPos: { x: 280, y: 112 },
    anchor: "middle" as const,
    label: "Present",
    endPoint: { x: 280, y: 140 },
    delay: 0.9,
  },
  {
    id: "silenced",
    color: "var(--color-signal-conceal)",
    d: "M400,400 Q460,230 520,140",
    labelPos: { x: 520, y: 112 },
    anchor: "middle" as const,
    label: "Read receipt off",
    endPoint: { x: 520, y: 140 },
    delay: 1.15,
  },
  {
    id: "peek",
    color: "var(--color-signal-alert)",
    d: "M400,400 Q245,540 315,635",
    labelPos: { x: 315, y: 662 },
    anchor: "middle" as const,
    label: "Peek noticed",
    endPoint: { x: 315, y: 635 },
    delay: 1.4,
  },
];

export function EventDisplayHero() {
  const version = useLatestVersion();

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="dither-field absolute inset-0" aria-hidden="true" />

      {/* Ring system */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[130vw] max-w-[1000px] -translate-x-1/2 -translate-y-1/2 sm:w-[90vw]">
        <svg
          viewBox="0 0 800 800"
          className="h-full w-full"
          aria-hidden="true"
        >
          {RINGS.map((r) => (
            <circle
              key={r}
              cx={CENTER}
              cy={CENTER}
              r={r}
              fill="none"
              stroke="rgba(244,244,242,0.07)"
              strokeWidth={1}
            />
          ))}

          {/* Radiating tracks read as clutter at narrow widths where the rings sit
              closer to the text column; the full readout is a sm+ embellishment. */}
          {TRACKS.map((track) => (
            <g key={track.id} className="max-sm:hidden">
              <motion.path
                d={track.d}
                fill="none"
                stroke={track.color}
                strokeWidth={1.5}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.9, delay: track.delay, ease: "circOut" }}
              />
              <motion.circle
                cx={track.endPoint.x}
                cy={track.endPoint.y}
                r={4}
                fill={track.color}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: track.delay + 0.8, duration: 0.3 }}
                style={{ transformOrigin: `${track.endPoint.x}px ${track.endPoint.y}px` }}
              />
              <motion.text
                x={track.labelPos.x}
                y={track.labelPos.y}
                fill={track.color}
                fillOpacity={0.85}
                fontSize={14}
                fontFamily="var(--font-display)"
                fontWeight={500}
                textAnchor={track.anchor}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: track.delay + 0.9, duration: 0.4 }}
              >
                {track.label}
              </motion.text>
            </g>
          ))}

          {/* Center node */}
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r={50}
            fill="none"
            stroke="var(--color-signal-reveal)"
            strokeWidth={1.5}
            initial={{ opacity: 0.6, scale: 0.9 }}
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />
        </svg>
      </div>

      {/* Legibility scrim: occludes the rings behind the text column without a hard edge */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[88vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse, var(--background) 0%, var(--background) 50%, transparent 78%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 bg-background px-4 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
        >
          <GhostMark className="h-11 w-11 shrink-0 sm:h-14 sm:w-14 md:h-16 md:w-16" />
          Unseen
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-dim sm:text-xl"
        >
          A browser extension that shows you the presence and read-receipt
          signals Snapchat doesn&apos;t, and stops the ones it doesn&apos;t
          need from you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 w-full max-w-md rounded-lg border border-panel-line bg-panel/80 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 border-b border-panel-line px-5 py-3 text-xs text-foreground-faint">
            <span>
              Version{" "}
              <span className="font-data text-foreground-dim">
                {version.status === "ready" ? version.data.latest : "···"}
              </span>
            </span>
            <span>For Chrome, installed manually</span>
          </div>
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
            <a
              href={
                version.status === "ready" && !version.data.hasDownload
                  ? undefined
                  : DOWNLOAD_URL
              }
              aria-disabled={version.status === "ready" && !version.data.hasDownload}
              className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-md bg-signal-reveal px-6 py-3 text-sm font-semibold text-[#04141c] transition-transform aria-disabled:pointer-events-none aria-disabled:opacity-40 hover:-translate-y-0.5"
            >
              Download extension
            </a>
            <a
              href="#install"
              className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm text-foreground-dim underline decoration-panel-line underline-offset-4 hover:text-foreground"
            >
              Install steps
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex items-center gap-4 text-sm text-foreground-faint"
        >
          <a
            href="https://lix.qa/dc"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-signal-reveal"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Discord
          </a>
          <span className="text-panel-line">·</span>
          <a
            href="mailto:dev@lixqa.cc"
            className="flex items-center gap-1.5 hover:text-signal-reveal"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
