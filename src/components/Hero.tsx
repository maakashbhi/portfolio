"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/portfolio";

const roles = ["Full-Stack Developer", "AI Developer", "Problem Solver"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 2000);
          }
        } else if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      deleting ? 40 : 80,
    );

    return () => clearTimeout(timeout);
  }, [displayText, deleting, roleIndex]);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.08)_0%,_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for hire — {siteConfig.location}
          </p>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>

          <p className="mb-6 font-mono text-xl text-cyan-400 sm:text-2xl">
            {displayText}
            <span className="animate-pulse">|</span>
          </p>

          <p className="mb-8 max-w-lg text-base leading-relaxed text-slate-400">
            {siteConfig.tagline}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md bg-cyan-500 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#0a0f1a] transition-colors hover:bg-cyan-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="rounded-xl border border-white/10 bg-[#111827]/80 p-6 font-mono text-sm shadow-2xl shadow-cyan-500/5 backdrop-blur-sm">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>
            <pre className="overflow-x-auto leading-relaxed text-slate-300">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-cyan-400">dev</span>{" "}
                <span className="text-slate-500">=</span>{" "}
                <span className="text-purple-400">new</span>{" "}
                <span className="text-yellow-300">Developer</span>
                <span className="text-slate-500">();</span>
                {"\n\n"}
                <span className="text-slate-500">dev.</span>
                <span className="text-cyan-400">skills</span>
                <span className="text-slate-500">([</span>
                <span className="text-emerald-400">&apos;React&apos;</span>
                <span className="text-slate-500">,</span>{" "}
                <span className="text-emerald-400">&apos;AI&apos;</span>
                <span className="text-slate-500">,</span>{" "}
                <span className="text-emerald-400">&apos;Node&apos;</span>
                <span className="text-slate-500">]);</span>
                {"\n"}
                <span className="text-slate-500">dev.</span>
                <span className="text-cyan-400">location</span>
                <span className="text-slate-500">(</span>
                <span className="text-emerald-400">&apos;Pakistan&apos;</span>
                <span className="text-slate-500">);</span>
                {"\n"}
                <span className="text-slate-500">dev.</span>
                <span className="text-cyan-400">status</span>
                <span className="text-slate-500">(</span>
                <span className="text-emerald-400">&apos;available&apos;</span>
                <span className="text-slate-500">);</span>
                {"\n"}
                <span className="text-slate-500">dev.</span>
                <span className="text-cyan-400">build</span>
                <span className="text-slate-500">(</span>
                <span className="text-emerald-400">
                  &apos;amazing things&apos;
                </span>
                <span className="text-slate-500">);</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
