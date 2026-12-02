import { useEffect } from "react";
import { Link } from "react-router-dom";
import AiSectionContent from "../components/AiSectionContent";
import ProjectCard from "../components/ProjectCard";
import RepoList from "../components/RepoList";
import TechIcon from "../components/TechIcon";
import { FEATURED_PROJECTS, HARD_SKILLS, PROFILE } from "../data/portfolio";
import { useGitHubRepos } from "../hooks/useGitHubRepos";
import { useTranslation } from "../locales";

export default function Home() {
  const { t } = useTranslation();
  const { repos, loading, error } = useGitHubRepos(5);

  useEffect(() => {
    document.title = t("title_home");
  }, [t]);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{t("hero_status")}</span>
        </div>

        <h1 className="hero-title">{t("hero_title")}</h1>
        <p className="hero-lead">{t("hero_lead")}</p>

        <div className="hero-actions">
          <Link to="/projects" className="btn-primary">
            <span>{t("hero_cta_projects")}</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contact" className="btn-secondary">
            {t("hero_cta_contact")}
          </Link>
        </div>

        <div className="hero-meta-strip">
          <div>
            <div className="meta-item-label">
              {t("hero_meta_location_label")}
            </div>
            <div className="meta-item-value">
              {t("hero_meta_location_value")}
            </div>
          </div>
          <div>
            <div className="meta-item-label">{t("hero_meta_focus_label")}</div>
            <div className="meta-item-value">{t("hero_meta_focus_value")}</div>
          </div>
          <div>
            <div className="meta-item-label">
              {t("hero_meta_experience_label")}
            </div>
            <div className="meta-item-value">
              {t("hero_meta_experience_value")}
            </div>
          </div>
        </div>
      </section>

      {/* 01 — Core Technical Stack with Logos */}
      <section className="editorial-section" id="skills-preview">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("home_skills_index")}</span>
            <h2 className="section-title">{t("home_skills_title")}</h2>
            <p className="section-lead">{t("home_skills_lead")}</p>
          </aside>

          <div>
            <div className="home-stack-grid">
              {HARD_SKILLS.map((skill) => (
                <Link
                  key={skill.id}
                  to="/about#hard-skills"
                  className="home-stack-chip"
                >
                  <TechIcon id={skill.icon} size={22} />
                  <span className="home-stack-chip-name">{skill.name}</span>
                </Link>
              ))}
            </div>

            <div className="section-cta-row">
              <Link to="/about#hard-skills" className="text-link">
                <span>{t("home_skills_all_link")}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Featured Projects */}
      <section className="editorial-section" id="projects-preview">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("home_projects_index")}</span>
            <h2 className="section-title">{t("home_projects_title")}</h2>
            <p className="section-lead">{t("home_projects_lead")}</p>
          </aside>

          <div>
            <div className="projects-stack">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div className="section-cta-row">
              <Link to="/projects" className="text-link">
                <span>{t("home_projects_all_link")}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Applied AI & Software Engineering */}
      <section className="editorial-section" id="applied-ai">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("ai_section_index")}</span>
            <h2 className="section-title">{t("ai_section_title")}</h2>
            <p className="section-lead">{t("ai_section_lead")}</p>
          </aside>

          <AiSectionContent />
        </div>
      </section>

      {/* 04 — Recent GitHub Repositories */}
      <section className="editorial-section" id="github-activity">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("home_repos_index")}</span>
            <h2 className="section-title">{t("home_repos_title")}</h2>
            <p className="section-lead">{t("home_repos_lead")}</p>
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
