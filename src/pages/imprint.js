import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import EmailLink from "../components/EmailLink.js";
import styles from "../styles/LegalPage.module.css";

const email = <EmailLink address="feedback@linkandreas.de" />;

/** The legal notice that German law requires (Impressum), in English and German. */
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

        <section lang="de">
          <h1>Impressum</h1>

          <h2>Angaben gemäß § 5 DDG</h2>
          <Address />

          <h2>Kontakt</h2>
          <p>E-Mail: {email}</p>

          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>Andreas Link, Anschrift wie oben</p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>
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
      Deutschland
    </address>
  );
}
