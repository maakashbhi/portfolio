import SectionHeader from "./SectionHeader";
import { siteConfig, stats } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader comment="// profile" title="ABOUT ME" />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#111827]/50 p-6 font-mono text-sm">
            <p className="mb-4 text-slate-500">profile.ts</p>
            <pre className="overflow-x-auto leading-relaxed text-slate-300">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-cyan-400">developer</span>{" "}
                <span className="text-slate-500">= {"{"}</span>
                {"\n  "}
                <span className="text-cyan-400">name</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-400">
                  &quot;{siteConfig.name}&quot;
                </span>
                <span className="text-slate-500">,</span>
                {"\n  "}
                <span className="text-cyan-400">location</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-400">
                  &quot;{siteConfig.location}&quot;
                </span>
                <span className="text-slate-500">,</span>
                {"\n  "}
                <span className="text-cyan-400">focus</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-400">
                  &quot;Full-Stack + AI&quot;
                </span>
                <span className="text-slate-500">,</span>
                {"\n  "}
                <span className="text-cyan-400">status</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-400">
                  &quot;Available for hire&quot;
                </span>
                <span className="text-slate-500">,</span>
                {"\n  "}
                <span className="text-cyan-400">passion</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-400">
                  &quot;Building intelligent web apps&quot;
                </span>
                <span className="text-slate-500">,</span>
                {"\n  "}
                <span className="text-cyan-400">languages</span>
                <span className="text-slate-500">: [</span>
                <span className="text-emerald-400">&quot;Urdu&quot;</span>
                <span className="text-slate-500">, </span>
                <span className="text-emerald-400">&quot;English&quot;</span>
                <span className="text-slate-500">],</span>
                {"\n"}
                <span className="text-slate-500">{"}"}</span>
              </code>
            </pre>
          </div>

          <div>
            <p className="mb-4 leading-relaxed text-slate-400">
              Detail-oriented Full-Stack and AI Developer with hands-on
              experience building responsive web applications, converting Figma
              designs into functional websites, and developing AI-powered
              solutions.
            </p>
            <p className="leading-relaxed text-slate-400">
              Currently pursuing AI studies at Governor House Karachi and
              actively working on practical projects. Strong problem-solving
              mindset, attention to detail, and a passion for modern technology.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#111827]/50 p-6 text-center transition-colors hover:border-cyan-500/30"
            >
              <span className="mb-2 block text-2xl">{stat.icon}</span>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
