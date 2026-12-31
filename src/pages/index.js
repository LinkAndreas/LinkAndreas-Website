import fs from 'fs';
import RSS from "rss";
import Head from "next/head";
import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { articles } from '../data/ArticleData';
import { SITE_URL } from '../util/seo.js';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/articles');
  }, [router]);

  // The web server redirects / to /articles (docker/Caddyfile); this page is the fallback without it.
  return (
    <Head>
      <title>Andreas Link</title>
      <link rel="canonical" href={`${SITE_URL}/articles`} />
      <meta httpEquiv="refresh" content="0; url=/articles" />
    </Head>
  );
}

export async function getStaticProps() {
  const rssFeed = generateRssFeed();
  fs.writeFileSync('./public/rss.xml', rssFeed);
  fs.writeFileSync('./public/sitemap.xml', generateSitemap());
  return { props: {} };
}

function generateRssFeed() {
  const feed = new RSS({
    title: 'linkandreas.de',
    site_url: SITE_URL,
    feed_url: `${SITE_URL}/rss.xml`,
  });

  articles.forEach(article => {
    feed.item({
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/articles/${article.id}`,
      date: article.date,
    });
  });

  return feed.xml({ indent: true });
}

function generateSitemap() {
  const pages = ['/articles', '/apps', '/publications', '/about', '/imprint', '/privacy'].map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
  const posts = articles.map(({ id }) => `  <url><loc>${SITE_URL}/articles/${id}</loc><lastmod>${id}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...posts].join('\n')}
</urlset>
`;
}
