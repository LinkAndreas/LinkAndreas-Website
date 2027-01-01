import React from "react";
import Head from "next/head";
import { pageSeo } from "../util/seo.js";
import EmailLink from "../components/EmailLink.js";
import styles from "../styles/LegalPage.module.css";

/** The privacy policy of this website, in English only. The apps have their own. */
export default function Privacy() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Privacy Policy – Andreas Link",
            description: "Privacy policy of linkandreas.de: no cookies, no analytics, no tracking.",
            path: "/privacy",
          })
        }
      </Head>
      <div className={styles.legalPage}>
        <h1>Privacy Policy</h1>
        <p>
          Effective date: January 1, 2027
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

        <h2>Light and dark mode</h2>
        <p>
          The website follows the light or dark setting of your device. If you choose the other mode with the switch
          at the top, your browser stores that choice on your device (local storage), so that it applies the next
          time too. It is never sent to me, and it is removed when you switch back to the setting of your device or
          clear the website data in your browser.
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
          Germany
        </address>
        <p>Email: <EmailLink address="privacy@linkandreas.de" /></p>
      </div>
    </>
  );
}
