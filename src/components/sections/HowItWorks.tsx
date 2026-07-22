"use client";

import { useState } from "react";
import { FolderOpen, Settings, Globe, Rocket } from "lucide-react";

const steps = [
  {
    icon: FolderOpen,
    title: "Add your project",
    description: "Click \"Add Project\" and point Hive at your project folder.",
    detail: "Hive reads your stack from package.json, composer.json, or directory structure automatically.",
    color: "#f59e0b",
  },
  {
    icon: Settings,
    title: "Auto-configure",
    description: "Nginx, SSL certificates, PHP or Node runtime — ready in seconds.",
    detail: "No more editing httpd.conf or generating self-signed certs by hand.",
    color: "#a78bfa",
  },
  {
    icon: Globe,
    title: "Get your domain",
    description: "Your project is live at my-project.test in any browser.",
    detail: "Works with Chrome, Firefox, Safari, Edge — zero browser config needed.",
    color: "#34d399",
  },
  {
    icon: Rocket,
    title: "Ship faster",
    description: "Zero to running in under 5 seconds. Every time.",
    detail: "Manage all your projects from a clean, distraction-free dashboard.",
    color: "#fb923c",
  },
];

const beforeLines = [
  { text: "# Edit /etc/hosts", type: "comment" },
  { text: "$ sudo nano /etc/hosts", type: "cmd" },
  { text: "# Write nginx config", type: "comment" },
  { text: "$ sudo vim /etc/nginx/sites-available/app", type: "cmd" },
  { text: "# Generate SSL cert", type: "comment" },
  { text: "$ mkcert -install && mkcert my-app.test", type: "cmd" },
  { text: "# Reload nginx", type: "comment" },
  { text: "$ sudo nginx -s reload", type: "cmd" },
  { text: "ERR_CERT_AUTHORITY_INVALID", type: "error" },
];

const afterLines = [
  { text: "# Open Hive → Add Project → Select folder", type: "comment" },
  { text: "", type: "spacer" },
  { text: "→ Detecting stack...", type: "info" },
  { text: "→ Configuring nginx...", type: "info" },
  { text: "✓ SSL certificate issued", type: "success" },
  { text: "✓ PHP 8.3 runtime ready", type: "success" },
  { text: "✓ DNS routing active", type: "success" },
  { text: "", type: "spacer" },
  { text: "🐝  Ready → my-app.test", type: "highlight" },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
      <section id="how-it-works" className="py-32 relative overflow-hidden">
        {/* bg glows */}
        <div className="absolute left-1/4 top-0 w-[500px] h-[500px] rounded-full pointer-events-none"
             style={{ background: "radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none"
             style={{ background: "radial-gradient(circle, rgba(167,139,250,0.04) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-medium"
                 style={{
                   background: "rgba(245,158,11,0.06)",
                   border: "1px solid rgba(245,158,11,0.15)",
                   color: "rgba(245,158,11,0.7)",
                 }}>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              How it works
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            <span style={{
              background: "linear-gradient(180deg, #fafafa 0%, #a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Up and running in{" "}
            </span>
              <span style={{
                background: "linear-gradient(135deg, #f59e0b, #fbbf24, #fde68a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
              4 steps.
            </span>
            </h2>
            <p className="text-zinc-500 text-lg max-w-lg mx-auto">
              Under 60 seconds from download to your first{" "}
              <code className="text-amber-400 font-mono text-sm px-1.5 py-0.5 rounded-md"
                    style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.12)" }}>
                .test
              </code>{" "}
              domain.
            </p>
          </div>

          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isActive = activeStep === i;
              return (
                  <button
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className="relative text-left rounded-2xl p-5 transition-all duration-300 group"
                      style={{
                        background: isActive ? `${step.color}08` : "rgba(255,255,255,0.02)",
                        border: isActive ? `1px solid ${step.color}25` : "1px solid rgba(255,255,255,0.05)",
                        boxShadow: isActive ? `0 0 32px ${step.color}08` : "none",
                      }}
                  >
                    {/* Step number */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                           style={{
                             background: isActive ? `${step.color}15` : "rgba(255,255,255,0.04)",
                             border: isActive ? `1px solid ${step.color}30` : "1px solid rgba(255,255,255,0.06)",
                           }}>
                        <Icon size={18} style={{ color: isActive ? step.color : "#52525b" }}
                              className="transition-colors duration-300" />
                      </div>
                      <span className="text-[11px] font-mono font-bold tabular-nums"
                            style={{ color: isActive ? step.color : "rgba(255,255,255,0.1)" }}>
                    0{i + 1}
                  </span>
                    </div>

                    <h3 className="text-sm font-semibold mb-1.5 transition-colors duration-300"
                        style={{ color: isActive ? "#f4f4f5" : "#71717a" }}>
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed transition-colors duration-300"
                       style={{ color: isActive ? "#a1a1aa" : "#3f3f46" }}>
                      {step.description}
                    </p>

                    {isActive && (
                        <p className="text-[11px] leading-relaxed mt-3 pt-3"
                           style={{
                             color: "#52525b",
                             borderTop: "1px solid rgba(255,255,255,0.05)",
                           }}>
                          {step.detail}
                        </p>
                    )}

                    {/* bottom accent bar */}
                    <div className="absolute bottom-0 left-4 right-4 h-px rounded-full transition-all duration-500"
                         style={{ background: isActive ? `linear-gradient(90deg, transparent, ${step.color}50, transparent)` : "transparent" }} />
                  </button>
              );
            })}
          </div>

          {/* Code comparison */}
          <div className="grid md:grid-cols-2 gap-4">

            {/* Before */}
            <div className="rounded-2xl overflow-hidden" style={{
              background: "rgba(10,10,10,0.8)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}>
              <div className="flex items-center gap-2 px-4 py-3"
                   style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                </div>
                <span className="text-[11px] font-mono ml-2" style={{ color: "#ef4444aa" }}>
                ✗ before hive
              </span>
              </div>
              <div className="p-5 font-mono text-xs space-y-1.5">
                {beforeLines.map((line, i) => (
                    <div key={i} style={{
                      color: line.type === "comment" ? "#3f3f46"
                          : line.type === "error" ? "#f87171"
                              : "#52525b",
                      fontStyle: line.type === "comment" ? "italic" : "normal",
                    }}>
                      {line.text}
                    </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="rounded-2xl overflow-hidden relative" style={{
              background: "rgba(10,10,10,0.8)",
              border: "1px solid rgba(245,158,11,0.12)",
              boxShadow: "0 0 40px rgba(245,158,11,0.04)",
            }}>
              {/* top glow */}
              <div className="absolute top-0 inset-x-0 h-px"
                   style={{ background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)" }} />

              <div className="flex items-center justify-between px-4 py-3"
                   style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-[11px] font-mono ml-2" style={{ color: "#34d399aa" }}>
                  ✓ with hive
                </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(52,211,153,0.08)", color: "#34d399", border: "1px solid rgba(52,211,153,0.15)" }}>
                live
              </span>
              </div>
              <div className="p-5 font-mono text-xs space-y-1.5">
                {afterLines.map((line, i) => (
                    <div key={i} style={{
                      color: line.type === "comment" ? "#3f3f46"
                          : line.type === "info" ? "#f59e0b"
                              : line.type === "success" ? "#34d399"
                                  : line.type === "highlight" ? "#fbbf24"
                                      : "transparent",
                      fontWeight: line.type === "highlight" ? 600 : 400,
                      fontStyle: line.type === "comment" ? "italic" : "normal",
                      minHeight: line.type === "spacer" ? "0.75rem" : undefined,
                    }}>
                      {line.text}
                    </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
  );
}