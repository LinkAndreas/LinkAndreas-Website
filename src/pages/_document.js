import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';
import { themeScript } from '../util/theme.js';

export default function Document() {
  return (
    // Without this, Safari on the iPhone enlarges wide text such as code. It is set here because the
    // build removes the -webkit- property from the style sheets.
    <Html lang="en" style={{ WebkitTextSizeAdjust: "100%" }}>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Browsers keep the icon for days: count up ?v= when it changes. */}
        <link rel="icon" href="/favicon.ico?v=2" sizes="32x32" />
        <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
        <link rel="alternate" type="application/rss+xml" title="linkandreas.de" href="https://linkandreas.de/rss.xml" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}