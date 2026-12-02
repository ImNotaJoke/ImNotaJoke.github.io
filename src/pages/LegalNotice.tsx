import { useEffect } from "react";
import { PROFILE } from "../data/portfolio";
import { useTranslation } from "../locales";

export default function LegalNotice() {
  const { t } = useTranslation();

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

      <div className="legal-document">
        <section className="legal-section">
          <h2>{t("legal_s1_title")}</h2>
          <p>{t("legal_s1_intro")}</p>

          <dl className="legal-dl">
            <dt>{t("legal_s1_name_dt")}</dt>
            <dd>{PROFILE.fullName}</dd>

            <dt>{t("legal_s1_status_dt")}</dt>
            <dd>{t("legal_s1_status_dd")}</dd>

            <dt>{t("legal_s1_director_dt")}</dt>
            <dd>{PROFILE.fullName}</dd>

            <dt>{t("legal_s1_email_dt")}</dt>
            <dd>
              <a href={`mailto:${PROFILE.email}`} className="text-link">
                {PROFILE.email}
              </a>
            </dd>

            <dt>{t("legal_s1_address_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s1_address_placeholder")}
              </span>
            </dd>

            <dt>{t("legal_s1_phone_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s1_phone_placeholder")}
              </span>
            </dd>
          </dl>
        </section>

        <section className="legal-section">
          <h2>{t("legal_s2_title")}</h2>
          <p>{t("legal_s2_intro")}</p>

          <dl className="legal-dl">
            <dt>{t("legal_s2_host_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s2_host_placeholder")}
              </span>
            </dd>

            <dt>{t("legal_s2_address_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s2_address_placeholder")}
              </span>
            </dd>

            <dt>{t("legal_s2_contact_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s2_contact_placeholder")}
              </span>
            </dd>

            <dt>{t("legal_s2_registrar_dt")}</dt>
            <dd>
              <span className="legal-placeholder">
                {t("legal_s2_registrar_placeholder")}
              </span>
            </dd>
          </dl>
        </section>

        <section className="legal-section">
          <h2>{t("legal_s3_title")}</h2>
          <p>{t("legal_s3_p1")}</p>
          <p>{t("legal_s3_p2")}</p>
        </section>

        <section className="legal-section">
          <h2>{t("legal_s4_title")}</h2>
          <p>{t("legal_s4_p1")}</p>
          <p>{t("legal_s4_p2")}</p>
        </section>
      </div>
    </>
  );
}
