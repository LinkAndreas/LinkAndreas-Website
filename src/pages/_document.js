import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    // Without this, Safari on the iPhone enlarges wide text such as code. It is set here because the
    // build removes the -webkit- property from the style sheets.
    <Html lang="en" style={{ WebkitTextSizeAdjust: "100%" }}>
      <Head>
        <link rel="alternate" type="application/rss+xml" title="linkandreas.de" href="https://linkandreas.de/rss.xml" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}