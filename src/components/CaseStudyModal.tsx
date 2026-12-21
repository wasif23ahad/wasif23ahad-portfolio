"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  CASE_STUDIES,
  type CaseStudy,
} from "@/data/portfolioData";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy: (id: string) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onSelectStudy,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const group = study.kind === "archive" ? ARCHIVE_PROJECTS : CASE_STUDIES;
  const currentIndex = group.findIndex((item) => item.id === study.id);
  const nextStudy =
    currentIndex >= 0 ? group[(currentIndex + 1) % group.length] : null;
  const categoryPrefix =
    study.kind === "archive" ? "Archived Case Study" : "Case Study";

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/90 backdrop-blur-[2px] flex items-center justify-center p-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[42rem] bg-surface border border-border rounded-sm p-lg md:p-xl flex flex-col gap-lg animate-modal-enter max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-md border-b border-border pb-md">
          <div className="flex flex-col gap-xs">
            <span className="font-mono text-mono-xs uppercase text-accent">
              {categoryPrefix} · {study.focusArea}
            </span>
            <h3
              id="case-study-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {study.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm border border-border bg-surface text-on-surface hover:bg-surface-hover transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-md font-body text-body-sm text-on-surface-muted">
          <p>{study.modalSummary}</p>
          <ul className="list-disc pl-lg flex flex-col gap-xs text-on-surface">
            {study.highlights.map((item) => (
              <li key={item} className="text-pretty">
                {item}
              </li>
            ))}
          </ul>

          {(study.liveUrl || study.githubUrl) && (
            <div className="flex flex-wrap items-center gap-lg pt-xs">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-xs font-mono text-mono-sm text-accent hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {study.githubUrl && (
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-xs font-mono text-mono-sm text-on-surface-muted hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-border pt-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
          <span className="font-mono text-mono-xs text-on-surface-muted">
            {study.stack}
          </span>
          <div className="flex items-center gap-lg shrink-0">
            {nextStudy && nextStudy.id !== study.id && (
              <button
                type="button"
                onClick={() => onSelectStudy(nextStudy.id)}
                className="font-mono text-mono-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
              >
                Next: {nextStudy.shortTitle} →
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-mono-sm text-accent hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
