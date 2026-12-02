import type { ProjectCase } from "../data/portfolio";
import { useTranslation, type TranslationKey } from "../locales";

interface ProjectCardProps {
  project: ProjectCase;
  detailed?: boolean;
}

export default function ProjectCard({
  project,
  detailed = false,
}: ProjectCardProps) {
  const { lang, t } = useTranslation();

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-meta">
          <span className="project-index">{project.index}</span>
          <span>—</span>
          <span>{t(project.categoryKey as TranslationKey)}</span>
        </div>
        <span className="eyebrow">{project.year}</span>
      </div>

      <h3 className="project-title">{t(project.titleKey as TranslationKey)}</h3>
      <p className="project-summary">
        {t(project.summaryKey as TranslationKey)}
      </p>

      {detailed && (
        <div className="project-specs">
          <div>
            <div className="spec-label">{t("project_context_label")}</div>
            <p className="spec-value">
              {t(project.contextKey as TranslationKey)}
            </p>
          </div>
          <div>
            <div className="spec-label">{t("project_role_label")}</div>
            <p className="spec-value">{t(project.roleKey as TranslationKey)}</p>
          </div>
          <div>
            <div className="spec-label">{t("project_result_label")}</div>
            <p className="spec-value">
              {t(project.outcomeKey as TranslationKey)}
            </p>
          </div>
          <div>
            <div className="spec-label">{t("project_reflection_label")}</div>
            <p className="spec-value">
              {t(project.reflectionKey as TranslationKey)}
            </p>
          </div>
        </div>
      )}

      <div className="project-footer">
        <ul className="tag-list" aria-label="Technologies">
          {project.stack[lang].map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {project.externalUrl && (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>{t("project_external_link")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
