# linkandreas.de

[![Deploy to Hostinger VPS](https://github.com/LinkAndreas/LinkAndreas-Website/actions/workflows/deploy.yml/badge.svg)](https://github.com/LinkAndreas/LinkAndreas-Website/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Source code of **[linkandreas.de](https://linkandreas.de)**, the personal website of Andreas Link: articles on software development, apps for Apple devices and the web, and publications.

[![The apps page of linkandreas.de](.github/readme/apps.png)](https://linkandreas.de/apps)

The site is built with [Next.js](https://nextjs.org) and React and exported as static files. Articles are written in Markdown. The RSS feed, the sitemap and the link preview images are generated during the build.

## Pages

| Path | Page |
|---|---|
| [`/`](https://linkandreas.de) | Start page with selected apps and the latest articles |
| [`/articles`](https://linkandreas.de/articles) | Technical articles |
| [`/apps`](https://linkandreas.de/apps) | Apps, with links to the App Store and their websites |
| [`/publications`](https://linkandreas.de/publications) | Research papers and theses |
| [`/about`](https://linkandreas.de/about) | About Andreas Link |
| [`/imprint`](https://linkandreas.de/imprint) | Legal notice in English; `/impressum` redirects here |
| [`/privacy`](https://linkandreas.de/privacy) | Privacy policy of the website in English; `/datenschutz` redirects here |
| [`/rss.xml`](https://linkandreas.de/rss.xml) | RSS feed of the articles |

`/licenses` redirects to [licenses.linkandreas.de](https://licenses.linkandreas.de), the website of the Mac app Licenses.

## Development

Requires Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/LinkAndreas/LinkAndreas-Website.git
cd LinkAndreas-Website
npm run bootstrap   # install dependencies, including Chrome for Puppeteer
npm run dev         # development server at http://localhost:3000
npm run build       # static export to out/
npm run clean       # remove build output and node_modules
```

The build uses Puppeteer to render the link preview images, so it needs a working Chrome. To use one that is already installed, set `PUPPETEER_EXECUTABLE_PATH`.

## Where things live

| Path | What |
|---|---|
| `src/pages/` | Pages, one file per route |
| `src/components/` | Shared components, such as menu, footer, list items and `Section`, which puts the title of a part left of its content |
| `src/data/AppData.js` | App list: name, links, icon, platforms and description |
| `src/data/FeaturedApps.js` | Apps with a large picture on the start page; the others follow as small entries |
| `src/data/ArticleData.js` | Article list: ID, date, title and description |
| `src/data/PublicationData.js` | Publication list: papers and theses with their links |
| `src/data/articles/` | Article text in Markdown |
| `src/util/` | Article Markdown to HTML, search engine metadata and the template of the link preview images |
| `src/styles/` · `public/styles/` | CSS Modules · global styles; the colors (dark and light mode, chosen by `src/util/theme.js`), widths and gaps of the whole site are at the top of `styles.css` |
| `public/images/` | Images |
| `public/favicon.svg` | Icon in the browser tab; `favicon.ico` (16, 32 and 48 pixels) and `apple-touch-icon.png` (180 pixels, square) are drawn from it |
| `docker/Caddyfile` | Web server: headers, caching, redirects and 404 page |

## Adding an article

1. Write the text in `src/data/articles/<DD_MM_YYYY>.md` and put its images in `public/images/`, as WebP up to 1600 pixels wide. Code blocks are highlighted during the build. If an image is made for a dark background, save a version with dark text next to it as `<name>_light.<ending>` and write `![Alt](image.svg "light version")`; light mode then shows that one.
2. Import the file in `src/data/ArticleData.js` and add an entry at the top of the list. Its `id` (`YYYY-MM-DD`) becomes the URL: `/articles/<id>`. In a `title` such as "Topic: Details", the details become the subtitle of the link preview image. Its `metaDescription` (up to about 155 characters) is the text shown in search results and on the articles page.
3. Run `npm run build`. It generates the link preview image in `public/images/previews/` and updates `public/rss.xml` and `public/sitemap.xml`; commit all three.

## Adding an app

1. Save the icon as a square WebP image, 216 × 216 pixels, in `public/images/apps_<name>.webp`.
2. Import it in `src/data/AppData.js` and add an entry to one of the groups "In the App Store", "On the web" or "Coming soon".
3. Set the links the app has. Each one becomes a button: `appStore` ("App Store"), `webApp` ("Open", for apps that run in the browser) and `website` ("Website"). An app needs at least `website` or `webApp`, because its name links there.

When an app is released, move its entry out of "Coming soon" and add `appStore`.

## Deployment

Work happens on `develop`. A push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml), which builds the Docker image, pushes it to GitHub Container Registry and restarts the container on a Hostinger VPS. There, Caddy serves the static files behind a Cloudflare Tunnel. The workflow needs the repository secrets `HOSTINGER_HOST`, `HOSTINGER_USERNAME` and `HOSTINGER_SSH_KEY`.

To roll back, run this on the VPS with the commit SHA of an earlier deployment:

```sh
cd ~/linkandreas-website && TAG=<commit sha> docker compose up -d
```

## License

[MIT](LICENSE) © Andreas Link
