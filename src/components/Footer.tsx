import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolio";
import { useTranslation } from "../locales";

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand-title">{PROFILE.fullName}</div>
            <p className="footer-brand-desc">{t("footer_desc")}</p>
          </div>

          <div>
            <div className="footer-col-title">{t("footer_col_nav")}</div>
            <ul className="footer-links">
              <li>
                <Link to="/">{t("nav_home")}</Link>
              </li>
              <li>
                <Link to="/about">{t("nav_about")}</Link>
              </li>
              <li>
                <Link to="/projects">{t("nav_projects")}</Link>
              </li>
              <li>
                <Link to="/contact">{t("nav_contact")}</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">{t("footer_col_links")}</div>
            <ul className="footer-links">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.lensUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  lens.suliverse.fr ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
              <li>
                <a href={PROFILE.cvPath} download>
                  {t("nav_cv_download")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} {PROFILE.fullName}. {t("footer_rights")}
          </p>
          <nav className="footer-legal-links" aria-label="Informations légales">
            <Link to="/mentions-legales">{t("footer_legal_notice")}</Link>
            <Link to="/confidentialite">{t("footer_privacy_policy")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
