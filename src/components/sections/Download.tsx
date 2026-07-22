"use client";

import Link from "next/link";
import { Download as DownloadIcon, Monitor, Apple, Command } from "lucide-react";

const platforms = [
  {
    name: "Windows",
    icon: Monitor,
    versions: ["Windows 10", "Windows 11"],
    badge: "x64 & ARM",
    href: "https://github.com/HiveSofts/hive-app/releases",
    available: true,
    downloadLink: "https://github.com/HiveSofts/hive-app/releases",
  },
  {
    name: "macOS",
    icon: Apple,
    versions: ["macOS 12+", "Ventura+"],
    badge: "Apple Silicon",
    href: "https://github.com/HiveSofts/hive-app/releases",
    available: false,
    downloadLink: "#",
    comingSoon: true,
  },
  {
    name: "Linux",
    icon: Command,
    versions: ["Ubuntu 20+", "Debian", "Fedora"],
    badge: "AppImage & .deb",
    href: "https://github.com/HiveSofts/hive-app/releases",
    available: true,
    downloadLink: "https://github.com/HiveSofts/hive-app/releases",
  },
];

export default function Download() {
  return (
      <section id="download" className="py-32 relative overflow-hidden">
        {/* Big amber glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[400px] bg-amber-500/6 rounded-full blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-zinc-700/50 text-xs font-medium text-zinc-400 mb-6">
              <DownloadIcon size={11} className="text-amber-400" />
              Download
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-50 mb-5">
              Download Hive.{" "}
              <span className="text-gradient">It&apos;s free.</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-lg mx-auto">
              Available on every major platform. No license required, no account needed — just install and go.
            </p>
          </div>

          {/* Platform cards */}
          <div className="grid sm:grid-cols-3 gap-5 mb-16">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                  <div
                      key={platform.name}
                      className={`group gradient-border rounded-2xl p-6 hover:glow-amber transition-all duration-300 ${
                          platform.comingSoon ? 'opacity-60' : ''
                      }`}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl glass border border-zinc-700/50 flex items-center justify-center group-hover:border-amber-500/30 transition-colors">
                        <Icon size={22} className="text-zinc-400 group-hover:text-amber-400 transition-colors" />
                      </div>
                      <span className="text-[10px] text-zinc-600 bg-zinc-800/60 border border-zinc-700/40 px-2 py-1 rounded-md font-mono">
                    {platform.badge}
                  </span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-100 mb-1">
                      {platform.name}
                      {platform.comingSoon && (
                          <span className="ml-2 text-[10px] font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                      )}
                    </h3>
                    <div className="text-xs text-zinc-600 mb-5">
                      {platform.versions.join(" · ")}
                    </div>
                    {platform.comingSoon ? (
                        <div className="flex items-center justify-center w-full py-2.5 rounded-xl bg-zinc-800/30 border border-zinc-700/30 text-zinc-500 text-sm font-medium cursor-not-allowed">
                          <DownloadIcon size={14} className="mr-2 opacity-50" />
                          macOS version coming soon
                        </div>
                    ) : (
                        <Link
                            href={platform.downloadLink}
                            target="_blank"
                            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-zinc-800/60 hover:bg-amber-500 border border-zinc-700/50 hover:border-amber-500 text-zinc-300 hover:text-zinc-950 text-sm font-medium transition-all duration-200 group-hover:shadow-lg group-hover:shadow-amber-500/10"
                        >
                          <DownloadIcon size={14} />
                          Download for {platform.name}
                        </Link>
                    )}
                  </div>
              );
            })}
          </div>

          {/* Big CTA */}
          <div className="gradient-border rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="text-5xl mb-5">🐝</div>
              <h3 className="text-3xl sm:text-4xl font-bold text-zinc-50 mb-4">
                Start building, not configuring.
              </h3>
              <p className="text-zinc-400 max-w-lg mx-auto mb-8">
                Join developers who&apos;ve stopped fighting their local setup.
                Hive gets you from zero to a running .test domain in under a minute.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                    href="https://github.com/HiveSofts/hive-app/releases"
                    target="_blank"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-base transition-all hover:-translate-y-0.5 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40"
                >
                  <DownloadIcon size={18} />
                  Download Hive — Free
                </Link>
                <Link
                    href="https://github.com/HiveSofts/hive-app"
                    target="_blank"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl glass border border-zinc-700/60 hover:border-zinc-600 text-zinc-300 hover:text-zinc-100 font-medium text-base transition-all"
                >
                  <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  Star on GitHub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}