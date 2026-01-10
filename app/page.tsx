"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Eye,
  MessageSquare,
  Lock,
  Save,
  Image as ImageIcon,
  Users,
  Zap,
  Shield,
  Activity,
  ArrowRight,
  Mail,
  MessageCircle,
  Code,
} from "lucide-react";

const features = [
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Presence Detection",
    description:
      "Real-time detection of when users are peeking, present, or typing in conversations. Get instant notifications about activity.",
    color: "#0eadff",
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Message Management",
    description:
      "Auto-save messages, mass save/unsave, and mass delete. Take full control of your message history.",
    color: "#39ca8e",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Privacy Controls",
    description:
      "Prevent typing indicators, allow screenshots without detection, always appear present, and customize Bitmoji presence.",
    color: "#f23c57",
  },
  {
    icon: <Save className="w-6 h-6" />,
    title: "Auto-Save Messages",
    description:
      "Automatically save all messages in active conversations. Never lose important conversations again.",
    color: "#39ca8e",
  },
  {
    icon: <ImageIcon className="w-6 h-6" />,
    title: "Media Saving",
    description:
      "Easily save images and videos directly from conversations with enhanced media saving capabilities.",
    color: "#0eadff",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Presence Visuals",
    description:
      "Visual indicators show when someone is peeking (👀) or present (green dot) in your conversations.",
    color: "#0eadff",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Always Present",
    description:
      "Never appear away. Stay online and present even when you're not actively using Snapchat.",
    color: "#39ca8e",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Activity Logging",
    description:
      "Comprehensive logging of all presence events, typing indicators, and conversation activity.",
    color: "#f23c57",
  },
];

// Floating Orbs - keeping these as user likes them
const FloatingOrb = ({
  color,
  size,
  delay,
  duration,
  x,
  y,
}: {
  color: string;
  size: number;
  delay: number;
  duration: number;
  x: number;
  y: number;
}) => {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-20"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent)`,
        left: `${x}%`,
        top: `${y}%`,
      }}
      animate={{
        x: [0, 50, -50, 0],
        y: [0, -30, 30, 0],
        scale: [1, 1.2, 0.8, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
  color,
  delay,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  delay: number;
  index: number;
}) => {
  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay,
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 h-full"
        whileHover={{
          y: -4,
          borderColor: color,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {/* Simple icon container */}
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
          style={{
            backgroundColor: `${color}15`,
            color: color,
          }}
        >
          {icon}
        </div>

        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </motion.div>
    </motion.div>
  );
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#131313] relative overflow-hidden"
    >
      {/* Animated Background - keeping grid and orbs */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating Orbs - user likes these */}
        <FloatingOrb
          color="#0eadff"
          size={400}
          delay={0}
          duration={20}
          x={10}
          y={20}
        />
        <FloatingOrb
          color="#39ca8e"
          size={300}
          delay={5}
          duration={25}
          x={80}
          y={60}
        />
        <FloatingOrb
          color="#f23c57"
          size={350}
          delay={10}
          duration={30}
          x={50}
          y={80}
        />

        {/* Animated Grid - user likes this */}
        <motion.div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14, 173, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14, 173, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0% 0%", "50px 50px"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Hero Section - simplified */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 sm:py-32 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Ghost Icon */}
            <motion.div
              className="inline-block mb-6"
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
            >
              <span className="text-8xl sm:text-9xl">👻</span>
            </motion.div>

            {/* Title with Beta Badge */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-4">
                Unseen
              </h1>
              <div className="flex items-center justify-center gap-3">
                <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-400 text-xs font-medium backdrop-blur-sm">
                  BETA
                </span>
                <span className="text-white/40 text-sm">In Development</span>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className="text-xl sm:text-2xl md:text-3xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              A powerful browser extension that enhances your Snapchat
              experience with advanced features
            </motion.p>

            {/* Contact Info - Subtle */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span className="text-white/40">
                Interested in source code or features?
              </span>
              <a
                href="https://lix.qa/dc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0eadff] hover:text-[#39ca8e] transition-colors hover:underline flex items-center gap-1"
              >
                <MessageCircle className="w-4 h-4" />
                Discord
              </a>
              <span className="text-white/20">•</span>
              <a
                href="mailto:dev@lixqa.cc"
                className="text-[#0eadff] hover:text-[#39ca8e] transition-colors hover:underline flex items-center gap-1"
              >
                <Mail className="w-4 h-4" />
                dev@lixqa.cc
              </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
                <motion.div
                  className="w-1 h-3 bg-white/40 rounded-full mt-2"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section - simplified */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Unseen enhances your Snapchat experience with advanced
              capabilities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                delay={index * 0.05}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features Section - simplified with parallax */}
      <section className="relative py-32">
        <motion.div style={{ y }} className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                icon: <Eye className="w-6 h-6" />,
                title: "Presence Detection",
                description:
                  "Get real-time insights into conversation activity with advanced presence detection.",
                color: "#0eadff",
                features: [
                  "Detect when users are peeking at conversations",
                  "Monitor typing indicators in real-time",
                  "Track when users join or leave conversations",
                  "Visual indicators for peeking and presence",
                ],
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Privacy Controls",
                description:
                  "Take control of your privacy with powerful customization options.",
                color: "#f23c57",
                features: [
                  "Prevent typing indicators from being sent",
                  "Take screenshots without detection",
                  "Always appear present and online",
                  "Customize Bitmoji presence (PC/Mobile/Hidden)",
                ],
              },
              {
                icon: <MessageSquare className="w-6 h-6" />,
                title: "Message Management",
                description:
                  "Powerful tools for managing your message history and media.",
                color: "#39ca8e",
                features: [
                  "Auto-save all messages in active conversations",
                  "Mass save or unsave messages with one click",
                  "Mass delete messages efficiently",
                  "Enhanced media saving capabilities",
                ],
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Advanced Features",
                description:
                  "Additional capabilities for power users and developers.",
                color: "#0eadff",
                features: [
                  "Allow multiple Snapchat tabs simultaneously",
                  "Comprehensive presence event logging",
                  "Debug messages and developer tools",
                  "Expose Snapchat store for advanced usage",
                ],
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 h-full hover:bg-white/8 hover:border-white/20 transition-all">
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${feature.color}15`,
                        color: feature.color,
                      }}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="text-white/70 mb-6">{feature.description}</p>

                  <ul className="space-y-3">
                    {feature.features.map((item, i) => (
                      <motion.li
                        key={i}
                        className="flex items-center gap-3 text-white/60 text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.03 }}
                      >
                        <span style={{ color: feature.color }}>•</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24">
        <motion.div
          className="max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 text-center">
            <Code className="w-10 h-10 mx-auto mb-4 text-[#0eadff]" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Interested in Source Code or Features?
            </h2>
            <p className="text-white/60 text-base mb-8 max-w-xl mx-auto">
              Unseen is currently in beta/development. Reach out if you&apos;re
              interested in the source code, peeking notifications, or other
              features.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <motion.a
                href="https://lix.qa/dc"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-3 bg-[#5865F2] text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-[#4752C4] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-5 h-5" />
                Discord
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="mailto:dev@lixqa.cc"
                className="px-8 py-3 bg-white/10 text-white rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail className="w-5 h-5" />
                Email
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer - simplified */}
      <footer className="relative border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 3 }}
                >
                  👻
                </motion.span>
                <div>
                  <h3 className="text-white font-semibold text-lg">Unseen</h3>
                  <p className="text-white/60 text-sm">
                    Version 1.2.0{" "}
                    <span className="text-yellow-400/70">• Beta</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
                <div className="text-center">
                  <p className="text-white/40 mb-1">Developed by</p>
                  <a
                    href="https://lix.qa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0eadff] hover:text-[#39ca8e] transition-colors hover:underline"
                  >
                    Lixqa Development
                  </a>
                </div>
                <div className="text-center">
                  <p className="text-white/40 mb-1">Contact</p>
                  <div className="flex items-center justify-center gap-3">
                    <a
                      href="https://lix.qa/dc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0eadff] hover:text-[#39ca8e] transition-colors hover:underline"
                    >
                      Discord
                    </a>
                    <span className="text-white/20">•</span>
                    <a
                      href="mailto:dev@lixqa.cc"
                      className="text-[#0eadff] hover:text-[#39ca8e] transition-colors hover:underline"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="pt-8 border-t border-white/10">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 md:p-8">
                  <h4 className="text-white/70 text-sm font-semibold mb-6 text-center">
                    Disclaimers
                  </h4>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                      <h5 className="text-white/90 text-xs font-semibold mb-2 uppercase tracking-wide">
                        Affiliation
                      </h5>
                      <p className="text-white/50 text-xs leading-relaxed">
                        Unseen is not affiliated with, endorsed by, or connected
                        to Snap Inc. or Snapchat. Snapchat is a trademark of
                        Snap Inc. This extension is an independent third-party
                        tool.
                      </p>
                    </div>
                    <div className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                      <h5 className="text-white/90 text-xs font-semibold mb-2 uppercase tracking-wide">
                        Use at Your Own Risk
                      </h5>
                      <p className="text-white/50 text-xs leading-relaxed">
                        This software is provided &quot;as is&quot; without
                        warranty of any kind. Use of this extension may violate
                        Snapchat&apos;s Terms of Service and could result in
                        account suspension or termination. You are solely
                        responsible for any consequences arising from your use
                        of this extension.
                      </p>
                    </div>
                    <div>
                      <h5 className="text-white/90 text-xs font-semibold mb-2 uppercase tracking-wide">
                        Beta Software
                      </h5>
                      <p className="text-white/50 text-xs leading-relaxed">
                        Unseen is currently in beta/development. The software
                        may contain bugs, errors, or unexpected behavior. We are
                        not liable for any data loss, account issues, or damages
                        resulting from the use of this extension.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
