"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { portfolio } from "@/data/portfolio";

type Project = (typeof portfolio.projects)[number];

export function ProjectCollection({
  featuredProjects,
  additionalProjects,
}: {
  featuredProjects: Project[];
  additionalProjects: Project[];
}) {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null,
  );

  function renderProject(project: Project, delay: number) {
    return (
      <ProjectCard
        delay={delay}
        isExpanded={expandedProjectId === project.id}
        key={project.id}
        onToggle={() =>
          setExpandedProjectId((current) =>
            current === project.id ? null : project.id,
          )
        }
        project={project}
      />
    );
  }

  return (
    <>
      <div className="project-grid">
        {featuredProjects.map((project, index) =>
          renderProject(project, index * 0.07),
        )}
      </div>
      {additionalProjects.length > 0 ? (
        <details
          className="more-projects"
          onToggle={(event) => {
            if (
              !event.currentTarget.open &&
              additionalProjects.some(
                (project) => project.id === expandedProjectId,
              )
            ) {
              setExpandedProjectId(null);
            }
          }}
        >
          <summary className="more-projects-summary">
            <span>Explore all {additionalProjects.length} projects</span>
            <span aria-hidden="true" className="more-projects-icon">
              +
            </span>
          </summary>
          <div className="project-grid">
            {additionalProjects.map((project, index) =>
              renderProject(project, index * 0.06),
            )}
          </div>
        </details>
      ) : null}
    </>
  );
}
