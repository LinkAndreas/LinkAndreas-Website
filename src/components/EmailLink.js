import React from "react";

/**
 * An email link. The comments keep Cloudflare's Email Obfuscation from rewriting it: React would find
 * other content than it rendered, and visitors without JavaScript would not see the address.
 */
export default function EmailLink({ address }) {
  const html = `<!--email_off--><a href="mailto:${address}">${address}</a><!--/email_off-->`;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
