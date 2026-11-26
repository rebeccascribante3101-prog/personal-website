import { portfolio } from "@/data/portfolio";

export function PortfolioSidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <a aria-label="Back to the top" href="#top">
          <h1 className="sidebar-name">{portfolio.name}</h1>
        </a>
        <p className="sidebar-role">{portfolio.role}</p>
        <p className="sidebar-specialties">
          {portfolio.specialties.join(" / ")}
        </p>

        <nav aria-label="Main navigation" className="sidebar-nav">
          {portfolio.navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div aria-label="Social links" className="sidebar-social">
        <a
          href={portfolio.contact.linkedin}
          rel="noreferrer"
          target="_blank"
        >
          LinkedIn
        </a>
        <a href={portfolio.contact.phoneHref}>Phone</a>
      </div>
    </aside>
  );
}
