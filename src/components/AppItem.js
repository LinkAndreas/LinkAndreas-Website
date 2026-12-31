import React from "react";
import Image from "next/image";
import LinkButtons from "./LinkButtons.js";
import styles from "../styles/AppItem.module.css";

export default function AppItem({ name, website, appStore, webApp, icon, platforms, description }) {
  const links = [
    appStore && { label: "App Store", href: appStore, ariaLabel: `App Store page of ${name}`, primary: true },
    webApp && { label: "Open", href: webApp, ariaLabel: `Open ${name}`, primary: true },
    website && { label: "Website", href: website, ariaLabel: `Website of ${name}` },
  ].filter(Boolean);

  return (
    <li className={styles.appItem}>
      <Image className={styles.icon} src={icon} alt="" width={64} height={64} />
      <div className={styles.text}>
        <h3><a href={website ?? webApp}>{name}</a></h3>
        <p className={styles.description}>{description}</p>
        {platforms && <p className={styles.platforms}>{platforms}</p>}
      </div>
      <div className={styles.links}>
        <LinkButtons links={links} />
      </div>
    </li>
  );
}
