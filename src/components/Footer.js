import React from "react";
import Link from "next/link";
import NavLink from "./NavLink.js";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Made by{" "}
        <NavLink className="inline" href="/about">
          Andreas Link
        </NavLink>{" "}
        in Karlsruhe
      </p>

      <p className={styles.legal}>
        <Link href="/imprint">Legal Notice</Link>
        <a href="https://www.iubenda.com/privacy-policy/86928215">Privacy Policy</a>
      </p>
    </footer>
  );
}
