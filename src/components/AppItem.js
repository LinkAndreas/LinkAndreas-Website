import React from "react";
import Image from "next/image";
import styles from "../styles/AppItem.module.css";

export default function AppItem({ name, website, appStore, icon, platforms, description }) {
  return (
    <li className={styles.appItem}>
      <Image className={styles.icon} src={icon} alt="" width={72} height={72} />
      <div>
        <h3>{name}</h3>
        <p className={styles.platforms}>{platforms}</p>
        <p className={styles.description}>{description}</p>
        <p className={styles.links}>
          {website && <a href={website} aria-label={`Website of ${name}`}>Website</a>}
          {appStore && <a href={appStore} aria-label={`App Store page of ${name}`}>App Store</a>}
        </p>
      </div>
    </li>
  );
}
