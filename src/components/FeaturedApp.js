import React from "react";
import Image from "next/image";
import LinkButtons from "./LinkButtons.js";
import styles from "../styles/FeaturedApp.module.css";

/** An app with a large picture. `app` is its entry in AppData.js, the rest comes from FeaturedApps.js. */
export default function FeaturedApp({ app, look, wide, pictures, priority }) {
  const { name, description, platforms, website, appStore } = app;
  const links = [
    appStore && { label: "App Store", href: appStore, ariaLabel: `App Store page of ${name}`, primary: true },
    { label: "Website", href: website, ariaLabel: `Website of ${name}` },
  ].filter(Boolean);

  return (
    <li className={wide ? `${styles.featuredApp} ${styles.wide}` : styles.featuredApp}>
      <div className={`${styles.stage} ${styles[look]}`}>
        {pictures.map(({ src, alt }) => <Image key={alt} src={src} alt={alt} priority={priority} />)}
      </div>
      <div className={styles.caption}>
        <div>
          <h3><a href={website}>{name}</a></h3>
          <p className={styles.description}>{description}</p>
          <p className={styles.platforms}>{appStore ? platforms : `Coming soon for ${platforms}`}</p>
        </div>
        <div className={styles.links}>
          <LinkButtons links={links} />
        </div>
      </div>
    </li>
  );
}
