"use client";

import {
  Eye,
  MessageCircle,
  Users,
  Bell,
  Lock,
  EyeOff,
  CheckCheck,
  Camera,
  Zap,
  MonitorSmartphone,
  ShieldOff,
  Layers,
} from "lucide-react";
import { EventDisplayHero } from "./components/EventDisplayHero";
import { SignalConsole, type SignalEntry } from "./components/SignalConsole";
import { ControlBank } from "./components/ControlBank";
import { RiskPanel } from "./components/RiskPanel";
import { InstallConsole } from "./components/InstallConsole";
import { SiteFooter } from "./components/SiteFooter";

const revealed: SignalEntry[] = [
  {
    icon: Eye,
    title: "Peeking",
    description:
      "Half-swipe a conversation in your chat list to preview it — its view, typing, and presence signals held off for that one visit. A normal tap still opens it as usual.",
  },
  {
    icon: MessageCircle,
    title: "Typing, live",
    description:
      "See the moment someone starts typing back, in real time — not after Snapchat's own client decides to show you.",
  },
  {
    icon: Users,
    title: "Presence & activity",
    description:
      "Online, away, and join/leave activity for a conversation, surfaced as it happens.",
  },
  {
    icon: Bell,
    title: "Inline indicators",
    description:
      "A quiet visual cue right in your chat list for who's peeking and who's present — no need to open anything.",
  },
];

const concealed: SignalEntry[] = [
  {
    icon: Lock,
    title: "Typing indicators",
    description:
      "Stop your own typing indicator from being sent, conversation by conversation.",
  },
  {
    icon: EyeOff,
    title: "Snap views",
    description: "Stop reporting that you opened someone's snap.",
  },
  {
    icon: CheckCheck,
    title: "Read receipts",
    description: "Stop reporting that you've seen a message in a chat.",
  },
  {
    icon: Camera,
    title: "Screenshots",
    description:
      "Take a screenshot without triggering Snapchat's screenshot detection.",
  },
  {
    icon: Zap,
    title: "Always present",
    description: "Stay marked online and active, even when you're not.",
  },
  {
    icon: MonitorSmartphone,
    title: "Bitmoji presence",
    description:
      "Show your Bitmoji as active on a different platform than you're really on — or hide it from the chat list entirely.",
  },
  {
    icon: ShieldOff,
    title: "Blocked telemetry",
    description:
      "Block Snapchat's own analytics, error-tracking, and story-view-tracking calls before they leave your browser.",
  },
  {
    icon: Layers,
    title: "Multiple tabs",
    description:
      "Keep more than one Snapchat tab open at once — normally blocked.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <EventDisplayHero />

      <SignalConsole
        id="reveals"
        heading="What it reveals"
        intro="Snapchat's web client already knows who's peeking, typing, and present — it just doesn't show you. Unseen reads that state directly."
        color="reveal"
        entries={revealed}
      />

      <SignalConsole
        id="conceals"
        heading="What it silences"
        intro="The same interception runs in reverse: stop your own activity from being reported back, signal by signal."
        color="conceal"
        entries={concealed}
      />

      <ControlBank id="messages" />

      <InstallConsole id="install" />

      <RiskPanel id="risk" />

      <SiteFooter />
    </div>
  );
}
