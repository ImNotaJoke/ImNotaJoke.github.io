import type { GitHubRepo } from "../hooks/useGitHubRepos";
import { useTranslation } from "../locales";

interface RepoListProps {
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

export default function RepoList({ repos, loading, error }: RepoListProps) {
  const { lang, t } = useTranslation();

  if (loading) {
    return <p className="repo-state-msg">{t("repos_loading")}</p>;
  }

  if (error) {
    return <p className="repo-state-msg">{t("repos_error")}</p>;
  }

  if (repos.length === 0) {
    return <p className="repo-state-msg">{t("repos_empty")}</p>;
  }

  const dateLocale = lang === "fr" ? "fr-FR" : "en-GB";

  return (
    <div className="repo-list">
      {repos.map((repo) => {
        const formattedDate = new Date(repo.updated_at).toLocaleDateString(
          dateLocale,
          {
            year: "numeric",
            month: "short",
            day: "2-digit",
          }
        );

        return (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-row"
          >
            <div className="repo-name">
              <span>{repo.name}</span>
              <span aria-hidden="true" className="mono">
                ↗
              </span>
            </div>

            <p className="repo-desc">
              {repo.description || t("repos_no_desc")}
            </p>

            <div className="repo-meta">
              <span className="tag">
                {repo.language || t("repos_unknown_lang")}
              </span>
              <span>
                {t("repos_updated_prefix")} {formattedDate}
              </span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
