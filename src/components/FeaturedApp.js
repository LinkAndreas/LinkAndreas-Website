import React from "react";
import Image from "next/image";
import LinkButtons from "./LinkButtons.js";
import styles from "../styles/FeaturedApp.module.css";

/** An app with a large picture. `app` is its entry in AppData.js, the rest comes from FeaturedApps.js. */
export default function FeaturedApp({ app, look, wide, pictures, priority }) {
  const { name, description, platforms, icon, website, appStore } = app;
  const links = [
    appStore && { label: "App Store", href: appStore, ariaLabel: `App Store page of ${name}`, primary: true },
    { label: "Website", href: website, ariaLabel: `Website of ${name}` },
  ].filter(Boolean);

  return (
    <li className={[styles.featuredApp, styles[look], wide && styles.wide].filter(Boolean).join(" ")}>
      <div className={styles.stage}>
        {pictures.map(({ src, alt }) => <Image key={alt} src={src} alt={alt} priority={priority} />)}
      </div>
      <div className={styles.caption}>
        <div className={styles.title}>
          <Image src={icon} alt="" width={48} height={48} />
          <div>
            <h3><a href={website}>{name}</a></h3>
            <p className={styles.platforms}>{appStore ? platforms : `Coming soon for ${platforms}`}</p>
          </div>
        </div>
        <p className={styles.description}>{description}</p>
        <div className={styles.links}>
          <LinkButtons links={links} />
        </div>
      </div>
    </li>
  );
}
