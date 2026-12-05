import React from "react";
import { principles } from "../data/content";
import { useLang } from "../i18n";
import styles from "./Section.module.css";
import s from "./Principles.module.css";

export default function Principles() {
  const { t, tr } = useLang();
  return (
    <section id="howIWork" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.sectionLabel}>// 03</p>
        <h2 className={styles.sectionTitle}>{t.sections.howIWork}</h2>
        <ol className={s.list}>
          {principles.map((p, i) => (
            <li key={i} className={s.item}>
              <span className={s.index}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className={s.title}>{tr(p.title)}</h3>
                <p className={s.text}>{tr(p.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
