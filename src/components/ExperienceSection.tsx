import { EDUCATION, EXPERIENCE } from "@/data/portfolioData";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-lg md:px-xl py-2xl md:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Index Label */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-label-sm uppercase text-on-surface-muted">
              Experience &amp; Education
            </h2>
          </div>

          {/* Right Ledger Timeline */}
          <div className="lg:col-span-9 flex flex-col gap-xl">
            <ul className="divide-y divide-border border-y border-border">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="py-lg flex flex-col md:flex-row md:items-baseline md:justify-between gap-sm"
                >
                  <div className="flex flex-col gap-xs max-w-prose">
                    <h3 className="font-title text-title-md text-on-surface">
                      {item.role} — {item.company}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {item.summary}
                    </p>
                  </div>
                  <div className="shrink-0 font-mono text-mono-xs text-on-surface-muted tabular-nums md:text-right">
                    <span className={item.current ? "text-accent" : undefined}>
                      {item.period}
                    </span>
                    <span className="mx-xs text-border">|</span>
                    <span>{item.location}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Compact Education Row */}
            <div className="flex flex-col gap-sm">
              <h3 className="font-mono text-label-sm uppercase text-on-surface-muted">
                Education
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md border-t border-border pt-md">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="flex flex-col gap-xs">
                    <span className="font-title text-title-md text-on-surface">
                      {edu.degree}
                    </span>
                    <span className="font-mono text-mono-xs text-on-surface-muted tabular-nums">
                      {edu.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
