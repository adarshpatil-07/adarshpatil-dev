import { useEffect, useRef, useState, type FormEvent } from "react";
import { Footer } from "@/components/portfolio/Footer";
import { Articles } from "@/components/portfolio/Articles";
import { VisitorCount } from "@/components/portfolio/VisitorCount";
import { portfolio } from "@/data/portfolio";

const profileSocials = portfolio.socials.filter((social) => social.type !== "email");

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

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

  return (
    <section id="contact" className="site-section contact-section">
      <div className="section-inner">
        <h2 className="section-title">{portfolio.copy.contact.title}</h2>
        <p className="section-subtitle">{portfolio.copy.contact.subtitle}</p>
        <a className="contact-mail" href={`mailto:${portfolio.email}`}>
          {portfolio.email}
        </a>
        <p>{portfolio.copy.contact.responseTime}</p>
        <div className="contact-buttons">
          <button className="site-button site-button-outline" type="button" onClick={copyEmail}>
            {copied ? portfolio.copy.contact.copiedLabel : portfolio.copy.contact.copyEmailLabel}
          </button>
          <a className="site-button site-button-red" href="/contact">
            {portfolio.copy.contact.contactButtonLabel}
          </a>
        </div>
        <ul className="contact-socials">
          {profileSocials.map((social) => (
            <li key={social.type}>
              <a className="ul" href={social.href} target="_blank" rel="noopener">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="contact-inline-feature">
          <VisitorCount />
          <Articles />
        </div>
        <Footer embedded />
      </div>
    </section>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const isKeyEmpty =
    !portfolio.web3FormsAccessKey.trim() || portfolio.web3FormsAccessKey.startsWith("YOUR_");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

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
    if (isKeyEmpty) {
      return portfolio.copy.contact.form.missingKeyMessage;
    }
    if (status === "error") {
      return portfolio.copy.contact.form.errorMessage;
    }
    return portfolio.copy.contact.form.idleMessage;
  }

  return (
    <section className="route-shell">
      <div className="route-contact-form">
        <h1>{portfolio.copy.contact.form.title}</h1>
        <p>{portfolio.copy.contact.form.introduction}</p>
        <form onSubmit={handleSubmit}>
          <input type="hidden" name="access_key" value={portfolio.web3FormsAccessKey} />
          <input type="hidden" name="subject" value={portfolio.copy.contact.form.subject} />
          <div className="form-names">
            <input
              name="name"
              placeholder={portfolio.copy.contact.form.namePlaceholder}
              aria-label={portfolio.copy.contact.form.nameLabel}
              required
            />
            <input
              type="email"
              name="email"
              placeholder={portfolio.copy.contact.form.emailPlaceholder}
              aria-label={portfolio.copy.contact.form.emailLabel}
              required
            />
          </div>
          <input
            name="subject_line"
            placeholder={portfolio.copy.contact.form.subjectPlaceholder}
            aria-label={portfolio.copy.contact.form.subjectLabel}
            required
          />
          <textarea
            name="message"
            placeholder={portfolio.copy.contact.form.messagePlaceholder}
            aria-label={portfolio.copy.contact.form.messageLabel}
            required
          />
          <div className="form-submit-row">
            <p className="form-status" role="status">
              {getStatusMessage()}
            </p>
            <button
              className="site-button site-button-red"
              type="submit"
              disabled={status === "sending"}
            >
              {portfolio.copy.contact.form.submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
