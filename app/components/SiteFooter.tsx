import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { GhostMark } from "./GhostMark";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-panel-line py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <GhostMark className="h-6 w-6 text-foreground-faint" />
          <div>
            <p className="text-sm font-medium">Unseen</p>
            <p className="text-xs text-foreground-faint">Lixqa Development</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground-faint">
          <a
            href="https://lix.qa/dc"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-signal-reveal"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Discord
          </a>
          <a
            href="mailto:dev@lixqa.cc"
            className="flex items-center gap-1.5 hover:text-signal-reveal"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <Link href="/privacy" className="hover:text-signal-reveal">
            Privacy &amp; Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
