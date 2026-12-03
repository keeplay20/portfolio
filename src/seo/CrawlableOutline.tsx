import React from "react";
import {
  personalInfo,
  projects,
  experiences,
  projectPath,
  DEFAULT_TITLE,
} from "./site";
import "./CrawlableOutline.css";

/**
 * Always-mounted semantic outline for crawlers, screen readers, and prerender.
 * Visually hidden when JS UI is active; same markup as noscript fallback.
 */
const CrawlableOutline: React.FC = () => {
  const featured = projects.filter((p) => p.featured);

  return (
    <section
      id="crawlable-outline"
      className="crawlable-outline"
      aria-label="Portfolio summary"
    >
      <h1>{personalInfo.name}</h1>
      <p>{personalInfo.title}</p>
      <p>{personalInfo.summary}</p>
      <p>
        <a href={`mailto:${personalInfo.email}`}>Email</a>
        {" · "}
        <a href="/resume/mandar-vyas-resume.pdf">Resume</a>
        {" · "}
        <a href={personalInfo.linkedin}>LinkedIn</a>
        {" · "}
        <a href={personalInfo.github}>GitHub</a>
      </p>

      <h2>Projects</h2>
      <ul>
        {featured.map((p) => (
          <li key={p.id}>
            <h3>
              <a href={projectPath(p.id)}>{p.title}</a>
            </h3>
            <p>{p.tagline ?? p.description}</p>
            {p.liveDemo ? (
              <p>
                <a href={p.liveDemo}>Live demo</a>
                {" · "}
                <a href={`/work/${p.id}`}>Case study</a>
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <h2>Experience</h2>
      <ul>
        {experiences.map((exp) => (
          <li key={exp.id}>
            <h3>
              {exp.company} — {exp.position}
            </h3>
            <p>{exp.cardHighlight ?? exp.description[0]}</p>
          </li>
        ))}
      </ul>

      <p>
        <a href="/simple">Simple portfolio page</a>
      </p>
      <p className="crawlable-outline__meta">{DEFAULT_TITLE}</p>
    </section>
  );
};

export default CrawlableOutline;