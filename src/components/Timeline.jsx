import React from "react";
import { timeline } from "../data/content";
import { useLang } from "../i18n";
import styles from "./Section.module.css";
import s from "./Timeline.module.css";

export default function Timeline() {
  const { t, tr } = useLang();
  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.sectionLabel}>// 04</p>
        <h2 className={styles.sectionTitle}>{t.sections.timeline}</h2>
        <ul className={s.list}>
          {timeline.map((item, i) => (
            <li key={i} className={s.row}>
              <span className={s.period}>{tr(item.period)}</span>
              <span className={s.role}>{tr(item.role)}</span>
              <span className={s.org}>{tr(item.org)}</span>
            </li>
          ))}
        </ul>
        <a href="#cv" className={s.cvLink}>
          {t.timeline.fullCv}
        </a>
      </div>
    </section>
  );
}
