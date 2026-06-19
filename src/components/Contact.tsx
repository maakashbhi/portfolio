import SectionHeader from "./SectionHeader";
import { siteConfig } from "@/data/portfolio";

const contactInfo = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
  },
  {
    label: "Location",
    value: siteConfig.location,
    href: null,
  },
];

const availability = [
  "Open to: Freelance & Full-time",
  "Response time: Within 24 hours",
  "Timezone: PKT (UTC+5)",
  "Languages: Urdu & English",
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader comment="// get in touch" title="CONTACT" />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#111827]/50 p-5 transition-colors hover:border-cyan-500/30"
              >
                <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-white transition-colors hover:text-cyan-400"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-white">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111827]/50 p-8">
            <h3 className="mb-4 text-xl font-semibold text-white">
              Let&apos;s Build Something
            </h3>
            <p className="mb-6 leading-relaxed text-slate-400">
              Currently available for freelance projects, full-time positions,
              and exciting collaborations. Whether it is a web app, AI solution,
              or anything in between — I am ready to build.
            </p>
            <ul className="mb-8 space-y-2">
              {availability.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm text-slate-400"
                >
                  <span className="text-cyan-500">▸</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-block rounded-md bg-cyan-500 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#0a0f1a] transition-colors hover:bg-cyan-400"
            >
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
