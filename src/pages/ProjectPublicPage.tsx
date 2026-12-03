import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import { getProjectById } from "../data/portfolio";
import NotFoundPage from "./NotFoundPage";
import { resolveProjectId } from "../seo/site";
import { useDocumentMeta } from "../seo/useDocumentMeta";
import "./CaseStudyPage.css";

/**
 * Crawlable project URL: /projects/:slug (e.g. linkdoctor)
 */
const ProjectPublicPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectId = slug ? resolveProjectId(slug) : undefined;
  const project = projectId ? getProjectById(projectId) : undefined;

  const description = useMemo(() => {
    if (!project) return undefined;
    const base = project.tagline ?? project.description;
    return base.slice(0, 155);
  }, [project]);

  useDocumentMeta(
    project
      ? {
          title: `${project.title} | Mandar Vyas`,
          description: description ?? project.description,
          path: `/projects/${slug}`,
        }
      : { title: "Project not found | Mandar Vyas", noIndex: true }
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const study = project.caseStudy;

  return (
    <div className="case-study">
      <Header />
      <article className="case-study__article">
        <header className="case-study__hero container">
          <Link to="/simple" className="case-study__back">
            ← Portfolio
          </Link>
          {project.tagline ? (
            <p className="case-study__tagline">{project.tagline}</p>
          ) : null}
          <h1 className="case-study__title">{project.title}</h1>
          <p>{project.description}</p>
          <p className="simple-portfolio__actions">
            {project.liveDemo ? (
              <a href={project.liveDemo}>Live demo</a>
            ) : null}
            {project.githubRepo ? (
              <>
                {" · "}
                <a href={project.githubRepo}>Repository</a>
              </>
            ) : null}
            {" · "}
            <Link to={`/work/${project.id}`}>Full case study</Link>
          </p>
        </header>

        {study ? (
          <div className="case-study__body container">
            <section>
              <h2>Problem</h2>
              <p>{study.problem}</p>
            </section>
            <section>
              <h2>Role</h2>
              <p>{study.role}</p>
            </section>
            <section>
              <h2>Outcome</h2>
              <p>{study.outcome}</p>
            </section>
          </div>
        ) : null}

        {project.technologies?.length ? (
          <div className="container">
            <h2>Stack</h2>
            <ul>
              {project.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </article>
      <Footer />
    </div>
  );
};

export default ProjectPublicPage;