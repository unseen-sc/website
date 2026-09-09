"use client";

import { motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";

const notices = [
  {
    tag: "Affiliation",
    body: "Unseen is not affiliated with, endorsed by, or connected to Snap Inc. or Snapchat. Snapchat is a trademark of Snap Inc. This is an independent third-party extension.",
  },
  {
    tag: "Account risk",
    body: "Using Unseen may violate Snapchat's Terms of Service and can result in account suspension or termination. That risk is real and yours to carry — install only if you accept it.",
  },
  {
    tag: "Beta status",
    body: "Unseen is in active development. Expect bugs. It's provided as-is, with no warranty, and we're not liable for data loss, account issues, or other damages from its use.",
  },
];

export function RiskPanel({ id }: { id: string }) {
  return (
    <section id={id} className="relative pb-24 pt-4 sm:pb-28 sm:pt-6">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-lg border p-6 sm:p-8"
          style={{ borderColor: "rgba(242,60,87,0.3)" }}
        >
          <div className="flex items-center gap-2 text-sm font-medium text-signal-alert">
            <TriangleAlert className="h-4 w-4" />
            Before you install
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {notices.map((notice) => (
              <div key={notice.tag}>
                <p className="text-sm font-medium text-foreground">
                  {notice.tag}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-dim">
                  {notice.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
