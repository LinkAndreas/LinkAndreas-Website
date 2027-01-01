import React from 'react';
import "@fontsource-variable/inter";
import "../../public/styles/styles.css";
import "../../public/styles/code.css";
import Head from "next/head";
import { generateDefaultSeo } from "next-seo/pages";
import NavBar from "../components/NavBar.js";
import Footer from "../components/Footer.js";
import styles from "../styles/App.module.css";

function DefaultLayout({ children }) {
  return (
    <>
      <a className={styles.skipLink} href="#content">Skip to content</a>
      <NavBar />
      <main className={styles.content} id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => <DefaultLayout>{page}</DefaultLayout>);

  return (
    <>
      <Head>
        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Next SEO tags */}
        {
          generateDefaultSeo({
            openGraph: {
              type: 'website',
              locale: 'en_US',
              siteName: 'Andreas Link',
              images: []
            },
            twitter: {
              cardType: 'summary_large_image',
            },
          })
        }
      </Head>
      {getLayout(<Component {...pageProps} />)}
    </>
  )
}