import React from "react";
import Image from "next/image";
import styles from "../styles/CompactApp.module.css";

/** An app as a small entry without a picture; the whole entry is a link. */
export default function CompactApp({ app }) {
  const { name, description, icon, platforms, website, appStore, webApp } = app;
  const availability = webApp ? "In your browser" : appStore ? platforms : `Coming soon for ${platforms}`;

  return (
    <li>
      <a className={styles.compactApp} href={website ?? webApp}>
        <Image src={icon} alt="" width={56} height={56} />
        <span>
          <strong>{name}</strong>
          <span className={styles.description}>{description}</span>
          <span className={styles.availability}>{availability}</span>
        </span>
      </a>
    </li>
  );
}
