"use client";

import { useState } from "react";
import { ARCHIVE_PROJECTS, CASE_STUDIES } from "@/data/portfolioData";

interface SelectedSystemsSectionProps {
  onSelectCaseStudy: (id: string) => void;
}

export function SelectedSystemsSection({
  onSelectCaseStudy,
}: SelectedSystemsSectionProps) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <section id="work" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-lg md:px-xl py-2xl md:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Index Label */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-label-sm uppercase text-on-surface-muted">
              Selected Systems
            </h2>
          </div>

          {/* Right Editorial Rows */}
          <div className="lg:col-span-9 flex flex-col gap-lg">
            <ul className="divide-y divide-border border-y border-border">
              {CASE_STUDIES.map((study) => (
                <li
                  key={study.id}
                  onClick={() => onSelectCaseStudy(study.id)}
                  className="py-lg px-sm -mx-sm rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-hover cursor-pointer group"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-md">
                    <div className="flex flex-col gap-xs max-w-prose">
                      <h3 className="font-headline text-headline-md text-on-surface group-hover:text-accent transition-colors duration-state-change ease-state-change">
                        {study.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                        {study.summary}
                      </p>
                      <p className="font-mono text-mono-xs text-on-surface-muted pt-xs">
                        {study.stack}
                      </p>
                    </div>
                    <div className="shrink-0 md:pt-xs">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCaseStudy(study.id);
                        }}
                        className="inline-flex items-center gap-xs font-mono text-mono-sm text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                      >
                        Read Case Study →
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Archive Toggle */}
            <div className="flex flex-col gap-md">
              <div>
                <button
                  type="button"
                  aria-expanded={archiveOpen}
                  aria-controls="archive-panel"
                  onClick={() => setArchiveOpen((prev) => !prev)}
                  className="font-mono text-mono-sm text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                >
                  {archiveOpen
                    ? "Hide earlier full-stack archive (Planora, FoodHub, ParkSmart) ↑"
                    : "View earlier full-stack archive (Planora, FoodHub, ParkSmart) →"}
                </button>
              </div>

              {archiveOpen && (
                <div
                  id="archive-panel"
                  className="border-t border-border pt-md animate-modal-enter"
                >
                  <ul className="divide-y divide-border">
                    {ARCHIVE_PROJECTS.map((project) => (
                      <li
                        key={project.id}
                        onClick={() => onSelectCaseStudy(project.id)}
                        className="py-sm px-sm -mx-sm rounded-sm grid grid-cols-1 md:grid-cols-12 md:items-baseline gap-xs md:gap-md transition-colors duration-state-change ease-state-change hover:bg-surface-hover cursor-pointer group"
                      >
                        <span className="md:col-span-2 font-title text-title-md text-on-surface group-hover:text-accent transition-colors duration-state-change ease-state-change">
                          {project.shortTitle}
                        </span>
                        <span className="md:col-span-4 font-body text-body-sm text-on-surface-muted">
                          {project.summary}
                        </span>
                        <span className="md:col-span-4 font-mono text-mono-xs text-on-surface-muted">
                          {project.stack}
                        </span>
                        <span className="md:col-span-2 md:text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectCaseStudy(project.id);
                            }}
                            aria-label={`Read short case study for ${project.shortTitle}`}
                            className="font-mono text-mono-xs text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                          >
                            Case Study →
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
