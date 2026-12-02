import { useEffect } from "react";
import ProjectCard from "../components/ProjectCard";
import RepoList from "../components/RepoList";
import { FEATURED_PROJECTS, PROFILE } from "../data/portfolio";
import { useGitHubRepos } from "../hooks/useGitHubRepos";
import { useTranslation } from "../locales";

export default function Projects() {
  const { t } = useTranslation();
  const { repos, loading, error } = useGitHubRepos();

  useEffect(() => {
    document.title = t("title_projects");
  }, [t]);

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t("projects_eyebrow")}</span>
        <h1 className="page-title">{t("projects_h1")}</h1>
        <p className="page-subtitle">{t("projects_subtitle")}</p>
      </header>

      {/* 01 — Detailed Case Studies */}
      <section
        className="editorial-section"
        id="case-studies"
        style={{ borderTop: "none", paddingTop: 0 }}
      >
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("projects_cases_index")}</span>
            <h2 className="section-title">{t("projects_cases_title")}</h2>
            <p className="section-lead">{t("projects_cases_lead")}</p>
          </aside>

          <div className="projects-stack">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} detailed />
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Complete Public GitHub Index */}
      <section className="editorial-section" id="repositories">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("projects_repos_index")}</span>
            <h2 className="section-title">{t("projects_repos_title")}</h2>
            <p className="section-lead">{t("projects_repos_lead")}</p>
          </aside>

          <div>
            <RepoList repos={repos} loading={loading} error={error} />

            <div className="section-cta-row">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>{t("home_repos_profile_link")}</span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
