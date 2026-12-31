import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import { appCategories } from "../data/AppData.js";
import AppItem from "../components/AppItem.js";
import styles from "../styles/Apps.module.css";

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
          })
        }
      </Head>
      <div className={styles.appsContainer}>
        <h1 className="visually-hidden">Apps</h1>
        {appCategories.map(({ title, apps }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul className={styles.appList}>
              {apps.map((app) => <AppItem key={app.name} {...app} />)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
