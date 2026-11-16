import { PROFILE } from "@/data/portfolio";
import { ArrowIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="contact" id="contact">
      <div className="container">
        <div className="availability">
          <span className="status-dot" />
          {PROFILE.availabilityBadge}
        </div>
        <div className="contact-lead">
          <p>Let’s work together</p>
          <h2>Ready to learn, contribute, and build.</h2>
        </div>
        <a className="email-link" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email} <ArrowIcon />
        </a>
        <div className="contact-grid">
          <div>
            <span>Phone</span>
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          </div>
          <div>
            <span>Student ID</span>
            <strong>{PROFILE.studentId}</strong>
          </div>
          <div>
            <span>LinkedIn</span>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
              {PROFILE.linkedinHandle} ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{PROFILE.name}</span>
          <span>{PROFILE.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
