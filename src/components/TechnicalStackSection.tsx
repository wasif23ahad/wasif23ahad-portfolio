import { STACK_CATEGORIES } from "@/data/portfolioData";

export function TechnicalStackSection() {
  return (
    <section id="stack" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-lg md:px-xl py-2xl md:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Index Label */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-label-sm uppercase text-on-surface-muted">
              Technical Stack
            </h2>
          </div>

          {/* Right 3-Column Typographic List */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-xl">
            {STACK_CATEGORIES.map((category) => (
              <div key={category.title} className="flex flex-col gap-sm">
                <h3 className="font-mono text-mono-xs uppercase text-on-surface">
                  {category.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {category.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
