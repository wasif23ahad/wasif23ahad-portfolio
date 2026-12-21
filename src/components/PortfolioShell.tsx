"use client";

import { useState, type ReactNode } from "react";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ResumeModal } from "@/components/ResumeModal";
import { SelectedSystemsSection } from "@/components/SelectedSystemsSection";
import { ALL_CASE_STUDIES } from "@/data/portfolioData";

interface PortfolioShellProps {
  staticSections: ReactNode;
}

export function PortfolioShell({ staticSections }: PortfolioShellProps) {
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const selectedCaseStudy =
    ALL_CASE_STUDIES.find((study) => study.id === selectedCaseStudyId) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <Header onOpenResume={() => setResumeOpen(true)} />

      <main id="top" className="flex-1">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <SelectedSystemsSection
          onSelectCaseStudy={(id) => setSelectedCaseStudyId(id)}
        />
        {staticSections}
      </main>

      <Footer />

      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudyId(null)}
        onSelectStudy={(id) => setSelectedCaseStudyId(id)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
