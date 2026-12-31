import fs from "fs/promises";
import path from "path";
import puppeteer from "puppeteer";
import { AUTHOR } from "./seo.js";

const FONT = "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2";

/**
 * Renders the image that messengers and social networks show for a shared page, to
 * public/images/previews/<name>.jpg. In a title such as "Topic: Details", the details become the
 * subtitle. Runs during the build only, so the development server doesn't need Chrome.
 */
export default async function renderLinkPreview(name, title, subtitle) {
  if (process.env.NODE_ENV === "development") return;

  const [topic, ...details] = title.split(": ");
  const html = previewHTML({
    title: topic,
    subtitle: subtitle ?? details.join(": "),
    font: await fs.readFile(path.join(process.cwd(), FONT), "base64"),
  });
  const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox", "--disable-setuid-sandbox"] });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const image = await page.screenshot({ type: "jpeg", quality: 92 });
    await fs.writeFile(path.join(process.cwd(), "public", "images", "previews", `${name}.jpg`), image);
  } finally {
    await browser.close();
  }
}

/** Escapes the text and keeps hyphenated words such as "Large-Scale" on one line. */
function textHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\S+-\S+/g, "<nobr>$&</nobr>");
}

function previewHTML({ title, subtitle, font }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <style>
      @font-face {
        font-family: Inter;
        font-weight: 100 900;
        src: url(data:font/woff2;base64,${font}) format("woff2");
      }

      * {
        margin: 0;
        box-sizing: border-box;
      }

      body {
        display: flex;
        flex-direction: column;
        height: 630px;
        padding: 72px 80px 56px;
        background: black;
        color: white;
        font-family: Inter, sans-serif;
      }

      h1 {
        font-size: 88px;
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.025em;
        text-wrap: balance;
      }

      h2 {
        margin-top: 28px;
        color: #b3b3b3;
        font-size: 44px;
        font-weight: 400;
        line-height: 1.3;
        text-wrap: balance;
      }

      footer {
        display: flex;
        justify-content: space-between;
        margin-top: auto;
        padding-top: 32px;
        border-top: 2px solid #333333;
        font-size: 34px;
        font-weight: 600;
      }

      footer span {
        color: #f77f00;
        font-weight: 400;
      }
    </style>
  </head>
  <body>
    <h1>${textHTML(title)}</h1>
    ${subtitle ? `<h2>${textHTML(subtitle)}</h2>` : ""}
    <footer>${title === AUTHOR ? "" : AUTHOR}<span>linkandreas.de</span></footer>
  </body>
</html>`;
}
