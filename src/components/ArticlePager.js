import React from "react";
import Link from "next/link";
import styles from "../styles/ArticlePager.module.css";

/** Links at the end of an article. `newer` and `older` are { id, title }, or null at either end of the list. */
export default function ArticlePager({ newer, older }) {
  return (
    <nav className={styles.articlePager} aria-label="More articles">
      <ul>
        {older && <PagerItem label="Older article" {...older} />}
        {newer && <PagerItem label="Newer article" {...newer} />}
      </ul>
      <Link href="/articles">All articles</Link>
    </nav>
  );
}

function PagerItem({ label, id, title }) {
  return (
    <li>
      <p>{label}</p>
      <Link href={`/articles/${id}`}>{title}</Link>
    </li>
  );
}
