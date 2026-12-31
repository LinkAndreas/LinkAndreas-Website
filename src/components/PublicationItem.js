import React, { Fragment } from "react";
import { AUTHOR } from "../util/seo.js";
import LinkButtons from "./LinkButtons.js";
import styles from "../styles/PublicationItem.module.css";

export default function PublicationItem({ year, title, authors, venue, award, summary, doi, pdf, pdfSize, video, bibTeX }) {
  const doiUrl = doi && `https://doi.org/${doi}`;
  const links = [
    { label: `PDF, ${pdfSize} MB`, href: pdf, primary: true },
    doiUrl && { label: "ACM", href: doiUrl, ariaLabel: "ACM Digital Library" },
    video && { label: "Video", href: video },
    { label: "BibTeX", href: bibTeX },
  ].filter(Boolean);

  return (
    <li className={styles.publicationItem}>
      <p className={styles.year}>{year}</p>
      <div>
        <h3><a href={doiUrl ?? pdf}>{title}</a></h3>
        {authors.length > 1 && (
          <p className={styles.details}>
            {authors.map((author, index) => (
              <Fragment key={author}>
                {index > 0 && (index === authors.length - 1 ? " and " : ", ")}
                {author === AUTHOR ? <strong>{author}</strong> : author}
              </Fragment>
            ))}
          </p>
        )}
        <p className={styles.details}>{venue}</p>
        {award && <p className={styles.award}>{award}</p>}
        <p className={styles.summary}>{summary}</p>
        <LinkButtons links={links} />
      </div>
    </li>
  );
}
