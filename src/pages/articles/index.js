import React from "react";
import Head from "next/head";
import { pageSeo, previewImage } from "../../util/seo.js";
import renderLinkPreview from "../../util/LinkPreview.js";
import { articles } from "../../data/ArticleData.js";
import ArticleItem from "../../components/ArticleItem.js";
import styles from "../../styles/Articles.module.css";

export async function getStaticProps() {
  await renderLinkPreview("articles", "Articles", "iOS, Swift and automation");

  // Only what the list shows, so that the page doesn't load the text of every article.
  const items = articles.map(({ id, date, title, description }) => ({
    id,
    date: formatDate(new Date(date)),
    title,
    paragraphs: description.split("\n\n"),
  }));
  return { props: { items } };
}

export default function Articles({ items }) {
  return (
    <>
      <Head>
          {/* Next SEO tags */}
          {
            pageSeo({
              title: "Articles on iOS and Swift Development – Andreas Link",
              description: "Articles by Andreas Link on iOS and macOS development: SwiftUI, modular app architecture, networking, and automating tests and releases with GitHub Actions.",
              path: "/articles",
              images: [previewImage("articles", "Andreas Link: Articles")],
            })
          }
      </Head>
      <div className={styles.articlesContainer}>
        <h1 className="visually-hidden">Articles</h1>
        <div>
          {items.map(({ id, date, title, paragraphs }) => (
            <ArticleItem
              key={id}
              id={id}
              date={date}
              title={title}
              body={
                <div>
                  {paragraphs.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              }
            />
          ))}
        </div>
      </div>
    </>
  );
}

function formatDate(date) {
  const options = { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" };
  return date.toLocaleDateString('en-US', options);
}
