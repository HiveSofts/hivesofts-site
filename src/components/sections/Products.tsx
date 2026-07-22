"use client";

import Link from "next/link";
import { ArrowRight, Globe, Zap, Shield } from "lucide-react";

const products = [
  {
    name: "Hive",
    tagline: "Cross-platform local dev environment",
    description:
      "A lightweight desktop app that gives every project a clean .test domain instantly. No Nginx configs, no host file edits, no headaches.",
    status: "Available",
    statusColor: "text-green-400 bg-green-400/10 border-green-400/20",
    href: "https://github.com/HiveSofts",
    features: [
      { icon: Globe, label: "Instant .test domains" },
      { icon: Zap, label: "Zero configuration" },
      { icon: Shield, label: "Auto SSL certificates" },
    ],
    gradient: "from-amber-500/10 via-transparent to-transparent",
    accent: "amber",
    emoji: "🐝",
  },
];

const comingSoon = [
  {
    name: "Hive Cloud",
    tagline: "Share local environments via secure tunnels",
    emoji: "☁️",
  },
  {
    name: "Hive Deploy",
    tagline: "One-click deployment from local to production",
    emoji: "🚀",
  },
  {
    name: "Hive Teams",
    tagline: "Sync development configs across your team",
    emoji: "👥",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-zinc-700/50 text-xs font-medium text-zinc-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Products
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-50 mb-5">
            A suite of tools for{" "}
            <span className="text-gradient">every workflow</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            HiveSofts is building a collection of focused, powerful tools for modern developers.
            Each product does one thing exceptionally well.
          </p>
        </div>

        {/* Main product card */}
        {products.map((product) => (
          <div key={product.name} className="mb-12">
            <div className="relative rounded-3xl gradient-border overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} pointer-events-none`} />
              <div className="relative p-8 sm:p-12 grid md:grid-cols-2 gap-10 items-center">
                {/* Left content */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-2xl shadow-xl shadow-amber-500/20">
                      {product.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-2xl font-bold text-zinc-50">{product.name}</h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${product.statusColor}`}>
                          {product.status}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500 mt-0.5">{product.tagline}</p>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-base leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <div className="flex flex-col gap-3 mb-8">
                    {product.features.map(({ icon: Icon, label }) => (
                      <div key={label} className="flex items-center gap-3 text-sm text-zinc-400">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                          <Icon size={14} className="text-amber-400" />
                        </div>
                        {label}
                      </div>
                    ))}
                  </div>

                  <Link
                    href={product.href}
                    target="_blank"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40"
                  >
                    Get Hive for free
                    <ArrowRight size={15} />
                  </Link>
                </div>

                {/* Right: App mockup */}
                <div className="relative">
                  <div className="rounded-2xl overflow-hidden gradient-border bg-zinc-900/60">
                    {/* App window chrome */}
                    <div className="bg-zinc-900 border-b border-zinc-800/60 px-4 py-3 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/60" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                        <div className="w-3 h-3 rounded-full bg-green-500/60" />
                      </div>
                      <div className="flex-1 flex justify-center">
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                          <span className="text-amber-400">🐝</span>
                          Hive
                        </div>
                      </div>
                    </div>
                    {/* App content */}
                    <div className="p-5 space-y-2.5 bg-zinc-950/80">
                      {[
                        { name: "my-laravel-app", domain: "my-laravel-app.test", status: "running", php: "8.3" },
                        { name: "nextjs-dashboard", domain: "nextjs-dashboard.test", status: "running", php: null },
                        { name: "react-portfolio", domain: "react-portfolio.test", status: "stopped", php: null },
                        { name: "api-server", domain: "api-server.test", status: "running", php: null },
                      ].map((project, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/50 hover:border-zinc-700/50 transition-colors group cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${project.status === "running" ? "bg-green-400" : "bg-zinc-600"}`} />
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-zinc-200 truncate">{project.name}</div>
                              <div className="text-[11px] text-zinc-500 font-mono truncate">{project.domain}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {project.php && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                                PHP {project.php}
                              </span>
                            )}
                            {project.status === "running" && (
                              <span className="text-[10px] text-zinc-600 group-hover:text-zinc-400 transition-colors">Open →</span>
                            )}
                          </div>
                        </div>
                      ))}

                      {/* Add project button */}
                      <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-zinc-700/60 text-xs text-zinc-600 hover:text-zinc-400 hover:border-zinc-600 transition-colors">
                        <span>+</span> Add project
                      </button>
                    </div>
                  </div>

                  {/* Floating badge */}
                  <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                    ✓ 4 sites running
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Coming soon grid */}
        <div>
          <p className="text-center text-sm text-zinc-600 mb-6 font-medium uppercase tracking-widest">Coming soon</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {comingSoon.map((product) => (
              <div
                key={product.name}
                className="glass border border-zinc-800/50 rounded-2xl p-6 opacity-60 hover:opacity-80 transition-opacity cursor-default"
              >
                <div className="text-2xl mb-3">{product.emoji}</div>
                <h3 className="font-semibold text-zinc-300 mb-1">{product.name}</h3>
                <p className="text-sm text-zinc-600">{product.tagline}</p>
                <div className="mt-4 inline-flex items-center text-[11px] text-zinc-600 border border-zinc-700/40 rounded-full px-2.5 py-1">
                  In development
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
