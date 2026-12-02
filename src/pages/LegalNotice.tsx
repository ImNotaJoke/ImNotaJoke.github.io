import { useEffect } from "react";
import { PROFILE } from "../data/portfolio";
import { useTranslation } from "../locales";

function cleanSectionTitle(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "");
}

export default function LegalNotice() {
  const { lang, t } = useTranslation();

  useEffect(() => {
    document.title = t("title_legal");
  }, [t]);

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t("legal_eyebrow")}</span>
        <h1 className="page-title">{t("legal_h1")}</h1>
        <p className="page-subtitle">{t("legal_subtitle")}</p>
      </header>

      {/* 01 — Publisher */}
      <section
        className="editorial-section"
        style={{ borderTop: "none", paddingTop: 0 }}
      >
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">01 / LCEN</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("legal_s1_title"))}
            </h2>
          </aside>

          <div className="legal-body">
            <p className="legal-lead">{t("legal_s1_intro")}</p>

            <dl className="legal-card-dl">
              <div className="legal-dl-row">
                <dt>{t("legal_s1_name_dt")}</dt>
                <dd>{PROFILE.fullName}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s1_status_dt")}</dt>
                <dd>{t("legal_s1_status_dd")}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s1_director_dt")}</dt>
                <dd>{PROFILE.fullName}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s1_email_dt")}</dt>
                <dd>
                  <a href={`mailto:${PROFILE.email}`} className="text-link">
                    {PROFILE.email}
                  </a>
                </dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s1_address_dt")}</dt>
                <dd>{t("legal_s1_address_placeholder")}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s1_phone_dt")}</dt>
                <dd>{t("legal_s1_phone_placeholder")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 02 — Hosting & Domain */}
      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">02 / Infrastructure</span>
            <h2 className="section-title">
              {cleanSectionTitle(t("legal_s2_title"))}
            </h2>
          </aside>

          <div className="legal-body">
            <p className="legal-lead">{t("legal_s2_intro")}</p>

            <dl className="legal-card-dl">
              <div className="legal-dl-row">
                <dt>{t("legal_s2_host_dt")}</dt>
                <dd>{t("legal_s2_host_placeholder")}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s2_address_dt")}</dt>
                <dd>{t("legal_s2_address_placeholder")}</dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s2_contact_dt")}</dt>
                <dd className="mono" style={{ fontSize: "var(--text-xs)" }}>
                  {t("legal_s2_contact_placeholder")}
                </dd>
              </div>

              <div className="legal-dl-row">
                <dt>{t("legal_s2_registrar_dt")}</dt>
                <dd>{t("legal_s2_registrar_placeholder")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 03 — Intellectual Property */}
      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">
              {lang === "fr" ? "03 / Droits" : "03 / Rights"}
            </span>
            <h2 className="section-title">
              {cleanSectionTitle(t("legal_s3_title"))}
            </h2>
          </aside>

          <div className="legal-prose-card">
            <p>{t("legal_s3_p1")}</p>
            <p>{t("legal_s3_p2")}</p>
          </div>
        </div>
      </section>

      {/* 04 — Liability & External Links */}
      <section className="editorial-section">
        <div className="editorial-grid">
          <aside className="section-aside">
            <span className="eyebrow">
              {lang === "fr" ? "04 / Périmètre" : "04 / Scope"}
            </span>
            <h2 className="section-title">
              {cleanSectionTitle(t("legal_s4_title"))}
            </h2>
          </aside>

          <div className="legal-prose-card">
            <p>{t("legal_s4_p1")}</p>
            <p>{t("legal_s4_p2")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
