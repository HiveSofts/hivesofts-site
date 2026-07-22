"use client";

import { Globe, Zap, Shield, Cpu, Package, Monitor, RefreshCw, Terminal } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Instant .test domains",
    description:
      "Every project gets a clean, memorable URL like my-app.test automatically. No editing hosts files, no Nginx configs by hand.",
    highlight: "my-app.test",
  },
  {
    icon: Zap,
    title: "Zero configuration",
    description:
      "Point Hive at your project folder and it figures out the rest. Laravel, Next.js, React, Node.js — detected and configured instantly.",
    highlight: "Auto-detected",
  },
  {
    icon: Shield,
    title: "Auto SSL certificates",
    description:
      "Localhost SSL that your browser trusts, generated automatically. Test your app exactly as it will behave in production.",
    highlight: "Trusted SSL",
  },
  {
    icon: Cpu,
    title: "Multiple PHP versions",
    description:
      "Run PHP 7.4, 8.1, 8.2, or 8.3 side-by-side. Switch per project with a click. No conflicts, no system-wide headaches.",
    highlight: "PHP 7.4 → 8.3",
  },
  {
    icon: Package,
    title: "Bundled runtimes",
    description:
      "PHP, Node.js, Composer, and Laravel installer come pre-packaged. Works offline, no internet required after install.",
    highlight: "Works offline",
  },
  {
    icon: Monitor,
    title: "Cross-platform",
    description:
      "Native apps for Windows, macOS, and Linux. The same clean experience on every OS your team uses.",
    highlight: "All platforms",
  },
  {
    icon: RefreshCw,
    title: "One-click restart",
    description:
      "Start, stop, and restart any project from the UI or system tray. No terminal commands needed unless you want them.",
    highlight: "System tray",
  },
  {
    icon: Terminal,
    title: "Built for developers",
    description:
      "Power users can drop into the terminal for anything Hive exposes a clean CLI for every action in the UI.",
    highlight: "CLI ready",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/30 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-zinc-700/50 text-xs font-medium text-zinc-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Why Hive
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-50 mb-5">
            Everything you need,{" "}
            <br className="hidden sm:block" />
            <span className="text-gradient">nothing you don&apos;t.</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Hive cuts through the complexity of local development so you can focus on building,
            not configuring.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group glass border border-zinc-800/50 rounded-2xl p-6 hover:border-amber-500/20 hover:bg-amber-500/3 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-800/60 border border-zinc-700/40 flex items-center justify-center group-hover:bg-amber-500/10 group-hover:border-amber-500/20 transition-all">
                    <Icon size={18} className="text-zinc-400 group-hover:text-amber-400 transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-600 bg-zinc-800/60 px-2 py-1 rounded-md border border-zinc-700/40 group-hover:text-amber-500/70 group-hover:border-amber-500/10 transition-colors">
                    {feature.highlight}
                  </span>
                </div>
                <h3 className="font-semibold text-zinc-100 mb-2 text-sm">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "< 5s", label: "From folder to .test domain" },
            { value: "4", label: "PHP versions, side-by-side" },
            { value: "3", label: "Platforms: Windows, macOS, Linux" },
            { value: "0", label: "Lines of config required" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-6 rounded-2xl glass border border-zinc-800/50"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-sm text-zinc-500 leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
