import React from "react";
import { cv } from "../data/cv";
import { impactStats } from "../data/content";
import { useLang } from "../i18n";
import styles from "./Section.module.css";
import s from "./Impact.module.css";

// Large-scale management work, shown before the code.
// Platform names and metrics come from the CV data so both stay in sync.
export default function Impact() {
  const { lang, t, tr } = useLang();
  const platforms = (cv[lang] ?? cv.en).projects;
  return (
    <section id="impact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.sectionLabel}>// 01</p>
        <h2 className={styles.sectionTitle}>{t.sections.impact}</h2>
        <p className={s.intro}>{t.impact.intro}</p>
        <div className={s.stats}>
          {impactStats.map((st, i) => (
            <div key={i} className={s.stat}>
              <span className={s.value}>{tr(st.value)}</span>
              <span className={s.label}>{tr(st.label)}</span>
            </div>
          ))}
        </div>
        <ul className={s.platforms}>
          {platforms.map(([name, metric, desc]) => (
            <li key={name} className={s.platform}>
              <span className={s.pName}>{name}</span>
              <span className={s.pMetric}>{metric}</span>
              <span className={s.pDesc}>{desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
