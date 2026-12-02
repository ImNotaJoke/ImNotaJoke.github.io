import { useEffect } from "react";
import AiSectionContent from "../components/AiSectionContent";
import { PROFILE, SKILL_GROUPS, TIMELINE_ENTRIES } from "../data/portfolio";
import { useTranslation, type TranslationKey } from "../locales";

export default function About() {
  const { lang, t } = useTranslation();

  useEffect(() => {
    document.title = t("title_about");
  }, [t]);

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t("about_eyebrow")}</span>
        <h1 className="page-title">{t("about_h1")}</h1>
        <p className="page-subtitle">{t("about_subtitle")}</p>
      </header>

      {/* 01 — Presentation */}
      <section className="editorial-section" style={{ borderTop: "none", paddingTop: 0 }}>
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("about_bio_index")}</span>
            <h2 className="section-title">{t("about_bio_title")}</h2>
            <p className="section-lead">{t("about_bio_lead")}</p>
          </aside>

          <div className="bio-layout">
            <div className="bio-prose">
              <p>{t("about_p1")}</p>
              <p>{t("about_p2")}</p>
              <p>{t("about_p3")}</p>
            </div>

            <figure className="portrait-frame">
              <img
                src={PROFILE.photoPath}
                alt={PROFILE.fullName}
                className="portrait-img"
                loading="lazy"
              />
              <figcaption className="portrait-caption">
                <span>{t("about_portrait_caption")}</span>
                <span>Lille, FR</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 02 — Technical Stack */}
      <section className="editorial-section" id="skills">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("about_skills_index")}</span>
            <h2 className="section-title">{t("about_skills_title")}</h2>
            <p className="section-lead">{t("about_skills_lead")}</p>
          </aside>

          <div className="skill-groups">
            {SKILL_GROUPS.map((group) => (
              <article key={group.id} className="skill-group-card">
                <h3 className="skill-group-title">
                  {t(group.titleKey as TranslationKey)}
                </h3>
                <p className="skill-group-desc">
                  {t(group.descKey as TranslationKey)}
                </p>
                <ul className="tag-list">
                  {group.items[lang].map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Continuous Training: Applied AI */}
      <section className="editorial-section" id="ai-training">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("about_ai_index")}</span>
            <h2 className="section-title">{t("about_ai_title")}</h2>
            <p className="section-lead">{t("about_ai_lead")}</p>
          </aside>

          <AiSectionContent />
        </div>
      </section>

      {/* 04 — Experience & Academic Timeline */}
      <section className="editorial-section" id="timeline">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">{t("about_timeline_index")}</span>
            <h2 className="section-title">{t("about_timeline_title")}</h2>
            <p className="section-lead">{t("about_timeline_lead")}</p>
          </aside>

          <div className="timeline-list">
            {TIMELINE_ENTRIES.map((entry) => (
              <article key={entry.id} className="timeline-entry">
                <div className="timeline-header">
                  <span className="timeline-period">
                    {t(entry.periodKey as TranslationKey)}
                  </span>
                  <span className="timeline-type">
                    {t(entry.typeKey as TranslationKey)}
                  </span>
                </div>

                <h3 className="timeline-role">
                  {t(entry.titleKey as TranslationKey)}
                </h3>
                <div className="timeline-org">
                  {t(entry.orgKey as TranslationKey)}
                </div>

                <p className="timeline-summary">
                  {t(entry.summaryKey as TranslationKey)}
                </p>

                {entry.detailsKey && (
                  <p className="timeline-details">
                    {t(entry.detailsKey as TranslationKey)}
                  </p>
                )}

                {entry.tags && (
                  <ul className="tag-list timeline-tags">
                    {entry.tags[lang].map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
