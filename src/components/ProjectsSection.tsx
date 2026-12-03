import { useEffect, useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("All");
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  const visibleProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeTab);

  return (
    <section className="section container" id="projects">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Selected work</p>
          <h2>Projects built for practical use.</h2>
        </div>
        <p>Academic, operational, and independent work across cloud, systems, and automation.</p>
      </div>

      <div className="tabs" role="tablist" aria-label="Project categories">
        {PROJECT_CATEGORIES.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={activeTab === tab ? "active" : ""}
            key={tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-topline">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="project-meta">{project.meta}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.image && (
              <button
                type="button"
                className="project-preview"
                onClick={() => setPreviewProject(project)}
                aria-label={`Expand ${project.title} preview`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} preview`}
                  loading="lazy"
                />
                <span className="project-preview-badge">Expand preview</span>
              </button>
            )}
            {project.highlights && project.highlights.length > 0 && (
              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {previewProject && previewProject.image && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.title} preview`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewProject(null);
          }}
        >
          <div className="lightbox-dialog">
            <div className="lightbox-header">
              <span>{previewProject.title}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
              >
                Close
              </button>
            </div>
            <div className="lightbox-body">
              <img
                src={previewProject.image}
                alt={previewProject.imageAlt ?? `${previewProject.title} preview`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
