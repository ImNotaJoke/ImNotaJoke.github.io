import { useEffect } from "react";
import { useTranslation } from "../locales";

function cleanSectionTitle(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "");
}

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t("title_privacy");
  }, [t]);

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t("privacy_eyebrow")}</span>
        <h1 className="page-title">{t("privacy_h1")}</h1>
        <p className="page-subtitle">{t("privacy_subtitle")}</p>
      </header>

      <section
        className="editorial-section"
        style={{ borderTop: "none", paddingTop: 0 }}
      >
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">01 / RGPD</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s1_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <p>{t("privacy_s1_p1")}</p>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">02 / Finalités</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s2_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <p>{t("privacy_s2_p1")}</p>
            <ul className="legal-list">
              <li>{t("privacy_s2_li1")}</li>
              <li>{t("privacy_s2_li2")}</li>
              <li>{t("privacy_s2_li3")}</li>
            </ul>
            <p>{t("privacy_s2_p2")}</p>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">03 / Sous-traitants</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s3_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <ul className="legal-list" style={{ marginTop: 0 }}>
              <li>{t("privacy_s3_li1")}</li>
              <li>{t("privacy_s3_li2")}</li>
              <li>{t("privacy_s3_li3")}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">04 / Stockage local</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s4_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <p>{t("privacy_s4_p1")}</p>
            <p>{t("privacy_s4_p2")}</p>
            <ul className="legal-list">
              <li>{t("privacy_s4_li1")}</li>
              <li>{t("privacy_s4_li2")}</li>
              <li>{t("privacy_s4_li3")}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">05 / Conservation</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s5_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <p>{t("privacy_s5_p1")}</p>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">06 / Droits CNIL</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("privacy_s6_title"))}
            </h2>
          </aside>
          <div className="legal-prose-card">
            <p>{t("privacy_s6_p1")}</p>
            <p>{t("privacy_s6_p2")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
