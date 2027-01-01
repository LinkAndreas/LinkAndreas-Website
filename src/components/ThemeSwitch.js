import React from "react";
import { switchTheme } from "../util/theme.js";
import styles from "../styles/ThemeSwitch.module.css";

const LABEL = "Switch between light and dark mode";

/** Shows the mode it switches to: a sun in dark mode, a moon in light mode. */
export default function ThemeSwitch({ className }) {
  return (
    <button className={`${styles.themeSwitch} ${className}`} type="button" onClick={switchTheme} aria-label={LABEL} title={LABEL}>
      <svg className={styles.sun} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.25" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      <svg className={styles.moon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.2A8.75 8.75 0 0 1 9.8 3.5a8.75 8.75 0 1 0 10.7 10.7Z" />
      </svg>
    </button>
  );
}
