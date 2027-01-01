import React from "react";
import Link from "next/link";
import styles from "../styles/ArticleItem.module.css";

/** An article in a list; the whole entry is a link. `id` is its publication date (YYYY-MM-DD). */
export default function ArticleItem({ id, title, summary, date }) {
  return (
    <li className={styles.articleItem}>
      <Link href={`/articles/${id}`}>
        <h3>{title}</h3>
        <time dateTime={id}>{date}</time>
        {summary && <p>{summary}</p>}
      </Link>
    </li>
  );
}
