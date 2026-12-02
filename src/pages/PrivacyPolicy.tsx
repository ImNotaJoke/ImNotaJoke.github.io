import { useEffect } from "react";
import { useTranslation } from "../locales";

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

      <div className="legal-document">
        <section className="legal-section">
          <h2>{t("privacy_s1_title")}</h2>
          <p>{t("privacy_s1_p1")}</p>
        </section>

        <section className="legal-section">
          <h2>{t("privacy_s2_title")}</h2>
          <p>{t("privacy_s2_p1")}</p>
          <ul className="legal-list">
            <li>{t("privacy_s2_li1")}</li>
            <li>{t("privacy_s2_li2")}</li>
            <li>{t("privacy_s2_li3")}</li>
          </ul>
          <p>{t("privacy_s2_p2")}</p>
        </section>

        <section className="legal-section">
          <h2>{t("privacy_s3_title")}</h2>
          <ul className="legal-list">
            <li>{t("privacy_s3_li1")}</li>
            <li>{t("privacy_s3_li2")}</li>
            <li>{t("privacy_s3_li3")}</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>{t("privacy_s4_title")}</h2>
          <p>{t("privacy_s4_p1")}</p>
          <p>{t("privacy_s4_p2")}</p>
          <ul className="legal-list">
            <li>{t("privacy_s4_li1")}</li>
            <li>{t("privacy_s4_li2")}</li>
            <li>{t("privacy_s4_li3")}</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>{t("privacy_s5_title")}</h2>
          <p>{t("privacy_s5_p1")}</p>
        </section>

        <section className="legal-section">
          <h2>{t("privacy_s6_title")}</h2>
          <p>{t("privacy_s6_p1")}</p>
          <p>{t("privacy_s6_p2")}</p>
        </section>
      </div>
    </>
  );
}
