import SectionHeader from "./SectionHeader";
import { achievements, education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader comment="// learning" title="EDUCATION" />

        <div className="grid gap-6 sm:grid-cols-2">
          {education.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#111827]/50 p-6 transition-colors hover:border-cyan-500/30"
            >
              <div className="mb-4 flex items-start gap-4">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-cyan-400">{item.institution}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {item.period}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-400"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-white/10 bg-[#111827]/50 p-6">
          <h3 className="mb-4 font-mono text-sm text-slate-500">
            // achievements
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {achievements.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm text-slate-400"
              >
                <span className="text-cyan-500">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
