import React from "react";
import styles from "../styles/LinkButtons.module.css";

/** A row of links that look like buttons. `links` is a list of { label, href, ariaLabel, primary }. */
export default function LinkButtons({ links }) {
  return (
    <div className={styles.linkButtons}>
      {links.map(({ label, href, ariaLabel, primary }) => (
        <a key={label} className={primary ? styles.primary : undefined} href={href} aria-label={ariaLabel}>{label}</a>
      ))}
    </div>
  );
}
