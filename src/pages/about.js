import React from "react";
import Head from "next/head";
import Link from "next/link";
import { authorJsonLd, jsonLd, pageSeo, previewImage } from "../util/seo.js";
import renderLinkPreview from "../util/LinkPreview.js";
import Avatar from "../components/Avatar.js";
import ProfileLinks from "../components/ProfileLinks.js";
import styles from "../styles/About.module.css";

const RWTH = "https://hci.rwth-aachen.de/publications";

const degrees = [
  {
    title: "Master of Science",
    thesis: { title: "Bidirectional Force Input", href: `${RWTH}/link2017a.pdf` },
  },
  {
    title: "Bachelor of Science",
    thesis: { title: "Understanding Back-to-Front Pinching", href: `${RWTH}/link2015a.pdf` },
  },
];

export async function getStaticProps() {
  await renderLinkPreview("about", "Andreas Link", "Senior Software Engineer at adesso SE");
  return { props: {} };
}

export default function About() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "About – Andreas Link",
            description: "Andreas Link is a Senior Software Engineer at adesso SE in Germany, with a Master of Science from RWTH Aachen University.",
            path: "/about",
            images: [previewImage("about", "Andreas Link")],
          })
        }
        {
          jsonLd({
            ...authorJsonLd,
            jobTitle: "Senior Software Engineer",
            worksFor: { "@type": "Organization", name: "adesso SE" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "RWTH Aachen University" },
          })
        }
      </Head>
      <div className={styles.about}>
        <div className={styles.intro}>
          <Avatar />
          <div className={styles.text}>
            <h1>Andreas Link</h1>
            <p className={styles.role}>Senior Software Engineer at adesso SE</p>
            <p className={styles.location}>Karlsruhe, Germany</p>
            <p>
              I build <Link href="/apps">apps</Link> for iPhone, iPad and Mac, at work and in my own time, and <Link href="/articles">write about</Link> what I learn along the way.
            </p>
            <p>
              At university, I researched new ways to control smartphones by touch and pressure.
              One of the <Link href="/publications">papers</Link> received a Best Paper Honorable Mention at CHI 2018.
            </p>
            <ProfileLinks />
          </div>
        </div>
        <section>
          <div className={styles.sectionHeader}>
            <h2>Education</h2>
            <p>RWTH Aachen University</p>
          </div>
          <ul className={styles.degrees}>
            {degrees.map(({ title, thesis }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>Thesis: <a href={thesis.href}>{thesis.title}</a></p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
