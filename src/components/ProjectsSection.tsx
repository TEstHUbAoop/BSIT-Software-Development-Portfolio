import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import type { ProjectCategory } from "@/types/portfolio";

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("All");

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
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
