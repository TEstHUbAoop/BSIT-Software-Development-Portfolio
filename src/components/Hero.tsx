import { useState } from "react";
import { HERO_FACTS, PROFILE } from "@/data/portfolio";
import { ArrowIcon, CheckIcon, CopyIcon } from "@/components/Icons";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="hero container" id="about">
      <div className="eyebrow">
        <span className="status-dot" />
        {PROFILE.practicumBadge}
      </div>
      <h1>
        {PROFILE.headlineStart} <span>{PROFILE.headlineHighlight}</span>
      </h1>
      <p className="hero-copy">{PROFILE.summary}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">
          View Projects <ArrowIcon />
        </a>
        <button className="button button-secondary" type="button" onClick={copyEmail}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Email Copied" : "Copy Email"}
        </button>
        <a
          className="text-link"
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="facts" aria-label="Quick facts">
        {HERO_FACTS.map((fact) => (
          <div key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
