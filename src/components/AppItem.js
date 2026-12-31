import React from "react";
import Image from "next/image";
import styles from "../styles/AppItem.module.css";

export default function AppItem({ name, website, appStore, webApp, icon, platforms, description }) {
  return (
    <li className={styles.appItem}>
      <Image className={styles.icon} src={icon} alt="" width={64} height={64} />
      <div className={styles.text}>
        <h3><a href={website ?? webApp}>{name}</a></h3>
        <p className={styles.description}>{description}</p>
        {platforms && <p className={styles.platforms}>{platforms}</p>}
      </div>
      <div className={styles.links}>
        {appStore && <a className={styles.primary} href={appStore} aria-label={`App Store page of ${name}`}>App Store</a>}
        {webApp && <a className={styles.primary} href={webApp} aria-label={`Open ${name}`}>Open</a>}
        {website && <a href={website} aria-label={`Website of ${name}`}>Website</a>}
      </div>
    </li>
  );
}
