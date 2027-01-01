import React from "react";
import Head from "next/head";
import { pageSeo, previewImage } from "../../util/seo.js";
import renderLinkPreview from "../../util/LinkPreview.js";
import { articles } from "../../data/ArticleData.js";
import ArticleItem from "../../components/ArticleItem.js";
import PageHeader from "../../components/PageHeader.js";
import Section from "../../components/Section.js";

export async function getStaticProps() {
  await renderLinkPreview("articles", "Articles", "iOS, Swift and automation");

  // Only what the list shows, so that the page doesn't load the text of every article.
  const items = articles.map(({ id, title, metaDescription }) => ({
    id,
    title,
    summary: metaDescription,
    date: new Date(id).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" }),
  }));
  // IDs start with the year, and the list is sorted newest first.
  const years = [...new Set(items.map(({ id }) => id.slice(0, 4)))]
    .map((year) => ({ year, items: items.filter(({ id }) => id.startsWith(year)) }));
  return { props: { years } };
}

export default function Articles({ years }) {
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
      <PageHeader title="Articles">
        On iOS and macOS development: SwiftUI, app architecture, and automating tests and releases.
      </PageHeader>
      {years.map(({ year, items }) => (
        <Section key={year} title={year} close>
          <ul>
            {items.map((item) => <ArticleItem key={item.id} {...item} />)}
          </ul>
        </Section>
      ))}
    </>
  );
}
