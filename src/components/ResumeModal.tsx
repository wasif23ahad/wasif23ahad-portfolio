"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, ExternalLink, X } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/90 backdrop-blur-[2px] flex items-center justify-center p-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[36rem] bg-surface border border-border rounded-sm p-lg md:p-xl flex flex-col gap-lg animate-modal-enter max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-md border-b border-border pb-md">
          <div className="flex flex-col gap-xs">
            <span className="font-mono text-mono-xs uppercase text-accent">
              Curriculum Vitae
            </span>
            <h3
              id="resume-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {PROFILE.name} — Resume
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm border border-border bg-surface text-on-surface hover:bg-surface-hover transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-md font-body text-body-sm text-on-surface-muted">
          <p>
            AI Engineer with 2+ years of experience building production LLM
            systems, permission-aware RAG pipelines, and policy-enforced agentic
            workflows.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-sm border-y border-border py-sm">
            <span className="font-mono text-mono-xs text-on-surface tabular-nums">
              Direct contact: {PROFILE.email} · {PROFILE.phone}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-xs font-mono text-mono-xs text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check
                    className="w-3.5 h-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="font-mono text-mono-xs uppercase text-on-surface-muted">
              Recent Experience
            </span>
            <ul className="flex flex-col gap-xs text-on-surface">
              {EXPERIENCE.slice(0, 2).map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs"
                >
                  <span>
                    {item.role}, {item.company}
                  </span>
                  <span className="font-mono text-mono-xs text-on-surface-muted tabular-nums">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="font-mono text-mono-xs uppercase text-on-surface-muted">
              Education
            </span>
            <ul className="flex flex-col gap-xs text-on-surface">
              {EDUCATION.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs"
                >
                  <span>{edu.degree}</span>
                  <span className="font-mono text-mono-xs text-on-surface-muted tabular-nums">
                    {edu.meta}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-md flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-wrap items-center gap-md">
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-xs px-md py-sm rounded-sm bg-accent text-on-accent font-label text-body-sm font-medium hover:opacity-90 transition-opacity duration-state-change ease-state-change cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-xs px-md py-sm rounded-sm border border-border text-on-surface font-label text-body-sm hover:bg-surface-hover transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View PDF</span>
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-mono-sm text-accent hover:underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
