"use client";

const stacks = [
  { name: "Laravel", color: "#FF2D20", icon: "🔴" },
  { name: "Next.js", color: "#ffffff", icon: "▲" },
  { name: "React", color: "#61DAFB", icon: "⚛" },
  { name: "Vue.js", color: "#41B883", icon: "💚" },
  { name: "Nuxt", color: "#00DC82", icon: "🟢" },
  { name: "Node.js", color: "#8CC84B", icon: "🟩" },
  { name: "Bun", color: "#FBF0DF", icon: "🧅" },
  { name: "PHP", color: "#777BB4", icon: "🐘" },
  { name: "Symfony", color: "#ffffff", icon: "⚡" },
  { name: "WordPress", color: "#21759B", icon: "📝" },
  { name: "Vite", color: "#BD34FE", icon: "⚡" },
  { name: "Astro", color: "#FF5D01", icon: "🚀" },
  { name: "Remix", color: "#818cf8", icon: "💿" },
  { name: "SvelteKit", color: "#FF3E00", icon: "🔥" },
  { name: "Django", color: "#41B883", icon: "🐍" },
  { name: "Rails", color: "#CC0000", icon: "💎" },
];

const tripled = [...stacks, ...stacks, ...stacks];

function StackCard({ name, color, icon }: { name: string; color: string; icon: string }) {
  return (
      <div
          className="flex-shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl cursor-default whitespace-nowrap group transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
      >
      <span
          className="w-6 h-6 flex items-center justify-center rounded-lg text-xs flex-shrink-0 transition-all duration-300"
          style={{
            background: `${color}12`,
            border: `1px solid ${color}20`,
          }}
      >
        {icon}
      </span>
        <span className="text-sm font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors duration-300">
        {name}
      </span>
        <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-50"
            style={{ background: color }}
        />
      </div>
  );
}

export default function Stacks() {
  return (
      <section className="py-24 relative overflow-hidden">
        {/* Top border */}
        <div className="absolute inset-x-0 top-0 h-px"
             style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)" }} />
        {/* Bottom border */}
        <div className="absolute inset-x-0 bottom-0 h-px"
             style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)" }} />

        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(245,158,11,0.03), transparent)" }} />

        {/* Header */}
        <div className="mb-12 text-center px-4">
          <p className="text-[11px] uppercase tracking-[0.2em] font-medium"
             style={{ color: "rgba(245,158,11,0.5)" }}>
            Works with every modern stack
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Drop in your project folder — Hive detects the stack automatically.
          </p>
        </div>

        {/* Marquee wrapper */}
        <div className="relative">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
               style={{ background: "linear-gradient(90deg, #080808 0%, transparent 100%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
               style={{ background: "linear-gradient(270deg, #080808 0%, transparent 100%)" }} />

          {/* Row 1 — left */}
          <div className="flex overflow-hidden mb-3">
            <div
                className="flex gap-3"
                style={{
                  width: "max-content",
                  animation: "marquee-left 40s linear infinite",
                }}
            >
              {tripled.map((s, i) => (
                  <StackCard key={`r1-${i}`} {...s} />
              ))}
            </div>
          </div>

          {/* Row 2 — right */}
          <div className="flex overflow-hidden mb-3">
            <div
                className="flex gap-3"
                style={{
                  width: "max-content",
                  animation: "marquee-right 35s linear infinite",
                }}
            >
              {[...tripled].reverse().map((s, i) => (
                  <StackCard key={`r2-${i}`} {...s} />
              ))}
            </div>
          </div>

          {/* Row 3 — left slower */}
          <div className="flex overflow-hidden opacity-40">
            <div
                className="flex gap-3"
                style={{
                  width: "max-content",
                  animation: "marquee-left 60s linear infinite",
                }}
            >
              {tripled.map((s, i) => (
                  <StackCard key={`r3-${i}`} {...s} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom label */}
        <div className="mt-12 text-center">
        <span className="text-xs text-zinc-700 font-mono">
          + any stack that runs on a port
        </span>
        </div>

        <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(calc(-100% / 3)); }
          100% { transform: translateX(0); }
        }
      `}</style>
      </section>
  );
}