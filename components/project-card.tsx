"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { portfolio } from "@/data/portfolio";
import {
  ScrollReveal,
  usePrefersReducedMotion,
} from "@/components/scroll-reveal";

type Project = (typeof portfolio.projects)[number];

export function ProjectCard({
  project,
  delay,
  isExpanded,
  onToggle,
}: {
  project: Project;
  delay: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSource = "video" in project ? project.video : null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSource) return;
    if (!isExpanded) {
      video.pause();
      return;
    }

    video.play().catch((error: unknown) => {
      if (
        error instanceof DOMException &&
        (error.name === "NotAllowedError" || error.name === "AbortError")
      ) {
        return;
      }
      console.error("Could not autoplay the BESS animation.", error);
    });
  }, [isExpanded, videoSource]);

  return (
    <ScrollReveal className="project-reveal" delay={delay}>
      <article className={`project-card${isExpanded ? " is-expanded" : ""}`}>
        <h3 className="project-heading">
          <button
            aria-controls={`project-details-${project.id}`}
            aria-expanded={isExpanded}
            className="project-toggle"
            onClick={onToggle}
            type="button"
          >
            <span className="project-toggle-title">{project.title}</span>
            <span aria-hidden="true" className="project-toggle-icon">
              {isExpanded ? "−" : "+"}
            </span>
          </button>
        </h3>
        <div
          aria-hidden={!isExpanded}
          className="project-expansion"
          id={`project-details-${project.id}`}
          inert={!isExpanded}
        >
          <AnimatePresence initial={false}>
            {isExpanded ? (
              <motion.div
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                key="project-details"
                style={{ overflow: "hidden" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.32,
                  ease: "easeInOut",
                }}
              >
                <div className="project-media">
                  {"animation" in project ? (
                    <iframe
                      className="project-animation"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sandbox="allow-scripts"
                      src={project.animation}
                      title={`Animation: ${project.title}`}
                    />
                  ) : "video" in project ? (
                    <video
                      aria-label={`Animation: ${project.title}`}
                      className="project-image project-video"
                      controls
                      height={768}
                      loop
                      muted
                      playsInline
                      poster={project.image.src}
                      preload="metadata"
                      ref={videoRef}
                      width={1365}
                    >
                      <source src={project.video} type="video/mp4" />
                      Your browser does not support embedded videos.
                    </video>
                  ) : (
                    <Image
                      alt={project.image.alt}
                      className="project-image"
                      height={768}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw"
                      src={project.image.src}
                      width={1365}
                    />
                  )}
                </div>
                <div className="project-copy">
                  <p className="project-category">{project.category}</p>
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
                    ) : null}
                    {"report" in project &&
                    typeof project.report === "object" ? (
                      <a
                        className="text-link"
                        download
                        href={project.report.href}
                      >
                        {project.report.label} <span aria-hidden="true">↓</span>
                      </a>
                    ) : "report" in project && project.report ? (
                      <span className="coming-soon">
                        PDF report · coming soon
                      </span>
                    ) : null}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </article>
    </ScrollReveal>
  );
}
