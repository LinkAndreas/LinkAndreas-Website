import React from 'react';
import Head from "next/head";
import { authorJsonLd, jsonLd, pageSeo, previewImage, SITE_URL } from "../../util/seo.js";
import { articles } from "../../data/ArticleData.js";
import renderLinkPreview from "../../util/LinkPreview.js";
import articleHtml from "../../util/articleHtml.js";
import ArticlePager from "../../components/ArticlePager.js";
import styles from "../../styles/[id].module.css";

export async function getStaticPaths() {
  if (process.env.SKIP_BUILD_STATIC_GENERATION) {
    return {
      paths: [],
      fallback: 'blocking',
    }
  }

  const paths = articles.map((article) => ({
    params: { id: article.id },
  }))

  return {
    paths: paths,
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const id = params.id
  const index = articles.findIndex(article => article.id === id);
  const { title, metaDescription, markdown } = articles[index];

  await renderLinkPreview(id, title);

  const article = { id, title, metaDescription, html: articleHtml(markdown) };
  // The list is sorted newest first.
  return { props: { article, newer: teaser(articles[index - 1]), older: teaser(articles[index + 1]) } };
}

function teaser(article) {
  return article ? { id: article.id, title: article.title } : null;
}

export default function Article({ article, newer, older }) {
  // Article IDs are their publication dates (YYYY-MM-DD).
  const preview = previewImage(article.id, article.title);

  return (
    <>
      <Head>
          {/* Next SEO tags */}
          {
            pageSeo({
              title: article.title,
              description: article.metaDescription,
              path: `/articles/${article.id}`,
              images: [preview],
              article: { publishedTime: article.id, authors: [`${SITE_URL}/about`] },
            })
          }
          {
            jsonLd({
              "@type": "BlogPosting",
              headline: article.title,
              description: article.metaDescription,
              image: preview.url,
              datePublished: article.id,
              author: authorJsonLd,
              mainEntityOfPage: `${SITE_URL}/articles/${article.id}`,
            })
          }
      </Head>
      <div className={styles.articleContainer} dangerouslySetInnerHTML={{ __html: article.html }} />
      <ArticlePager newer={newer} older={older} />
    </>
  );
}
