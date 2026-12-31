import React from "react";
import Image from "next/image";
import styles from "../styles/AppItem.module.css";

export default function AppItem({ name, url, icon, platforms, description }) {
  return (
    <li className={styles.appItem}>
      <Image className={styles.icon} src={icon} alt="" width={72} height={72} />
      <div>
        <h3><a href={url}>{name}</a></h3>
        <p className={styles.platforms}>{platforms}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </li>
  );
}
