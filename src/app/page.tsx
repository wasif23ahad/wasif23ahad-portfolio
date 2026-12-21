import { ExperienceSection } from "@/components/ExperienceSection";
import { PortfolioShell } from "@/components/PortfolioShell";
import { TechnicalStackSection } from "@/components/TechnicalStackSection";

export default function Home() {
  return (
    <PortfolioShell
      staticSections={
        <>
          <ExperienceSection />
          <TechnicalStackSection />
        </>
      }
    />
  );
}
