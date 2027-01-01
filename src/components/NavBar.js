import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/NavBar.module.css";

const navItems = [
  { label: "Articles", href: "/articles" },
  { label: "Apps", href: "/apps" },
  { label: "Publications", href: "/publications" },
  { label: "About", href: "/about" },
];

export default function NavBar() {
  const { pathname } = useRouter();

  /** "page" for the page itself, "true" for a page below it, such as an article. */
  function ariaCurrent(href) {
    if (pathname === href) return "page";
    return href !== "/" && pathname.startsWith(`${href}/`) ? "true" : undefined;
  }

  return (
    <header className={styles.header}>
      <div className={styles.navBar}>
        <Link className={styles.name} href="/" aria-current={ariaCurrent("/")}>Andreas Link</Link>
        <nav aria-label="Main">
          <ul>
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} aria-current={ariaCurrent(href)}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
