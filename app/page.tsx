import { PortfolioContent } from "@/components/portfolio-content";
import { PortfolioSidebar } from "@/components/portfolio-sidebar";
import { WaveEquationBackground } from "@/components/wave-equation-background";

export default function Home() {
  return (
    <div className="portfolio-shell">
      <WaveEquationBackground />
      <PortfolioSidebar />
      <main className="main-content" id="main-content">
        <PortfolioContent />
      </main>
    </div>
  );
}
