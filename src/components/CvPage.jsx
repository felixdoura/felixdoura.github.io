import React from "react";
import { cv } from "../data/cv";
import { useLang } from "../i18n";
import s from "./CvPage.module.css";

const PDF = {
  es: "/cv/CV_Felix_Doura_ESP.pdf",
  en: "/cv/CV_Felix_Doura_ENG.pdf",
};

function Job({ role, org, dates, children }) {
  return (
    <div className={s.job}>
      <div className={s.jobHead}>
        <strong className={s.jobRole}>{role}</strong>
        <span className={s.jobDates}>{dates}</span>
      </div>
      <div className={s.jobOrg}>{org}</div>
      {children}
    </div>
  );
}

export default function CvPage() {
  const { lang, t } = useLang();
  const d = cv[lang] ?? cv.en;
  const other = lang === "es" ? "en" : "es";

  return (
    <div className={s.page}>
      <div className={s.toolbar}>
        <a href="#" className={s.back}>{t.cvPage.back}</a>
        <div className={s.actions}>
          <a href={`#cv/${other}`} className={s.secondary}>{t.cvPage.otherLang}</a>
          <a href={PDF[lang]} download className={s.primary}>{t.cvPage.download}</a>
        </div>
      </div>

      <article className={s.sheet}>
        <header className={s.header}>
          <h1 className={s.name}>Felix Doura</h1>
          <p className={s.title}>{d.title}</p>
          <p className={s.contact}>{d.contact.join("  |  ")}</p>
        </header>

        <section>
          <h2 className={s.h2}>{d.headings.summary}</h2>
          <p className={s.p}>{d.summary}</p>
        </section>

        <section>
          <h2 className={s.h2}>{d.headings.projects}</h2>
          <div className={s.projects}>
            {d.projects.map(([name, metric, desc]) => (
              <div key={name} className={s.project}>
                <div className={s.projectHead}>
                  <strong>{name}</strong>
                  <span className={s.metric}>{metric}</span>
                </div>
                <p className={s.p}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={s.h2}>{d.headings.skills}</h2>
          <dl className={s.skills}>
            {d.skills.map(([k, v]) => (
              <div key={k} className={s.skillRow}>
                <dt>{k}:</dt> <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={s.h2}>{d.headings.experience}</h2>
          {d.experience.map((j) => (
            <Job key={j.role + j.dates} {...j}>
              <ul className={s.ul}>
                {j.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </Job>
          ))}
        </section>

        <section>
          <h2 className={s.h2}>{d.headings.other}</h2>
          <ul className={s.compact}>
            {d.other.map((j) => (
              <li key={j.role + j.dates}>
                <span>
                  <strong>{j.role}</strong>, {j.org.split(" – ")[0]}
                </span>
                <span className={s.jobDates}>{j.dates}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className={s.twoCol}>
          <section>
            <h2 className={s.h2}>{d.headings.education}</h2>
            {d.education.map((e) => (
              <div key={e.title} className={s.edu}>
                <strong>{e.title}</strong>
                <div className={s.jobOrg}>{e.org} | {e.dates}</div>
              </div>
            ))}
          </section>

          <section>
            <h2 className={s.h2}>{d.headings.certifications}</h2>
            <ul className={s.ul}>
              {d.certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
        </div>

        <section>
          <h2 className={s.h2}>{d.headings.languages}</h2>
          <p className={s.p}>{d.languages}</p>
        </section>
      </article>
    </div>
  );
}
