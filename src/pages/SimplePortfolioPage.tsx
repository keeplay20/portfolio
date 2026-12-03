import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import {
  personalInfo,
  projects,
  experiences,
  projectPath,
} from "../seo/site";
import { useDocumentMeta } from "../seo/useDocumentMeta";
import "../seo/SimplePortfolioPage.css";

const SimplePortfolioPage: React.FC = () => {
  useDocumentMeta({
    title: "Portfolio (simple) | Mandar Vyas",
    path: "/simple",
  });

  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Header />
      <main className="simple-portfolio container" id="simple-page">
        <header className="simple-portfolio__hero">
          <h1>{personalInfo.name}</h1>
          <p className="simple-portfolio__title">{personalInfo.title}</p>
          <p>{personalInfo.summary}</p>
          <p className="simple-portfolio__actions">
            <a href={`mailto:${personalInfo.email}`}>Email</a>
            {" · "}
            <a href="/resume/mandar-vyas-resume.pdf">Resume</a>
            {" · "}
            <a href={personalInfo.linkedin}>LinkedIn</a>
            {" · "}
            <a href={personalInfo.github}>GitHub</a>
            {" · "}
            <Link to="/">Interactive home</Link>
          </p>
        </header>

        <section aria-labelledby="sp-projects">
          <h2 id="sp-projects">Projects</h2>
          <ul className="simple-portfolio__list">
            {featured.map((p) => (
              <li key={p.id}>
                <h3>
                  <Link to={projectPath(p.id)}>{p.title}</Link>
                </h3>
                <p>{p.tagline ?? p.description}</p>
                {p.liveDemo ? <a href={p.liveDemo}>Live demo</a> : null}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sp-exp">
          <h2 id="sp-exp">Experience</h2>
          <ul className="simple-portfolio__list">
            {experiences.map((e) => (
              <li key={e.id}>
                <h3>
                  {e.company} — {e.position}
                </h3>
                <ul>
                  {e.description.slice(0, 3).map((line) => (
                    <li key={line.slice(0, 40)}>{line}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default SimplePortfolioPage;