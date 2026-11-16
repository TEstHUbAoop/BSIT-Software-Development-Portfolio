import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section className="section container" id="skills">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Capabilities</p>
          <h2>Technical skills, grounded in operations.</h2>
        </div>
        <p>
          A focused toolkit for building, deploying, documenting, and supporting digital workflows.
        </p>
      </div>
      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <article className="skill-card" key={group.title}>
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
