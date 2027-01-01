import fs from 'fs';
import RSS from "rss";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { articles } from '../data/ArticleData';
import { appCategories } from "../data/AppData.js";
import { featuredApps } from "../data/FeaturedApps.js";
import { SITE_URL, authorJsonLd, jsonLd, pageSeo, previewImage } from '../util/seo.js';
import renderLinkPreview from "../util/LinkPreview.js";
import CompactApp from "../components/CompactApp.js";
import EmailLink from "../components/EmailLink.js";
import FeaturedApp from "../components/FeaturedApp.js";
import ProfileLinks from "../components/ProfileLinks.js";
import styles from "../styles/Home.module.css";

import portrait from "../../public/images/about_avatar.jpg";

const NUMBER_OF_ARTICLES = 3;

const apps = appCategories.flatMap((category) => category.apps);
const moreApps = apps.filter(({ name }) => !featuredApps.some((featured) => featured.name === name));

export default function Home({ latestArticles }) {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Andreas Link – Apps for iPhone, iPad and Mac",
            description: "Andreas Link is a Senior Software Engineer in Karlsruhe who builds apps for iPhone, iPad and Mac, such as Breathia, Timity and Licenses, and writes about Swift development.",
            path: "/",
            images: [previewImage("home", "Andreas Link: Apps for iPhone, iPad and Mac")],
          })
        }
        {jsonLd({ ...authorJsonLd, jobTitle: "Senior Software Engineer" })}
      </Head>
      <div className={styles.home}>
        <div className={styles.intro}>
          <div>
            <h1>I build apps for iPhone, iPad and Mac.</h1>
            <p>
              I’m Andreas Link, Senior Software Engineer at adesso&nbsp;SE in Karlsruhe. In my own time, I make the apps
              below and write about what I learn along the way.
            </p>
            <ProfileLinks />
          </div>
          <Image className={styles.portrait} src={portrait} alt="Andreas Link" priority />
        </div>

        <section>
          <h2>Apps</h2>
          <ul className={styles.featured}>
            {featuredApps.map((featured, index) => (
              <FeaturedApp
                key={featured.name}
                app={apps.find(({ name }) => name === featured.name)}
                priority={index === 0}
                {...featured}
              />
            ))}
          </ul>
          <h3 className={styles.moreTitle}>More apps</h3>
          <ul className={styles.moreApps}>
            {moreApps.map((app) => <CompactApp key={app.name} app={app} />)}
            <li className={styles.allApps}>
              <Link className={styles.textLink} href="/apps">See all apps</Link>
            </li>
          </ul>
        </section>

        <section>
          <div className={styles.sectionHeader}>
            <h2>Latest articles</h2>
            <Link className={styles.textLink} href="/articles">All articles</Link>
          </div>
          <ul className={styles.articles}>
            {latestArticles.map(({ id, title, date }) => (
              <li key={id}>
                <Link href={`/articles/${id}`}>
                  {title}
                  <time dateTime={id}>{date}</time>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.research}>
          <h2>Research</h2>
          <p>
            At RWTH Aachen University, I researched new ways to control smartphones by touch and pressure. One of
            the <Link href="/publications">papers</Link> received a Best Paper Honorable Mention at CHI 2018.
          </p>
        </section>

        <section className={styles.contact}>
          <h2>Contact</h2>
          <p>
            Questions or feedback about an app or an article? Write&nbsp;to <EmailLink address="feedback@linkandreas.de" />.
          </p>
        </section>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const rssFeed = generateRssFeed();
  fs.writeFileSync('./public/rss.xml', rssFeed);
  fs.writeFileSync('./public/sitemap.xml', generateSitemap());
  await renderLinkPreview("home", "Andreas Link", "Apps for iPhone, iPad and Mac");

  const latestArticles = articles.slice(0, NUMBER_OF_ARTICLES).map(({ id, title }) => ({
    id,
    title,
    date: new Date(id).toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" }),
  }));
  return { props: { latestArticles } };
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
  const pages = ['/', '/articles', '/apps', '/publications', '/about', '/imprint', '/privacy'].map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
  const posts = articles.map(({ id }) => `  <url><loc>${SITE_URL}/articles/${id}</loc><lastmod>${id}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...posts].join('\n')}
</urlset>
`;
}
