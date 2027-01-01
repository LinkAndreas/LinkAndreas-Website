import React from "react";
import styles from "../styles/PageHeader.module.css";

/** The title of a page and a sentence or two about it. */
export default function PageHeader({ title, children }) {
  return (
    <header className={styles.pageHeader}>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
