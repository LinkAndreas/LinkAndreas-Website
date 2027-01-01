import React from "react";
import Head from "next/head";
import { authorJsonLd, AUTHOR, jsonLd, pageSeo, previewImage } from "../util/seo.js";
import renderLinkPreview from "../util/LinkPreview.js";
import { publicationCategories } from "../data/PublicationData.js";
import PublicationItem from "../components/PublicationItem.js";
import PageHeader from "../components/PageHeader.js";
import Section from "../components/Section.js";

export async function getStaticProps() {
  await renderLinkPreview("publications", "Publications", "Controlling smartphones by touch and pressure");
  return { props: {} };
}

export default function Publications() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Publications – Andreas Link",
            description: "Publications by Andreas Link on human-computer interaction: force input and back-to-front pinching on mobile devices, published at CHI and MobileHCI.",
            path: "/publications",
            images: [previewImage("publications", "Andreas Link: Publications")],
          })
        }
        {
          jsonLd({
            "@graph": publicationCategories.flatMap(({ publications }) => publications).map(publicationJsonLd),
          })
        }
      </Head>
      <PageHeader title="Publications">
        Research on new ways to control smartphones by touch and pressure, from my time at RWTH Aachen University.
      </PageHeader>
      {publicationCategories.map(({ title, publications }) => (
        <Section key={title} title={title} close>
          <ul>
            {publications.map((publication) => <PublicationItem key={publication.pdf} {...publication} />)}
          </ul>
        </Section>
      ))}
    </>
  );
}

function publicationJsonLd({ year, title, authors, venueName, award, summary, doi, pdf }) {
  return {
    "@type": venueName ? "ScholarlyArticle" : "Thesis",
    headline: title,
    name: title,
    abstract: summary,
    datePublished: String(year),
    author: authors.map((name) => (name === AUTHOR ? authorJsonLd : { "@type": "Person", name })),
    url: doi ? `https://doi.org/${doi}` : pdf,
    ...(doi && { sameAs: `https://doi.org/${doi}` }),
    ...(venueName && { isPartOf: { "@type": "PublicationIssue", name: venueName } }),
    ...(award && { award }),
  };
}
