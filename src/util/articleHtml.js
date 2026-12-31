import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import gfm from "remark-gfm";
import hljs from "highlight.js";

/**
 * Renders the Markdown of an article to HTML, with highlighted code. Call it in getStaticProps only:
 * the Markdown parser and the highlighter then stay out of the scripts that visitors download.
 * The styles are in src/styles/[id].module.css and public/styles/code.css.
 */
export default function articleHtml(markdown) {
  return renderToStaticMarkup(
    <ReactMarkdown components={{ code: Code, img: Image }} remarkPlugins={[gfm]}>
      {markdown}
    </ReactMarkdown>
  );
}

function Code({ className, children }) {
  const language = /language-(\w+)/.exec(className ?? "")?.[1];
  if (!language) return <code className={className}>{children}</code>;

  const code = String(children).replace(/\n$/, "");
  return (
    <div className="hljs">
      <code dangerouslySetInnerHTML={{ __html: hljs.highlight(code, { language }).value }} />
    </div>
  );
}

/** Images are named without their folder, public/images. */
function Image({ src, alt }) {
  return <img src={`/images/${src}`} alt={alt ?? ""} width={500} height={500} loading="lazy" decoding="async" />;
}
