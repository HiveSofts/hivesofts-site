"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const entries = [
  {
    version: "v1.0.0",
    date: "July 2026",
    tag: "Launch",
    tagColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    changes: [
      "First public release of Hive",
      "Instant .test domains for any project",
      "Auto SSL certificate generation and trust",
      "PHP 7.4, 8.1, 8.2, 8.3, and 8.4 runtimes bundled",
      "Full Docker integration — run containers alongside projects",
      "Built-in database manager for MySQL, PostgreSQL, and SQLite",
      "Redis and Memcached support for caching",
      "One-click project import from existing directories",
      "Support for Laravel, Next.js, React, Node.js, Vue, Nuxt, and Bun",
      "Cross-platform: Windows, macOS, and Linux",
      "System tray integration with quick project switching",
      "CLI interface for power users and automation",
      "Built-in logs viewer and error tracking",
      "Project environment variables manager",
      "Auto-detect project type and framework",
    ],
  },
  {
    version: "v2.0.0",
    date: "Coming Soon",
    tag: "Upcoming",
    tagColor: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    comingSoon: true,
    changes: [
      "Hive Marketplace — one-click install plugins and extensions",
      "Plugin ecosystem for community contributions",
      "Custom domain aliases for projects",
      "Team collaboration features",
      "Project templates marketplace",
      "Advanced debugging tools",
      "Performance profiling dashboard",
      "Git integration with branch switching",
      "Automated deployment previews",
      "Custom PHP extensions installer",
      "Node.js version manager (nvm-like)",
      "Database backup and restore",
      "Project sharing via QR codes",
      "Dark mode improvements",
      "AI-powered error suggestions",
    ],
  },
];

export default function Changelog() {
  return (
      <section id="changelog" className="py-32 relative">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[320px_1fr] gap-16 items-start">
            {/* Left sticky header */}
            <div className="lg:sticky lg:top-32">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-zinc-700/50 text-xs font-medium text-zinc-400 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Changelog
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-zinc-50 mb-4">
                What&apos;s{" "}
                <span className="text-gradient">new</span>
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-8">
                Hive v1 is here. And v2 is already in the works with a full marketplace ecosystem.
              </p>
              <Link
                  href="https://github.com/HiveSofts/hive"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors group"
              >
                All releases on GitHub
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Right timeline */}
            <div className="relative">
              <div className="absolute left-[11px] top-2 bottom-0 w-px bg-gradient-to-b from-amber-500/60 via-amber-500/30 to-transparent" />

              <div className="space-y-12">
                {entries.map((entry, index) => (
                    <div key={entry.version} className="relative pl-8">
                      {/* Timeline dot */}
                      <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-zinc-900 border-2 border-amber-500/60 flex items-center justify-center">
                        <div className={`w-2.5 h-2.5 rounded-full ${index === 0 ? 'bg-amber-400 animate-pulse' : 'bg-purple-400'}`} />
                      </div>

                      {/* Entry card */}
                      <div className={`gradient-border rounded-2xl p-6 hover:glow-amber transition-all duration-300 ${entry.comingSoon ? 'opacity-80' : ''}`}>
                        <div className="flex items-center gap-3 mb-4 flex-wrap">
                          <span className="text-xl font-bold text-zinc-100 font-mono">{entry.version}</span>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${entry.tagColor}`}>
                        {entry.tag}
                      </span>
                          <span className="text-xs text-zinc-600 ml-auto">{entry.date}</span>
                          {entry.comingSoon && (
                              <span className="text-[10px] font-medium text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                          🚀 In Development
                        </span>
                          )}
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {entry.changes.map((change) => (
                              <li key={change} className="flex items-start gap-2 text-sm text-zinc-400">
                          <span className={`${entry.comingSoon ? 'text-purple-500/70' : 'text-amber-500/70'} mt-0.5 flex-shrink-0`}>
                            {entry.comingSoon ? '◇' : '◆'}
                          </span>
                                {change}
                                {entry.comingSoon && (
                                    <span className="ml-1 text-[10px] text-purple-500/50 font-medium">(WIP)</span>
                                )}
                              </li>
                          ))}
                        </ul>
                        {entry.comingSoon && (
                            <div className="mt-4 pt-4 border-t border-zinc-800/60">
                              <div className="flex items-center gap-3 text-xs text-zinc-500">
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                            Active development
                          </span>
                                <span className="text-zinc-700">|</span>
                                <span>Expected Q1 2027</span>
                                <span className="text-zinc-700">|</span>
                                <span className="text-purple-400/70">Community feedback welcome</span>
                              </div>
                            </div>
                        )}
                      </div>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}