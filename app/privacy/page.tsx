import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy & Terms — Unseen",
  description:
    "What unseen.cv collects, what the Unseen extension reports to its API, and the terms under which the extension is provided.",
};

const eventFields = [
  {
    field: "installId",
    detail:
      "A random identifier generated on install. Not your Snapchat username or ID.",
  },
  {
    field: "token",
    detail:
      "Present only if you hold a license — links events to that license, not to you personally.",
  },
  {
    field: "event / properties",
    detail:
      "A feature name and a small set of properties, e.g. which setting was toggled and whether it's on. Never message text, snap content, or chat contents.",
  },
  {
    field: "occurredAt",
    detail: "When the event happened, on your device's clock.",
  },
  {
    field: "ip",
    detail: "Recorded by the server for every request, as most APIs do.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-foreground-faint hover:text-signal-reveal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </Link>

        <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
          Privacy &amp; Terms
        </h1>
        <p className="mt-3 text-sm text-foreground-faint">
          Last updated Sep 9, 2026 · not legal advice, just a plain account
          of what happens
        </p>

        <div className="mt-14 flex flex-col gap-14">
          <section>
            <h2 className="text-xl font-medium">This website</h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-foreground-dim">
              unseen.cv is a static site. It sets no cookies and runs no
              analytics of its own — the only outside call it makes is to
              check the latest extension version and to hand off the
              download. Standard web-hosting logs may still exist at the
              hosting layer (GitHub Pages), outside our control; see{" "}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-panel-line underline-offset-4 hover:text-foreground"
              >
                GitHub&apos;s own privacy statement
              </a>{" "}
              for that.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium">
              The extension, once installed
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-foreground-dim">
              The extension sends small, anonymous usage events to our API
              (<code className="font-data text-foreground">
                api.unseen.cv
              </code>
              ) so we can tell which features are used and catch what&apos;s
              broken. Each event carries:
            </p>

            <dl className="mt-6 flex flex-col gap-4 border-t border-panel-line pt-6">
              {eventFields.map((row) => (
                <div
                  key={row.field}
                  className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="font-data text-xs text-signal-reveal">
                    {row.field}
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground-dim">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-foreground-dim">
              We don&apos;t collect message content, snap content, your
              Snapchat credentials, or your contacts — the modules that touch
              those (auto-save, exports, media saving) keep that data on your
              own device. We don&apos;t sell usage data. If you&apos;d like
              more detail or want your data removed, email{" "}
              <a
                href="mailto:dev@lixqa.cc"
                className="underline decoration-panel-line underline-offset-4 hover:text-foreground"
              >
                dev@lixqa.cc
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium">Terms</h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-foreground-dim">
              Unseen is not affiliated with, endorsed by, or connected to
              Snap Inc. or Snapchat, which remains Snap Inc.&apos;s
              trademark. It&apos;s an independent, beta-stage tool provided
              as-is, with no warranty — expect occasional bugs, and know
              we&apos;re not liable for data loss or account issues arising
              from its use. Using it may violate Snapchat&apos;s own Terms
              of Service and risk account action; that trade-off is real,
              and it&apos;s yours to make.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium">Questions</h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-foreground-dim">
              Reach out on{" "}
              <a
                href="https://lix.qa/dc"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-panel-line underline-offset-4 hover:text-foreground"
              >
                Discord
              </a>{" "}
              or by email at{" "}
              <a
                href="mailto:dev@lixqa.cc"
                className="underline decoration-panel-line underline-offset-4 hover:text-foreground"
              >
                dev@lixqa.cc
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
