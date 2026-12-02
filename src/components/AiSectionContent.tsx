import { AI_PILLARS } from "../data/portfolio";
import { useTranslation, type TranslationKey } from "../locales";

export default function AiSectionContent() {
  const { lang, t } = useTranslation();

  return (
    <div>
      <div className="ai-intro-box">
        <p className="ai-intro-text">{t("ai_intro_statement")}</p>
        <p className="ai-intro-note">{t("ai_intro_principle")}</p>
      </div>

      <div className="ai-pillars-grid">
        {AI_PILLARS.map((pillar) => (
          <article key={pillar.id} className="ai-pillar-card">
            <div>
              <div className="ai-pillar-header">
                <span className="ai-pillar-index">{pillar.index}</span>
                <h3 className="ai-pillar-title">
                  {t(pillar.titleKey as TranslationKey)}
                </h3>
              </div>
              <p className="ai-pillar-desc">
                {t(pillar.descKey as TranslationKey)}
              </p>
            </div>

            <ul className="tag-list">
              {pillar.tags[lang].map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
