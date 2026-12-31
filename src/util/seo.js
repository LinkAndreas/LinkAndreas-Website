import React from "react";
import { generateNextSeo } from "next-seo/pages";

/** Canonical origin. www.linkandreas.de redirects here, so every absolute URL has to use it. */
export const SITE_URL = "https://linkandreas.de";
export const AUTHOR = "Andreas Link";

/** The author as schema.org data, for the About page and as the author of the articles. */
export const authorJsonLd = {
  "@type": "Person",
  name: AUTHOR,
  url: `${SITE_URL}/about`,
  sameAs: ["https://github.com/LinkAndreas"],
};

/** Title, description, canonical URL and link preview tags of a page. `path` starts with a slash. */
export function pageSeo({ title, description, path, images = [], article }) {
  const url = SITE_URL + path;
  return generateNextSeo({
    title,
    description,
    canonical: url,
    robotsProps: { maxImagePreview: "large" },
    openGraph: {
      type: article ? "article" : "website",
      ...(article ? { article } : {}),
      url,
      title,
      description,
      images,
      siteName: AUTHOR,
      locale: "en_US",
    },
    twitter: { cardType: images.length > 0 ? "summary_large_image" : "summary" },
  });
}

/** The link preview image that renderLinkPreview (LinkPreview.js) writes under this name. */
export function previewImage(name, alt) {
  return { url: `${SITE_URL}/images/previews/${name}.jpg`, width: 1200, height: 630, alt, type: "image/jpeg" };
}

/** A schema.org object as a script tag; render it inside <Head>. */
export function jsonLd(data) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script key="jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
