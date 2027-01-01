import React from "react";
import Head from "next/head";
import LinkButtons from "../components/LinkButtons.js";
import PageHeader from "../components/PageHeader.js";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found – Andreas Link</title>
      </Head>
      <PageHeader title="Page not found">
        There is no page at this address. It may have moved, or the link has a typo.
      </PageHeader>
      <div style={{ marginTop: 28 }}>
        <LinkButtons links={[{ label: "Apps", href: "/apps" }, { label: "Articles", href: "/articles" }]} />
      </div>
    </>
  );
}
