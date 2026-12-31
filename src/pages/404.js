import React from "react";
import Head from "next/head";
import LinkButtons from "../components/LinkButtons.js";
import styles from "../styles/ListPage.module.css";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found – Andreas Link</title>
      </Head>
      <div className={styles.listPage}>
        <header>
          <h1>Page not found</h1>
          <p>There is no page at this address. It may have moved, or the link has a typo.</p>
        </header>
        <div className={styles.actions}>
          <LinkButtons links={[{ label: "Articles", href: "/articles" }, { label: "Apps", href: "/apps" }]} />
        </div>
      </div>
    </>
  );
}
