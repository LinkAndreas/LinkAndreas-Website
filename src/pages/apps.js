import React from "react";
import Head from "next/head";
import { pageSeo, previewImage } from "../util/seo.js";
import renderLinkPreview from "../util/LinkPreview.js";
import { appCategories } from "../data/AppData.js";
import AppItem from "../components/AppItem.js";
import styles from "../styles/ListPage.module.css";

export async function getStaticProps() {
  await renderLinkPreview("apps", "Apps", "For iPhone, iPad, Mac and the web");
  return { props: {} };
}

export default function Apps() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Apps for iPhone, iPad, Mac and the Web – Andreas Link",
            description: "Apps by Andreas Link: Breathia for guided breathing, Timity for countdowns, ImgZen for converting images, Licenses for Mac, and web apps such as Storyframe for App Store screenshots.",
            path: "/apps",
            images: [previewImage("apps", "Andreas Link: Apps")],
          })
        }
      </Head>
      <div className={styles.listPage}>
        <header>
          <h1>Apps</h1>
          <p>Made for iPhone, iPad, Mac, Apple Watch and the web. All apps in the App Store are free.</p>
        </header>
        {appCategories.map(({ title, apps }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul className={styles.list}>
              {apps.map((app) => <AppItem key={app.name} {...app} />)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
