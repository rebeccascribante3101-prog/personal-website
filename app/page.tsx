import { PortfolioContent } from "@/components/portfolio-content";
import { PortfolioSidebar } from "@/components/portfolio-sidebar";

export default function Home() {
  return (
    <div className="portfolio-shell">
      <PortfolioSidebar />
      <main className="main-content" id="main-content">
        <PortfolioContent />
      </main>
    </div>
  );
}
