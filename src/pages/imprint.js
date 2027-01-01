import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import EmailLink from "../components/EmailLink.js";
import styles from "../styles/LegalPage.module.css";

const email = <EmailLink address="feedback@linkandreas.de" />;

/** The legal notice that German law requires (Impressum). In English only. */
export default function Imprint() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Legal Notice – Andreas Link",
            description: "Legal notice (Impressum) of linkandreas.de, the website of Andreas Link.",
            path: "/imprint",
          })
        }
      </Head>
      <div className={styles.legalPage}>
        <h1>Legal Notice</h1>

        <h2>Information pursuant to § 5 DDG (German Digital Services Act)</h2>
        <Address />

        <h2>Contact</h2>
        <p>Email: {email}</p>

        <h2>Responsible for content pursuant to § 18 (2) MStV</h2>
        <p>Andreas Link, address as above</p>

        <h2>Consumer dispute resolution</h2>
        <p>
          I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer
          arbitration board.
        </p>
      </div>
    </>
  );
}

function Address() {
  return (
    <address>
      Andreas Link
      <br />
      Schwarzwaldstr. 22
      <br />
      76473 Iffezheim
      <br />
      Germany
    </address>
  );
}
