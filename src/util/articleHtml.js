import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import gfm from "remark-gfm";
import hljs from "highlight.js";

/**
 * Renders the Markdown of an article to HTML, with highlighted code. Call it in getStaticProps only:
 * the Markdown parser and the highlighter then stay out of the scripts that visitors download.
 * The first heading is left out, because the page shows the title itself.
 * The styles are in src/styles/[id].module.css and public/styles/code.css.
 */
export default function articleHtml(markdown) {
  return renderToStaticMarkup(
    <ReactMarkdown components={{ h1: "h2", code: Code, img: Image }} remarkPlugins={[gfm]}>
      {markdown.replace(/^# .*$/m, "")}
    </ReactMarkdown>
  );
}

/** How long the text takes to read, at 220 words a minute. Code blocks don't count. */
export function readingMinutes(markdown) {
  const words = markdown.replace(/```[\s\S]*?```/g, "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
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

/**
 * Images are named without their folder, public/images. With the title "light version", light mode shows
 * the image with "_light" added to its name: ![Diagram](diagram.svg "light version")
 * Browsers download only the one they show, because lazy images that are hidden don't load.
 */
function Image({ src, alt, title }) {
  const image = (name, mode) => (
    <img src={`/images/${name}`} alt={alt ?? ""} data-mode={mode} width={500} height={500} loading="lazy" decoding="async" />
  );
  if (title !== "light version") return image(src);

  return (
    <>
      {image(src, "dark")}
      {image(src.replace(/(\.\w+)$/, "_light$1"), "light")}
    </>
  );
}
