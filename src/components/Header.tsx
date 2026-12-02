import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { PROFILE } from "../data/portfolio";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "../locales";

export default function Header() {
  const { lang, setLang, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span>{PROFILE.fullName}</span>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-role">{t("brand_role")}</span>
        </Link>

        <nav className="header-nav" aria-label="Navigation principale">
          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li>
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                {t("nav_home")}
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                {t("nav_about")}
              </NavLink>
            </li>
            <li>
              <NavLink to="/projects" className="nav-link" onClick={closeMenu}>
                {t("nav_projects")}
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                {t("nav_contact")}
              </NavLink>
            </li>
            <li className="mobile-cv-item">
              <a
                href={PROFILE.cvPath}
                download
                className="btn-secondary"
                style={{ width: "100%" }}
                onClick={closeMenu}
              >
                {t("nav_cv_download")}
              </a>
            </li>
          </ul>

          <div className="header-controls">
            <div
              className="lang-toggle"
              role="group"
              aria-label={t("lang_switch_label")}
            >
              <button
                type="button"
                className={`lang-btn ${lang === "fr" ? "active" : ""}`}
                onClick={() => setLang("fr")}
                aria-pressed={lang === "fr"}
              >
                FR
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? t("theme_switch_to_dark")
                  : t("theme_switch_to_light")
              }
              title={
                theme === "light"
                  ? t("theme_switch_to_dark")
                  : t("theme_switch_to_light")
              }
            >
              {theme === "light" ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>

            <a
              href={PROFILE.cvPath}
              download
              className="cv-header-link"
              title={t("nav_cv_download")}
            >
              {t("nav_cv_short")}
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t("nav_menu_close") : t("nav_menu_open")}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
