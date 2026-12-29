# linkandreas.de

[![Version](https://img.shields.io/badge/version-3.3.0-blue)](https://github.com/LinkAndreas/linkandreas.github.io/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Deploy to Hostinger VPS](https://github.com/LinkAndreas/linkandreas.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/LinkAndreas/linkandreas.github.io/actions/workflows/deploy.yml)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)

Source code of [linkandreas.de](https://linkandreas.de), the personal website of Andreas Link: a statically exported Next.js site with articles on software development, publications and the macOS app Licenses.

## Pages

| Path | Page |
|---|---|
| [`/articles`](https://linkandreas.de/articles) | Technical articles (the start page forwards here) |
| [`/licenses`](https://linkandreas.de/licenses) | Licenses, a macOS app to spot and export the licenses of dependencies |
| [`/publications`](https://linkandreas.de/publications) | Publications |
| [`/about`](https://linkandreas.de/about) | About Andreas Link |
| [`/rss.xml`](https://linkandreas.de/rss.xml) | RSS feed of the articles |

## Development

Requires Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/LinkAndreas/linkandreas.github.io.git
cd linkandreas.github.io
npm run bootstrap   # install dependencies, including Chrome for Puppeteer
npm run dev         # development server at http://localhost:3000
npm run build       # static export to out/
npm run clean       # remove build output and node_modules
```

The build uses Puppeteer to render a link preview image for each article, so it needs a working Chrome. To use one that is already installed, set `PUPPETEER_EXECUTABLE_PATH`.

## Where things live

| Path | What |
|---|---|
| `src/pages/` | Pages, one file per route |
| `src/components/` | Shared components, including the Markdown renderers |
| `src/data/ArticleData.js` | Article list: ID, date, title and description |
| `src/data/articles/` | Article text in Markdown |
| `src/styles/` · `public/styles/` | CSS Modules · global styles |
| `public/images/` | Images |
| `docker/Caddyfile` | Web server: headers, caching and 404 page |

## Adding an article

1. Write the text in `src/data/articles/<DD_MM_YYYY>.md` and put its images in `public/images/`.
2. Import the file in `src/data/ArticleData.js` and add an entry at the top of the list. Its `id` (`YYYY-MM-DD`) becomes the URL: `/articles/<id>`. Its `metaDescription` (up to about 155 characters) is the text shown in search results.
3. Run `npm run build`. It generates the preview image in `public/images/previews/` and updates `public/rss.xml` and `public/sitemap.xml`; commit all three.

## Deployment

Work happens on `develop`. A push to `master` runs [`deploy.yml`](.github/workflows/deploy.yml), which builds the Docker image, pushes it to GitHub Container Registry and restarts the container on a Hostinger VPS. There, Caddy serves the static files behind a Cloudflare Tunnel.

To roll back, run this on the VPS with the commit SHA of an earlier deployment:

```sh
cd ~/linkandreas-website && TAG=<commit sha> docker compose up -d
```

## License

[MIT](LICENSE) © Andreas Link
