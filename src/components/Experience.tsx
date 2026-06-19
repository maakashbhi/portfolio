import SectionHeader from "./SectionHeader";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader comment="// work history" title="EXPERIENCE" />

        <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-cyan-500/50 before:via-cyan-500/20 before:to-transparent sm:before:left-[11px]">
          {experiences.map((exp) => (
            <div key={exp.title} className="relative pl-8 sm:pl-12">
              <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-cyan-500 bg-[#0a0f1a] sm:left-1 sm:h-5 sm:w-5" />

              <div className="rounded-xl border border-white/10 bg-[#111827]/50 p-6 transition-colors hover:border-cyan-500/30">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {exp.title}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-slate-400"
                    >
                      <span className="text-cyan-500">▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
