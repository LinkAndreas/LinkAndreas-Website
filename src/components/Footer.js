import React from "react";
import Link from "next/link";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Made by <Link href="/about">Andreas Link</Link> in Karlsruhe</p>
      <ul>
        <li><Link href="/imprint">Legal Notice</Link></li>
        <li><Link href="/privacy">Privacy Policy</Link></li>
        <li><a href="/rss.xml">RSS</a></li>
      </ul>
    </footer>
  );
}
