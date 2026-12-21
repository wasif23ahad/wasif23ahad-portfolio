import Image from "next/image";
import { PROFILE } from "@/data/portfolioData";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section className="border-b border-border">
      <div className="max-w-6xl mx-auto px-lg md:px-xl py-2xl md:py-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl lg:gap-xl items-start">
          {/* Left Column: Identity, Summary, Actions */}
          <div className="lg:col-span-7 flex flex-col gap-lg">
            <div className="flex flex-col gap-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {PROFILE.name}
              </h1>

              <p className="font-headline text-headline-md text-on-surface text-pretty max-w-prose">
                {PROFILE.headline}
              </p>

              <p className="font-body text-body-md text-on-surface-muted text-pretty max-w-prose">
                {PROFILE.bio}
              </p>
            </div>

            {/* Quiet Actions */}
            <div className="flex flex-wrap items-center gap-lg pt-sm">
              <a
                href="#work"
                className="inline-flex items-center justify-center px-lg py-sm rounded-sm bg-accent text-on-accent font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                View Selected Work
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="font-label text-label-lg text-on-surface underline underline-offset-4 decoration-border hover:decoration-accent hover:text-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
              >
                Download Resume
              </button>

              <span className="text-border hidden sm:inline" aria-hidden="true">
                /
              </span>

              <div className="flex items-center gap-md">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-mono-sm text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-mono-sm text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait & Minimal Monospaced Status Block */}
          <div className="lg:col-span-5 flex flex-col gap-lg">
            <div className="flex items-center">
              <div className="relative w-28 h-28 md:w-[120px] md:h-[120px] rounded-full overflow-hidden border border-border bg-surface-hover shrink-0">
                <Image
                  src="/ProfilePicture/WasifDp.png"
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 768px) 112px, 120px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="border-t border-border">
              <dl className="divide-y divide-border border-b border-border">
                <div className="py-md flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                  <dt className="font-mono text-mono-xs uppercase text-on-surface-muted">
                    Role
                  </dt>
                  <dd className="font-mono text-mono-sm text-on-surface flex items-center gap-sm">
                    <span
                      className="inline-block w-2 h-2 rounded-full bg-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.roleLabel}</span>
                  </dd>
                </div>
                <div className="py-md flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                  <dt className="font-mono text-mono-xs uppercase text-on-surface-muted">
                    Location
                  </dt>
                  <dd className="font-mono text-mono-sm text-on-surface tabular-nums">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="py-md flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                  <dt className="font-mono text-mono-xs uppercase text-on-surface-muted">
                    Focus
                  </dt>
                  <dd className="font-mono text-mono-sm text-on-surface">
                    {PROFILE.focus}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
