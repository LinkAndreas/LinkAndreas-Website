import React from "react";
import Head from "next/head";
import { pageSeo, previewImage } from "../util/seo.js";
import renderLinkPreview from "../util/LinkPreview.js";
import { appCategories } from "../data/AppData.js";
import AppItem from "../components/AppItem.js";
import PageHeader from "../components/PageHeader.js";
import Section from "../components/Section.js";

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
      <PageHeader title="Apps">
        Made for iPhone, iPad, Mac, Apple Watch and the web. All apps in the App Store are free.
      </PageHeader>
      {appCategories.map(({ title, apps }) => (
        <Section key={title} title={title} close>
          <ul>
            {apps.map((app) => <AppItem key={app.name} {...app} />)}
          </ul>
        </Section>
      ))}
    </>
  );
}
