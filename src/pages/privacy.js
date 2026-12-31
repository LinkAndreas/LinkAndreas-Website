import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import EmailLink from "../components/EmailLink.js";
import styles from "../styles/LegalPage.module.css";

/** The privacy policy of this website, in English and German. The apps have their own. */
export default function Privacy() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Privacy Policy – Andreas Link",
            description: "Privacy policy (Datenschutzerklärung) of linkandreas.de: no cookies, no analytics, no tracking.",
            path: "/privacy",
          })
        }
      </Head>
      <div className={styles.legalPage}>
        <h1>Privacy Policy</h1>
        <p>
          Effective date: December 31, 2026 · <a href="#deutsch" hrefLang="de" lang="de">Deutsche Fassung</a>
        </p>

        <h2>This website</h2>
        <p>
          linkandreas.de sets no cookies and uses no analytics, no tracking and no third-party fonts. This policy
          covers this website only, not my apps and their websites.
        </p>

        <h2>Data processed when you visit</h2>
        <p>
          When you open a page, your browser necessarily transmits technical information, such as your IP address,
          the date and time of the request, the page or file requested, the referring page and your browser type and
          version. This information is processed only to deliver the website and to keep it secure and stable
          (Art. 6(1)(f) GDPR; my legitimate interest is a secure, working website). My web server does not write
          access logs.
        </p>

        <h2>Hosting and delivery</h2>
        <p>
          The website runs on a virtual server in Frankfurt, Germany, that I rent from Hostinger (Hostinger
          International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Cyprus).
        </p>
        <p>
          It is delivered through the network of Cloudflare (Cloudflare, Inc., 101 Townsend St., San Francisco, CA
          94107, USA). Every request passes through Cloudflare, which provides the encrypted HTTPS connection,
          forwards the request to my server through a secure tunnel and protects it against attacks and overload.
          Cloudflare may also ask your browser to report failed connections to it (Network Error Logging).
        </p>

        <h2>International data transfers</h2>
        <p>
          Cloudflare, Inc. is based in the USA and operates a global network, so connection data may be processed in
          the USA or in other countries outside the European Economic Area. Cloudflare is certified under the EU–U.S.
          Data Privacy Framework, for which the European Commission has adopted an adequacy decision (Art. 45 GDPR).
        </p>

        <h2>Contact by email</h2>
        <p>
          If you send me an email, I process your email address, your message and any information you include solely
          to answer your request (Art. 6(1)(b) and (f) GDPR) and delete them once they are no longer needed.
        </p>

        <h2>Links to other websites</h2>
        <p>
          Some pages link to other websites, such as the App Store, GitHub or LinkedIn. They receive data only when
          you open the link, and their own privacy policies apply there.
        </p>

        <h2>Your rights</h2>
        <p>
          Under the GDPR, you generally have the right to access, rectification, erasure, restriction of processing,
          data portability and objection (Art. 15–22 GDPR). To exercise these rights, simply contact me. You also have
          the right to lodge a complaint with a supervisory authority if you believe that the processing of personal
          data violates the GDPR (Art. 77 GDPR).
        </p>

        <h2>Changes to this policy</h2>
        <p>This policy may be updated in the future. Any changes will be published on this page.</p>

        <h2>Controller and contact</h2>
        <address>
          Andreas Link
          <br />
          Schwarzwaldstr. 22
          <br />
          76473 Iffezheim
          <br />
          Deutschland
        </address>
        <p>Email: <EmailLink address="privacy@linkandreas.de" /></p>

        <section id="deutsch" lang="de">
          <h1>Datenschutzerklärung</h1>
          <p>Stand: 31. Dezember 2026</p>

          <h2>Diese Website</h2>
          <p>
            linkandreas.de setzt keine Cookies und verwendet keine Analyse- oder Tracking-Werkzeuge und keine Schriften
            von Drittanbietern. Diese Erklärung gilt nur für diese Website, nicht für meine Apps und deren
            Websites.
          </p>

          <h2>Daten beim Besuch der Website</h2>
          <p>
            Beim Aufruf einer Seite übermittelt dein Browser zwangsläufig technische Informationen, etwa deine
            IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Seite oder Datei, die zuvor besuchte Seite sowie
            Browsertyp und -version. Diese Informationen werden ausschließlich verarbeitet, um die Website auszuliefern
            und ihre Sicherheit und Stabilität zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse
            ist eine sichere, funktionierende Website). Mein Webserver schreibt keine Zugriffsprotokolle.
          </p>

          <h2>Hosting und Auslieferung</h2>
          <p>
            Die Website läuft auf einem virtuellen Server in Frankfurt am Main, den ich bei Hostinger miete (Hostinger
            International Ltd., 61 Lordou Vironos Street, 6023 Larnaka, Zypern).
          </p>
          <p>
            Ausgeliefert wird sie über das Netzwerk von Cloudflare (Cloudflare, Inc., 101 Townsend St., San Francisco,
            CA 94107, USA). Jeder Abruf läuft über Cloudflare, das die verschlüsselte HTTPS-Verbindung bereitstellt, die
            Anfrage über einen gesicherten Tunnel an meinen Server weiterleitet und ihn vor Angriffen und Überlastung
            schützt. Cloudflare kann deinen Browser zudem bitten, fehlgeschlagene Verbindungen an Cloudflare zu melden
            (Network Error Logging).
          </p>

          <h2>Übermittlung in Drittländer</h2>
          <p>
            Cloudflare, Inc. hat seinen Sitz in den USA und betreibt ein weltweites Netzwerk, sodass Verbindungsdaten in
            den USA oder in anderen Ländern außerhalb des Europäischen Wirtschaftsraums verarbeitet werden können.
            Cloudflare ist nach dem EU-US-Datenschutzrahmen (EU–U.S. Data Privacy Framework) zertifiziert, für den die
            Europäische Kommission einen Angemessenheitsbeschluss erlassen hat (Art. 45 DSGVO).
          </p>

          <h2>Kontakt per E-Mail</h2>
          <p>
            Wenn du mir eine E-Mail sendest, verarbeite ich deine E-Mail-Adresse, deine Nachricht und alle darin
            enthaltenen Angaben ausschließlich zur Beantwortung deiner Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO) und
            lösche sie, sobald sie nicht mehr erforderlich sind.
          </p>

          <h2>Links zu anderen Websites</h2>
          <p>
            Einige Seiten verlinken auf andere Websites, etwa den App Store, GitHub oder LinkedIn. Diese erhalten erst
            dann Daten, wenn du den Link öffnest; dort gelten deren eigene Datenschutzerklärungen.
          </p>

          <h2>Deine Rechte</h2>
          <p>
            Grundsätzlich hast du nach der DSGVO Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der
            Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–22 DSGVO). Um diese Rechte auszuüben, wende dich
            einfach an mich. Außerdem hast du das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren, wenn
            du der Ansicht bist, dass eine Verarbeitung personenbezogener Daten gegen die DSGVO verstößt (Art. 77 DSGVO).
          </p>

          <h2>Änderungen dieser Datenschutzerklärung</h2>
          <p>
            Diese Datenschutzerklärung kann zukünftig aktualisiert werden. Änderungen werden auf dieser Seite
            veröffentlicht.
          </p>

          <h2>Verantwortlicher und Kontakt</h2>
          <address>
            Andreas Link
            <br />
            Schwarzwaldstr. 22
            <br />
            76473 Iffezheim
            <br />
            Deutschland
          </address>
          <p>E-Mail: <EmailLink address="privacy@linkandreas.de" /></p>
        </section>
      </div>
    </>
  );
}
