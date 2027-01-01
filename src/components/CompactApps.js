import React from "react";
import Image from "next/image";
import styles from "../styles/CompactApps.module.css";

/** Apps as small entries in two columns. */
export default function CompactApps({ apps }) {
  return (
    <ul className={styles.compactApps}>
      {apps.map((app) => <CompactApp key={app.name} app={app} />)}
    </ul>
  );
}

/** An app as a small entry without a picture; the whole entry is a link. */
function CompactApp({ app }) {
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
