import { portfolio } from "@/data/portfolio";
import { ProjectCollection } from "@/components/project-collection";
import { ScrollReveal } from "@/components/scroll-reveal";
import Image from "next/image";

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
    <ScrollReveal className="section-heading-reveal">
      <div className="section-heading">
        <span className="section-number">{number}</span>
        <h2 className="section-title" id={id}>
          {title}
        </h2>
      </div>
    </ScrollReveal>
  );
}

export function PortfolioContent() {
  const projectById = new Map(
    portfolio.projects.map((project) => [project.id, project] as const),
  );
  const featuredProjects = portfolio.featuredProjectIds.map((id) => {
    const project = projectById.get(id);
    if (!project) {
      throw new Error(`Featured portfolio project not found: ${id}`);
    }
    return project;
  });
  const featuredIds = new Set<string>(portfolio.featuredProjectIds);
  const additionalProjects = portfolio.projects.filter(
    (project) => !featuredIds.has(project.id),
  );

  return (
    <>
      <section aria-labelledby="hero-title" className="hero" id="top">
        <div className="hero-layout">
          <ScrollReveal className="hero-reveal">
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
              <a
                className="button"
                download="Rebecca-Scribante-CV.pdf"
                href="/projects/Rebecca_Scribante_CV_Final.pdf"
              >
                Download CV <span aria-hidden="true">&nbsp;↓</span>
              </a>
              <a
                className="button"
                download="Rebecca-Scribante-Strengthscope.pdf"
                href="/projects/Rebecca_Scribante_Strengthscope_English.pdf"
              >
                Download Strengthscope <span aria-hidden="true">&nbsp;↓</span>
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal className="hero-photo-reveal" delay={0.12}>
            <Image
              alt="Rebecca Scribante"
              className="hero-photo"
              height={1200}
              priority
              sizes="(max-width: 860px) 80vw, (max-width: 1200px) 36vw, 28vw"
              src="/profile-photo.webp"
              width={1200}
            />
          </ScrollReveal>
        </div>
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
        <ScrollReveal>
          <h3 className="section-lead">{portfolio.about.lead}</h3>
        </ScrollReveal>
        <div className="about-copy">
          {portfolio.about.paragraphs.map((paragraph, index) => (
            <ScrollReveal key={paragraph} delay={index * 0.07}>
              <p>{paragraph}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="experience-title"
        className="content-section"
        id="experience"
      >
        <SectionHeading id="experience-title" number="02" title="Experience" />
        <div className="experience-list">
          {portfolio.experience.map((item, index) => (
            <ScrollReveal
              className="timeline-reveal"
              delay={index * 0.06}
              key={`${item.title}-${item.date}`}
            >
              <article className="experience-item">
                <div className="experience-meta">
                  <p className="experience-date">{item.date}</p>
                  {"logo" in item && item.logo ? (
                    <div
                      className={`experience-logo${"theme" in item.logo && item.logo.theme === "light" ? " experience-logo-light" : ""}`}
                    >
                      <Image
                        alt={item.logo.alt}
                        height={item.logo.height}
                        src={item.logo.src}
                        width={item.logo.width}
                      />
                    </div>
                  ) : null}
                </div>
                <div>
                  <h3 className="experience-title">{item.title}</h3>
                  <p className="experience-organization">
                    {item.organization}
                  </p>
                  {"description" in item && item.description ? (
                    <p className="experience-description">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="education-title"
        className="content-section"
        id="education"
      >
        <SectionHeading id="education-title" number="03" title="Education" />
        <div className="education-list">
          {portfolio.education.map((item, index) => (
            <ScrollReveal
              className="timeline-reveal"
              delay={index * 0.06}
              key={`${item.title}-${item.date}`}
            >
              <article className="experience-item education-item">
                <p className="experience-date">{item.date}</p>
                <div>
                  <h3 className="experience-title">{item.title}</h3>
                  <p className="experience-organization">
                    {item.organization}
                  </p>
                  {"description" in item && item.description ? (
                    <p className="experience-description">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </article>
            </ScrollReveal>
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
          number="04"
          title="Selected projects"
        />
        <ProjectCollection
          additionalProjects={additionalProjects}
          featuredProjects={featuredProjects}
        />
        <p className="project-note">
          Conceptual illustrations · reports and repositories are linked with
          each project.
        </p>
      </section>

      <section
        aria-labelledby="skills-title"
        className="content-section"
        id="skills"
      >
        <SectionHeading
          id="skills-title"
          number="05"
          title="Skills & qualifications"
        />
        <div className="skills-grid">
          {portfolio.skills.map((skill, index) => (
            <ScrollReveal
              className="grid-reveal"
              delay={index * 0.06}
              key={skill.title}
            >
              <article className="skill-card">
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-list">{skill.items}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="mindset-title" className="content-section">
        <SectionHeading
          id="mindset-title"
          number="06"
          title="A little about my mindset"
        />
        <div className="mindset-grid">
          {portfolio.mindset.map((item, index) => (
            <ScrollReveal
              className="grid-reveal"
              delay={index * 0.06}
              key={item.title}
            >
              <article className="mindset-card">
                <h3 className="mindset-title">{item.title}</h3>
                <p className="mindset-copy">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="interests-title" className="content-section">
        <SectionHeading
          id="interests-title"
          number="07"
          title="Beyond the models"
        />
        <ScrollReveal>
          <div className="interests-copy">
            <p className="small-label">Interests & hobbies</p>
            <p>{portfolio.interests.hobbies}</p>
            <p>{portfolio.interests.other}</p>
          </div>
        </ScrollReveal>
      </section>

      <section
        aria-labelledby="contact-title"
        className="content-section"
        id="contact"
      >
        <SectionHeading id="contact-title" number="08" title="Let’s connect" />
        <ScrollReveal>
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
            <a
              className="button"
              href={portfolio.contact.emailHref}
            >
              {portfolio.contact.email}
            </a>
          </div>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <footer className="site-footer">
          © 2026 Rebecca Scribante · Made with curiosity.
        </footer>
      </ScrollReveal>
    </>
  );
}
