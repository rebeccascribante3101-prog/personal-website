import { portfolio } from "@/data/portfolio";

function SectionHeading({
  number,
  title,
  id,
}: {
  number: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
    </div>
  );
}

export function PortfolioContent() {
  return (
    <>
      <section aria-labelledby="hero-title" className="hero" id="top">
        <p className="eyebrow">Rebecca Scribante · Personal portfolio</p>
        <h2 className="hero-title" id="hero-title">
          Curiosity, modelled into possibility.
        </h2>
        <p className="hero-intro">{portfolio.introduction}</p>
        <ul aria-label="Areas of focus" className="hero-specialties">
          {portfolio.specialties.map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="button" href="#projects">
            Explore my work <span aria-hidden="true">&nbsp;↘</span>
          </a>
          <span className="button button-muted">Download CV · coming soon</span>
        </div>
        <p className="hero-note">
          A work in progress. Just like the questions I love exploring.
        </p>
      </section>

      <section
        aria-labelledby="about-title"
        className="content-section"
        id="about"
      >
        <SectionHeading
          id="about-title"
          number="01"
          title={portfolio.about.title}
        />
        <h3 className="section-lead">
          {portfolio.about.lead}
        </h3>
        <div className="about-copy">
          {portfolio.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="projects-title"
        className="content-section"
        id="projects"
      >
        <SectionHeading
          id="projects-title"
          number="02"
          title="Selected projects"
        />
        <div className="project-grid">
          {portfolio.projects.map((project) => (
            <article className="project-card" key={project.title}>
              <p className="project-category">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-footer">
                {"link" in project && project.link ? (
                  <a
                    className="text-link"
                    href={project.link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {project.link.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="coming-soon">PDF report · coming soon</span>
                )}
              </p>
            </article>
          ))}
        </div>
        <p className="project-note">
          Conceptual illustrations · PDF reports will be linked when available.
        </p>
      </section>

      <section
        aria-labelledby="experience-title"
        className="content-section"
        id="experience"
      >
        <SectionHeading id="experience-title" number="03" title="Experience" />
        <div className="experience-list">
          {portfolio.experience.map((item) => (
            <article className="experience-item" key={`${item.title}-${item.date}`}>
              <p className="experience-date">{item.date}</p>
              <div>
                <h3 className="experience-title">{item.title}</h3>
                <p className="experience-organization">{item.organization}</p>
                {"description" in item && item.description ? (
                  <p className="experience-description">{item.description}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="skills-title"
        className="content-section"
        id="skills"
      >
        <SectionHeading
          id="skills-title"
          number="04"
          title="Skills & qualifications"
        />
        <div className="skills-grid">
          {portfolio.skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <h3 className="skill-title">{skill.title}</h3>
              <p className="skill-list">{skill.items}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="mindset-title" className="content-section">
        <SectionHeading
          id="mindset-title"
          number="05"
          title="A little about my mindset"
        />
        <div className="mindset-grid">
          {portfolio.mindset.map((item) => (
            <article className="mindset-card" key={item.title}>
              <h3 className="mindset-title">{item.title}</h3>
              <p className="mindset-copy">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="interests-title" className="content-section">
        <SectionHeading
          id="interests-title"
          number="06"
          title="Beyond the models"
        />
        <div className="interests-copy">
          <p className="small-label">Interests & hobbies</p>
          <p>{portfolio.interests.hobbies}</p>
          <p>{portfolio.interests.other}</p>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="content-section"
        id="contact"
      >
        <SectionHeading id="contact-title" number="07" title="Let’s connect" />
        <p className="contact-copy">{portfolio.contact.message}</p>
        <div className="contact-links">
          <a
            className="button"
            href={portfolio.contact.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            Connect on LinkedIn <span aria-hidden="true">&nbsp;↗</span>
          </a>
          <a className="button" href={portfolio.contact.phoneHref}>
            {portfolio.contact.phone}
          </a>
        </div>
        <p className="contact-email">{portfolio.contact.emailPlaceholder}</p>
      </section>

      <footer className="site-footer">
        © 2026 Rebecca Scribante · Made with curiosity.
      </footer>
    </>
  );
}
