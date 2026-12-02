import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolio";
import { useTranslation } from "../locales";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  useEffect(() => {
    document.title = t("title_contact");
  }, [t]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2600);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = t("form_err_name");
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = t("form_err_email");
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = t("form_err_message");
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent anti-spam honeypot check
    if (values.honeypot) {
      setStatus("success");
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          subject: values.subject.trim() || "Contact Portfolio",
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("success");
      setValues({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t("contact_eyebrow")}</span>
        <h1 className="page-title">{t("contact_h1")}</h1>
        <p className="page-subtitle">{t("contact_subtitle")}</p>
      </header>

      <div className="contact-layout">
        {/* Left column: Direct email + practical context + links */}
        <div>
          <div className="direct-email-card">
            <span className="eyebrow">{t("contact_direct_eyebrow")}</span>
            <div className="email-address-display">{PROFILE.email}</div>

            <div className="email-actions">
              <button
                type="button"
                className={`btn-primary ${copied ? "copy-feedback" : ""}`}
                onClick={() => void handleCopyEmail()}
              >
                {copied ? t("contact_copied_btn") : t("contact_copy_btn")}
              </button>

              <a href={`mailto:${PROFILE.email}`} className="text-link">
                <span>{t("contact_mailto_link")}</span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? t("contact_copied_btn") : ""}
            </span>
          </div>

          <div className="contact-info-list">
            <div className="contact-info-row">
              <span className="spec-label">
                {t("contact_spec_availability_label")}
              </span>
              <span className="spec-value">
                {t("contact_spec_availability_val")}
              </span>
            </div>
            <div className="contact-info-row">
              <span className="spec-label">
                {t("contact_spec_location_label")}
              </span>
              <span className="spec-value">
                {t("contact_spec_location_val")}
              </span>
            </div>
            <div className="contact-info-row">
              <span className="spec-label">{t("contact_spec_scope_label")}</span>
              <span className="spec-value">{t("contact_spec_scope_val")}</span>
            </div>
            <div className="contact-info-row">
              <span className="spec-label">{t("contact_spec_reply_label")}</span>
              <span className="spec-value">{t("contact_spec_reply_val")}</span>
            </div>
          </div>

          <div className="contact-channels">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-link"
            >
              <span>LinkedIn</span>
              <span className="channel-meta">
                {t("contact_channel_linkedin_meta")} ↗
              </span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-link"
            >
              <span>GitHub ({PROFILE.githubUsername})</span>
              <span className="channel-meta">
                {t("contact_channel_github_meta")} ↗
              </span>
            </a>

            <a href={PROFILE.cvPath} download className="channel-link">
              <span>{t("contact_channel_cv_label")}</span>
              <span className="channel-meta">
                {t("contact_channel_cv_meta")} ↓
              </span>
            </a>
          </div>
        </div>

        {/* Right column: Sober validated form */}
        <section className="contact-form-card" aria-labelledby="form-heading">
          <h2 id="form-heading" className="form-title">
            {t("form_card_title")}
          </h2>
          <p className="form-subtitle">{t("form_card_subtitle")}</p>

          {status === "success" ? (
            <div className="form-alert success" role="status" style={{ marginTop: "1.5rem" }}>
              <strong>{t("form_success_title")}</strong>
              <p style={{ marginTop: "0.35rem" }}>{t("form_success_body")}</p>
              <div className="form-alert-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStatus("idle")}
                >
                  {t("form_reset_btn")}
                </button>
              </div>
            </div>
          ) : (
            <form
              className="editorial-form"
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
            >
              {status === "error" && (
                <div className="form-alert error" role="alert">
                  <strong>{t("form_error_title")}</strong>
                  <p style={{ marginTop: "0.25rem" }}>{t("form_error_body")}</p>
                </div>
              )}

              {/* Anti-spam honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-gotcha">Ne pas remplir</label>
                <input
                  id="contact-gotcha"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  <span>{t("form_name_label")} *</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="field-input"
                  placeholder={t("form_name_placeholder")}
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((prev) => ({ ...prev, name: val }));
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                />
                {errors.name && (
                  <span id="err-name" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  <span>{t("form_email_label")} *</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="field-input"
                  placeholder={t("form_email_placeholder")}
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "err-email" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((prev) => ({ ...prev, email: val }));
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                />
                {errors.email && (
                  <span id="err-email" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  <span>{t("form_subject_label")}</span>
                  <span className="field-optional">
                    {t("form_subject_optional")}
                  </span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field-input"
                  placeholder={t("form_subject_placeholder")}
                  value={values.subject}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, subject: e.target.value }))
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  <span>{t("form_message_label")} *</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className="field-textarea"
                  placeholder={t("form_message_placeholder")}
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValues((prev) => ({ ...prev, message: val }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                />
                {errors.message && (
                  <span id="err-message" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === "submitting"}
                  style={{ width: "100%" }}
                >
                  {status === "submitting"
                    ? t("form_submitting_btn")
                    : t("form_submit_btn")}
                </button>
              </div>

              <p className="form-privacy-note">
                {t("form_privacy_prefix")}{" "}
                <Link to="/confidentialite">{t("form_privacy_link")}</Link>.
              </p>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
