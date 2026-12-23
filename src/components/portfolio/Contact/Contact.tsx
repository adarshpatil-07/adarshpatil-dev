import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon, SocialIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import "./Contact.css";

export function Contact() {
  return (
    <section className="section-band connect-section" id="contact">
      <div className="connect-copy">
        <h2 className="section-label section-label--plain">{portfolio.copy.contact.title}</h2>
        <p className="section-sub">{portfolio.copy.contact.subtitle}</p>
      </div>

      <Link className="pill" to="/contact">
        <span>{portfolio.copy.contact.ctaLabel}</span>
        <ArrowRightIcon />
      </Link>

      <div className="socials-row">
        {portfolio.socials.map((social) => (
          <a
            key={social.type}
            href={social.href}
            aria-label={social.label}
            title={social.label}
            target={social.type === "email" ? undefined : "_blank"}
            rel={social.type === "email" ? undefined : "noopener noreferrer"}
          >
            <SocialIcon type={social.type} />
          </a>
        ))}
      </div>
    </section>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  const isKeyEmpty =
    !portfolio.web3FormsAccessKey.trim() || portfolio.web3FormsAccessKey.startsWith("YOUR_");

  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (isKeyEmpty) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      });

      if (!response.ok) throw new Error("Submission failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  function getStatusMessage() {
    if (status === "success") return portfolio.copy.contact.form.successMessage;
    if (status === "sending") return portfolio.copy.contact.form.sendingMessage;
    if (isKeyEmpty && status === "error") {
      return portfolio.copy.contact.form.missingKeyMessage;
    }
    if (status === "error") {
      return portfolio.copy.contact.form.errorMessage;
    }
    return portfolio.copy.contact.form.idleMessage;
  }

  const statusClass =
    status === "error"
      ? "form-status form-status--error"
      : status === "success"
        ? "form-status form-status--success"
        : "form-status";

  return (
    <div className="contact-layout">
      <div className="contact-meta-card">
        <p className="contact-email-text">{portfolio.email}</p>
        <div className="hero-cta" style={{ marginBottom: 0 }}>
          <button type="button" className="pill" onClick={copyEmail}>
            {copied ? portfolio.copy.contact.copiedLabel : portfolio.copy.contact.copyEmailLabel}
          </button>
          <a className="pill" href={`mailto:${portfolio.email}`}>
            {portfolio.copy.contact.directEmailLabel}
          </a>
        </div>
        <div className="socials-row">
          {portfolio.socials.map((social) => (
            <a
              key={social.type}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              target={social.type === "email" ? undefined : "_blank"}
              rel={social.type === "email" ? undefined : "noopener noreferrer"}
            >
              <SocialIcon type={social.type} />
            </a>
          ))}
        </div>
      </div>

      <div className="contact-form-card">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="hidden" name="access_key" value={portfolio.web3FormsAccessKey} />
          <input type="hidden" name="subject" value={portfolio.copy.contact.form.subject} />

          <div className="form-row-two">
            <div className="field-group">
              <label className="field-label" htmlFor="contact-name">
                {portfolio.copy.contact.form.nameLabel}
              </label>
              <input
                id="contact-name"
                className="field-input"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={portfolio.copy.contact.form.namePlaceholder}
                required
                aria-required="true"
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="contact-email">
                {portfolio.copy.contact.form.emailLabel}
              </label>
              <input
                id="contact-email"
                className="field-input"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={portfolio.copy.contact.form.emailPlaceholder}
                required
                aria-required="true"
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="contact-subject">
              {portfolio.copy.contact.form.subjectLabel}
            </label>
            <input
              id="contact-subject"
              className="field-input"
              name="subject_line"
              type="text"
              placeholder={portfolio.copy.contact.form.subjectPlaceholder}
              required
              aria-required="true"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="contact-message">
              {portfolio.copy.contact.form.messageLabel}
            </label>
            <textarea
              id="contact-message"
              className="field-textarea"
              name="message"
              placeholder={portfolio.copy.contact.form.messagePlaceholder}
              required
              aria-required="true"
            />
          </div>

          <div className="form-footer">
            <p className={statusClass} role="status" aria-live="polite">
              {getStatusMessage()}
            </p>
            <button
              type="submit"
              className="pill pill-solid"
              disabled={status === "sending"}
            >
              {portfolio.copy.contact.form.submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
