import React from "react";
import Head from "next/head";
import { pageSeo, previewImage } from "../../util/seo.js";
import renderLinkPreview from "../../util/LinkPreview.js";
import { articles } from "../../data/ArticleData.js";
import ArticleItem from "../../components/ArticleItem.js";
import styles from "../../styles/Articles.module.css";

export async function getStaticProps() {
  await renderLinkPreview("articles", "Articles", "iOS, Swift and automation");
  return { props: {} };
}

export default function Articles() {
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
          {articles.map((article, index) => (
            <ArticleItem
              key={index}
              id={article.id}
              date={formatDate(new Date(Date.parse(article.date)))}
              title={article.title}
              body={
                <div>
                  {
                    article.description
                      .split("\n\n")
                      .map((line, index) => (
                        <p key={index}>{line}</p>
                      ))
                  }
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
  const options = { year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString('en-US', options);
}
