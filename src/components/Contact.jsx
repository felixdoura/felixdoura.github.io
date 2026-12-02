import React, { useState } from "react";
import { personal } from "../data/content";
import { useLang } from "../i18n";
import styles from "./Section.module.css";
import s from "./Contact.module.css";

// The site is static, so the form is delivered by FormSubmit
// (formsubmit.co), which forwards each submission to this address.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${personal.email}`;

const links = [
  { label: "email", href: `mailto:${personal.email}`, text: personal.email },
  { label: "linkedin", href: personal.linkedin, text: "in/felixdoura" },
  { label: "github", href: personal.github, text: "github.com/felixdoura" },
  { label: "instagram", href: personal.instagram, text: "@felixdoura.dev" },
  { label: "x", href: personal.x, text: "@felixdouradev" },
];

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function ContactForm() {
  const { t } = useLang();
  const f = t.contact.form;
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.target.elements._honey.value) return; // bots fill the hidden field
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          _subject: `Contacto desde el portfolio: ${values.name}`,
          _replyto: values.email,
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error("send failed");
      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={s.form}>
        <p className={s.sent}>{f.sent}</p>
        <button className={s.again} onClick={() => setStatus("idle")}>{f.again}</button>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <p className={s.formTitle}>{f.title}</p>
      <label className={s.field}>
        <span>{f.name}</span>
        <input name="name" type="text" required autoComplete="name" value={values.name} onChange={onChange} />
      </label>
      <label className={s.field}>
        <span>{f.email}</span>
        <input name="email" type="email" required autoComplete="email" value={values.email} onChange={onChange} />
      </label>
      <label className={s.field}>
        <span>{f.message}</span>
        <textarea name="message" required rows={5} placeholder={f.placeholder} value={values.message} onChange={onChange} />
      </label>
      <input type="text" name="_honey" className={s.honey} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className={s.submit} disabled={status === "sending"}>
        {status === "sending" ? f.sending : f.send}
      </button>
      {status === "error" && <p className={s.error}>{f.error}</p>}
    </form>
  );
}

export default function Contact() {
  const { t } = useLang();
  const waText = encodeURIComponent(t.contact.waText);
  return (
    <>
      <section id="contact" className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.sectionLabel}>// 05</p>
          <h2 className={styles.sectionTitle}>{t.sections.contact}</h2>
          <div className={s.grid}>
            <div>
              <p className={s.intro}>
                {t.contact.intro}
                <br />
                {t.contact.cta}
              </p>
              <a
                href={`https://wa.me/${personal.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
                className={s.whatsapp}
              >
                <WhatsAppIcon />
                {t.contact.whatsapp}
              </a>
              <div className={s.links}>
                {links.map((l) => (
                  <a key={l.label} href={l.href} target={l.label !== "email" ? "_blank" : undefined} rel="noreferrer" className={s.link}>
                    <span className={s.linkLabel}>{l.label}</span>
                    <span className={s.linkText}>{l.text}</span>
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <footer className={s.footer}>
        <span className={s.footerText}>felix doura © {new Date().getFullYear()}</span>
        <span className={s.footerText}>↑↑↓↓←→←→ B A</span>
        <span className={s.footerText}>{t.contact.builtWith}</span>
      </footer>
    </>
  );
}
