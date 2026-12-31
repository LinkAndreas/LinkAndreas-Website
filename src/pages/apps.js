import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import { availableApps, upcomingApps } from "../data/AppData.js";
import AppItem from "../components/AppItem.js";
import styles from "../styles/Apps.module.css";

export default function Apps() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Apps for iPhone, iPad, Mac and Apple Watch – Andreas Link",
            description: "Apps by Andreas Link: Breathia for guided breathing, Timity for countdowns, ImgZen for converting images, Licenses for Mac, and soon LidarZen and PeekGlass.",
            path: "/apps",
          })
        }
      </Head>
      <div className={styles.appsContainer}>
        <h1 className="visually-hidden">Apps</h1>
        <h2>In the App Store</h2>
        <ul className={styles.appList}>
          {availableApps.map((app) => <AppItem key={app.name} {...app} />)}
        </ul>
        <h2>Coming soon</h2>
        <ul className={styles.appList}>
          {upcomingApps.map((app) => <AppItem key={app.name} {...app} />)}
        </ul>
      </div>
    </>
  );
}
