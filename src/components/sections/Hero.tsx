"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Download, Star, Zap, Globe, Shield, Terminal } from "lucide-react";
import Image from "next/image";

const ORBIT_ITEMS = [
  { icon: Globe, label: "Laravel", color: "#FF2D20", angle: 0 },
  { icon: Terminal, label: "Next.js", color: "#fff", angle: 45 },
  { icon: Zap, label: "React", color: "#61DAFB", angle: 90 },
  { icon: Shield, label: "Node.js", color: "#68A063", angle: 135 },
  { icon: Globe, label: "Vue", color: "#42B883", angle: 180 },
  { icon: Terminal, label: "Nuxt", color: "#00DC82", angle: 225 },
  { icon: Zap, label: "PHP", color: "#8892BE", angle: 270 },
  { icon: Shield, label: "Bun", color: "#FBF0DF", angle: 315 },
];

function OrbitalRing({ radius, speed, items, clockwise = true }: {
  radius: number;
  speed: number;
  items: typeof ORBIT_ITEMS;
  clockwise?: boolean;
}) {
  const [rotation, setRotation] = useState(0);
  const rafRef = useRef<number>(0);
  const lastRef = useRef<number>(0);

  useEffect(() => {
    const animate = (ts: number) => {
      if (lastRef.current) {
        const delta = ts - lastRef.current;
        setRotation(r => (r + (clockwise ? 1 : -1) * (speed * delta * 0.001)) % 360);
      }
      lastRef.current = ts;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed, clockwise]);

  return (
      <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div
            className="absolute rounded-full border border-dashed border-amber-500/10"
            style={{ width: radius * 2, height: radius * 2 }}
        />
        {items.map((item, i) => {
          const angle = (item.angle * Math.PI) / 180;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const Icon = item.icon;
          return (
              <div
                  key={i}
                  className="absolute flex flex-col items-center gap-1"
                  style={{
                    transform: `translate(${x}px, ${y}px) rotate(${-rotation}deg)`,
                    left: "50%",
                    top: "50%",
                    marginLeft: -20,
                    marginTop: -20,
                  }}
              >
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm"
                    style={{
                      background: `${item.color}12`,
                      border: `1px solid ${item.color}25`,
                      boxShadow: `0 0 12px ${item.color}15`,
                    }}
                >
                  <Icon size={16} style={{ color: item.color }} />
                </div>
                <span className="text-[9px] font-mono text-zinc-600 whitespace-nowrap">{item.label}</span>
              </div>
          );
        })}
      </div>
  );
}

function FloatingParticle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
      <div
          className="absolute w-1 h-1 rounded-full bg-amber-400/40 animate-pulse"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s`, animationDuration: `${2 + delay}s` }}
      />
  );
}

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = [
    { x: 10, y: 20, delay: 0 }, { x: 85, y: 15, delay: 0.5 },
    { x: 20, y: 75, delay: 1 }, { x: 90, y: 60, delay: 1.5 },
    { x: 5, y: 50, delay: 0.8 }, { x: 75, y: 85, delay: 0.3 },
    { x: 50, y: 10, delay: 1.2 }, { x: 95, y: 35, delay: 0.7 },
  ];

  return (
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-10">

        {/* Background */}
        <div className="absolute inset-0 bg-[#080808]" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,158,11,0.08) 0%, transparent 60%)`,
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.02)' stroke-width='0.5'/%3E%3C/svg%3E")`,
        }} />

        {/* Particles */}
        {particles.map((p, i) => <FloatingParticle key={i} {...p} />)}

        {/* Orbital system — decorative, behind content */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <div className="relative" style={{ width: 700, height: 700 }}>
            {/* Center glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-amber-500/5 blur-2xl" />
              <div className="absolute w-16 h-16 rounded-full bg-amber-400/10 blur-xl" />
            </div>
            {/* Rings */}
            {mounted && (
                <>
                  <OrbitalRing radius={180} speed={8} items={ORBIT_ITEMS.slice(0, 4)} clockwise={true} />
                  <OrbitalRing radius={290} speed={5} items={ORBIT_ITEMS.slice(4)} clockwise={false} />
                </>
            )}
            {/* Static decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute rounded-full border border-zinc-800/40" style={{ width: 360, height: 360 }} />
              <div className="absolute rounded-full border border-zinc-800/20" style={{ width: 580, height: 580 }} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center text-center">

          {/* Badge */}
          <div className="mb-6 sm:mb-8 opacity-0 animate-[fadeInUp_0.6s_100ms_forwards]">
            <Link
                href="https://github.com/HiveSofts"
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm text-zinc-400 hover:text-zinc-200 transition-all group"
                style={{
                  background: "rgba(245,158,11,0.06)",
                  border: "1px solid rgba(245,158,11,0.18)",
                  backdropFilter: "blur(8px)",
                }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-400 font-medium">v1.0</span>
              <span className="text-zinc-700">·</span>
              <span>Zero-config local domains are here</span>
              <ArrowRight size={12} className="text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
            </Link>
          </div>

          {/* Headline */}
          <h1 className="opacity-0 animate-[fadeInUp_0.7s_200ms_forwards] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02]">
          <span
              className="block"
              style={{
                background: "linear-gradient(180deg, #fafafa 0%, #a1a1aa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
          >
            Local dev,
          </span>
            <span
                className="block mt-1"
                style={{
                  background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 40%, #fde68a 70%, #f59e0b 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
            >
            done right.
          </span>
          </h1>

          {/* Sub */}
          <p className="opacity-0 animate-[fadeInUp_0.7s_350ms_forwards] mt-6 text-base sm:text-lg text-zinc-500 max-w-xl leading-relaxed">
            Add any project and get a clean{" "}
            <code className="px-1.5 py-0.5 rounded-md font-mono text-sm text-amber-400"
                  style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)" }}>
              your-project.test
            </code>{" "}
            domain in seconds. No config files. No hosts edits. Just works.
          </p>

          {/* CTAs */}
          <div className="opacity-0 animate-[fadeInUp_0.7s_500ms_forwards] mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Link
                href="#download"
                className="group relative flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm text-zinc-950 overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                  boxShadow: "0 0 0 1px rgba(245,158,11,0.5), 0 8px 32px rgba(245,158,11,0.25), 0 2px 8px rgba(0,0,0,0.3)",
                }}
            >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #fbbf24, #fde68a)" }} />
              <Download size={16} className="relative z-10" />
              <span className="relative z-10">Download — Free</span>
              <ArrowRight size={14} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
                href="https://github.com/HiveSofts"
                target="_blank"
                className="group flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm text-zinc-400 hover:text-zinc-200 font-medium transition-all"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </Link>
          </div>

          {/* Stats row */}
          <div className="opacity-0 animate-[fadeInUp_0.7s_650ms_forwards] mt-10 flex items-center justify-center gap-6 sm:gap-10 text-xs text-zinc-600">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-zinc-900"
                         style={{ background: `linear-gradient(${135 + i * 45}deg, #f59e0b, #92400e)` }} />
                ))}
              </div>
              <span>Loved by devs</span>
            </div>
            <div className="w-px h-4 bg-zinc-800" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={11} className="text-amber-400 fill-amber-400" />)}
              <span className="ml-1">Open source</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-zinc-800" />
            <span className="hidden sm:block">Win · Mac · Linux</span>
          </div>

          {/* Dashboard preview */}
          <div className="opacity-0 animate-[fadeInUp_0.7s_750ms_forwards] mt-16 sm:mt-20 w-full max-w-5xl">
            <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(12,12,12,0.9)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  boxShadow: "0 0 0 1px rgba(245,158,11,0.08), 0 32px 80px rgba(0,0,0,0.6), 0 0 80px rgba(245,158,11,0.04)",
                }}
            >
              {/* Window bar */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs text-zinc-600 font-mono"
                       style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400/60 animate-pulse" />
                    hive.app — localhost
                  </div>
                </div>
                <div className="text-[10px] text-zinc-700 font-mono">v1.0.0</div>
              </div>

              {/* App chrome */}
              <div className="flex" style={{ minHeight: 340 }}>
                {/* Sidebar */}
                <div className="w-52 border-r border-white/5 p-3 flex flex-col gap-1 shrink-0">
                  <div className="px-2 py-1 mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-md flex items-center justify-center text-xs"
                           style={{ background: "rgba(245,158,11,0.15)" }}>🐝</div>
                      <span className="text-xs font-semibold text-zinc-300">Hive</span>
                    </div>
                  </div>
                  {[
                    { label: "Dashboard", active: true, dot: "bg-amber-400" },
                    { label: "Projects", active: false, dot: null },
                    { label: "Domains", active: false, dot: null },
                    { label: "Settings", active: false, dot: null },
                  ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-xs transition-colors cursor-default"
                           style={item.active ? { background: "rgba(245,158,11,0.08)", color: "#f59e0b" } : { color: "#52525b" }}>
                        {item.dot && <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />}
                        {!item.dot && <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />}
                        {item.label}
                      </div>
                  ))}
                  <div className="mt-auto pt-4 border-t border-white/5">
                    <div className="text-[10px] text-zinc-700 px-2 mb-2 uppercase tracking-widest">Active</div>
                    {["my-app.test", "api.test", "admin.test"].map((domain) => (
                        <div key={domain} className="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-default group">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400/70 animate-pulse" />
                          <span className="text-[11px] font-mono text-zinc-500 group-hover:text-amber-400 transition-colors">{domain}</span>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Main */}
                <div className="flex-1 p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div className="text-sm font-medium text-zinc-200">Projects</div>
                      <div className="text-xs text-zinc-600 mt-0.5">3 running · 1 stopped</div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-amber-400 font-medium cursor-pointer"
                         style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)" }}>
                      + Add Project
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { name: "my-app", domain: "my-app.test", stack: "Next.js", status: "running", port: "3000" },
                      { name: "api-server", domain: "api.test", stack: "Laravel", status: "running", port: "8000" },
                      { name: "admin", domain: "admin.test", stack: "React", status: "running", port: "5173" },
                      { name: "legacy", domain: "legacy.test", stack: "PHP", status: "stopped", port: "8080" },
                    ].map((project) => (
                        <div key={project.name} className="rounded-xl p-3.5 cursor-default group transition-all"
                             style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="text-xs font-medium text-zinc-300">{project.name}</div>
                              <div className="text-[11px] font-mono text-amber-400/80 mt-0.5">{project.domain}</div>
                            </div>
                            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] ${
                                project.status === "running"
                                    ? "text-green-400 bg-green-400/8"
                                    : "text-zinc-500 bg-zinc-800/60"
                            }`}>
                              <div className={`w-1 h-1 rounded-full ${project.status === "running" ? "bg-green-400 animate-pulse" : "bg-zinc-600"}`} />
                              {project.status}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-zinc-600 font-mono">{project.stack}</span>
                            <span className="text-[10px] text-zinc-700 font-mono">:{project.port}</span>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Glow line */}
            <div className="h-px mt-0.5 mx-20" style={{
              background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)"
            }} />
          </div>

          {/* Stack */}
          <div className="opacity-0 animate-[fadeInUp_0.7s_900ms_forwards] mt-10 flex flex-wrap items-center justify-center gap-2">
            {["Laravel", "Next.js", "React", "Node.js", "Vue", "Nuxt", "PHP", "Bun", "Vite", "Remix"].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full text-[11px] font-mono text-zinc-600 transition-colors hover:text-zinc-400 cursor-default"
                      style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
              {tech}
            </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-20">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-zinc-500" />
        </div>

        <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-\\[fadeInUp_0\\.6s_100ms_forwards\\] { animation: fadeInUp 0.6s 100ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_200ms_forwards\\] { animation: fadeInUp 0.7s 200ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_350ms_forwards\\] { animation: fadeInUp 0.7s 350ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_500ms_forwards\\] { animation: fadeInUp 0.7s 500ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_650ms_forwards\\] { animation: fadeInUp 0.7s 650ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_750ms_forwards\\] { animation: fadeInUp 0.7s 750ms forwards; }
        .animate-\\[fadeInUp_0\\.7s_900ms_forwards\\] { animation: fadeInUp 0.7s 900ms forwards; }
      `}</style>
      </section>
  );
}