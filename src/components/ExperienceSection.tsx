import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Career path</p>
            <h2>Experience that translates.</h2>
          </div>
          <p>
            Progressive responsibility across healthcare operations, customer service, and team
            leadership.
          </p>
        </div>

        <div className="experience-list">
          {EXPERIENCE.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="experience-main">
                <div>
                  <h3>{item.company}</h3>
                  <p className="role">{item.role}</p>
                </div>
                <p className="experience-detail">{item.detail}</p>
              </div>
              <div className="experience-date">
                <strong>{item.date}</strong>
                {item.location && <span>{item.location}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
