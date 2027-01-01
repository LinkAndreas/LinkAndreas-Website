import React from "react";
import Link from "next/link";
import styles from "../styles/Section.module.css";

/**
 * A part of a page with its title on the left. `link` is an optional { label, href } below the title,
 * `close` moves it nearer to the part above, and `text` limits the line length of its paragraphs.
 */
export default function Section({ title, link, close, text, children }) {
  return (
    <section className={close ? `${styles.section} ${styles.close}` : styles.section}>
      <div className={styles.label}>
        <h2>{title}</h2>
        {link && <Link href={link.href}>{link.label}</Link>}
      </div>
      <div className={text ? styles.text : undefined}>{children}</div>
    </section>
  );
}
