<p align="center">
  <img src="assets/img/favicon.svg" width="72" height="72" alt="Leadlet logo">
</p>

<h1 align="center">Leadlet</h1>

<p align="center">
  <strong>Your leads, one click away.</strong><br>
  A Chrome extension that captures a business's name, phone numbers, emails and social profiles from its website in one click.<br>
  Local-first: no account, no server, no tracking.
</p>

<p align="center">
  <a href="https://leadlet.cloud"><strong>leadlet.cloud</strong></a> ·
  <a href="https://chromewebstore.google.com/detail/leadlet/oclmnlflpieiibhmcckhckcapfbcinap?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=leadlet-landing"><strong>Add to Chrome</strong></a> ·
  <a href="https://github.com/Sudip-Santra/leadlet"><strong>Extension code</strong></a> ·
  <a href="#previews"><strong>Previews</strong></a> ·
  <a href="#whats-in-this-repository"><strong>Website code</strong></a>
</p>

<p align="center">
  <img alt="Chrome extension, Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest%20V3-2563eb">
  <a href="https://chromewebstore.google.com/detail/leadlet/oclmnlflpieiibhmcckhckcapfbcinap?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=leadlet-landing"><img alt="Available on the Chrome Web Store" src="https://img.shields.io/badge/Chrome%20Web%20Store-available-2563eb"></a>
  <img alt="Local-first" src="https://img.shields.io/badge/data-local--first-1e40af">
  <img alt="Static site" src="https://img.shields.io/badge/site-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-1e3a8a">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-334155">
</p>

<p align="center">
  <img src="assets/img/screenshot-3-overview.png" alt="Leadlet - Your leads, one click away. The popup capturing a business from its website and from Google Maps" width="100%">
</p>

This repository is the **website of Leadlet**, served at **[leadlet.cloud](https://leadlet.cloud)**: the home page, the privacy policy and the 404 page. It is plain HTML, CSS and vanilla JavaScript, with no framework, no dependencies and no build step.

The extension itself is in **[Sudip-Santra/leadlet](https://github.com/Sudip-Santra/leadlet)**.

---

## What Leadlet does

Open a business's website, click Leadlet, check the details, save. **The lead is in your list in seconds.**

| | |
|---|---|
| ⚡ **One click captures everything** | Business name, every phone number, every email and each social profile, found in a single pass and dropped into an editable form. |
| 🔎 **A deeper scan when you want it** | **Scan contact pages** reads up to three more pages on the same site (Contact, About) for details the home page doesn't show. |
| 🚫 **Never guesses** | If a detail isn't on the site, the field stays empty. Phone numbers become international only when the country is clear. |
| 🔗 **Real social profiles** | Instagram, Facebook, LinkedIn, X, YouTube, WhatsApp, Pinterest and TikTok. Share buttons, login pages and single posts are ignored. |
| 🗂️ **Every lead in one place** | A dashboard with search, status and industry filters, and a status on every lead from New to Converted. |
| 🔒 **Your data stays with you** | Leads live in your browser's own database. No account, no server, no analytics. Just two permissions. |

---

## Previews

> The business below, Sudip Studio, is made up. Its website is `.example` and its phone numbers are from a range reserved for fiction.

### Capture
Click Leadlet on a business website. Everything it found appears in a form you can edit.

<img src="assets/img/screenshot-1-capture.png" alt="The Leadlet popup open on a business website, showing the name, phones, emails and social profiles it found" width="100%">

### Google Maps
Open a business on Google Maps and click Leadlet. The business you have open fills the same form, even when it has no website.

<img src="assets/img/screenshot-5-google-maps.png" alt="The Leadlet popup on Google Maps, filled in from the business open in the details panel: name, phone, website, Maps link and industry" width="100%">

### Dashboard
Every saved lead in one table: search, filter by status or industry, and change a status right in the row.

<img src="assets/img/screenshot-2-dashboard.png" alt="The Leadlet dashboard: a table of saved leads with phone, email, social profiles, industry, status and date added" width="100%">

### Export and backup
Download a CSV for Excel, Google Sheets or your CRM, or a full JSON backup you can restore later.

<img src="assets/img/screenshot-4-settings.png" alt="Settings with CSV export, JSON backup and restore" width="100%">

---

## What's in this repository

```
index.html              Home: hero with a live capture demo, product, principles, FAQ, call to action
privacy/index.html      Privacy policy (served at /privacy)
404.html                "Nothing to capture here" page, not indexed
styles.css              All styles (hand-written, no framework)
script.js               Demo animation, scroll reveals, FAQ animation, store links, footer year
assets/fonts/           Self-hosted fonts: Instrument Serif, Inter, JetBrains Mono (woff2)
assets/img/             Logo, icon, share image (og-image.png), extension screenshots
.htaccess               HTTPS, clean URLs (/privacy), redirects, 404 page, compression, caching
robots.txt  sitemap.xml  llms.txt
```

- Every page is a folder with an `index.html`, served without the slash or the file name: `/privacy`. Typing `/privacy/`, `/privacy/index.html` or `/index.html` redirects to the clean address.
- The design follows the extension: slate neutrals, the accent `#2563eb`, **2px corners everywhere**, slim buttons, no shadows.
- The hero demo is pure HTML and CSS on a fixed 760×500 stage, scaled to fit by `script.js`. The Capture card below it is a still copy of the same demo, so the two always match.

## Making changes

| To change | Edit |
|---|---|
| Where **Add to Chrome** goes | `STORE_URL` at the top of `script.js` (the [store listing](https://chromewebstore.google.com/detail/leadlet/oclmnlflpieiibhmcckhckcapfbcinap)), and the `href` of every `.js-store` link in the three pages. If `STORE_URL` is emptied, the buttons show a "Coming soon" dialog instead |
| The GitHub link | `SOURCE_URL` in `script.js`, and the GitHub button in each page's top bar |
| Text, sections, FAQ | `index.html`. If you change an FAQ question or answer, change it in the JSON-LD `FAQPage` in the `<head>` too, word for word |
| The privacy policy | `privacy/index.html` (keep it in step with `docs/privacy-policy.md` in the extension repo), then its "Last updated" date and `dateModified` |
| Screenshots | Re-render them in the extension repo (`pnpm store:screenshots`) and copy them into `assets/img/` |
| A new page | A folder with an `index.html` (copy `privacy/`), a rewrite rule in `.htaccess`, an entry in `sitemap.xml` and a link in `llms.txt` |

The site is behind Hostinger's CDN (Cloudflare), which caches `styles.css` and `script.js`. Every page links them with a version, e.g. `/styles.css?v=20261208`. **After changing either file, bump that number in all three pages** (`index.html`, `privacy/index.html`, `404.html`; today's date works), or visitors keep getting the old file.

The **Add to Chrome** links carry `utm_source=leadlet.cloud&utm_medium=website&utm_campaign=add_to_chrome`, and the README links `utm_source=github`, so the Chrome Web Store's Google Analytics property shows where installs come from. The structured data keeps the clean store URL.

## SEO and AEO

| | |
|---|---|
| **Head tags** | Unique title and description per page, canonical URL, `robots` meta, Open Graph and Twitter cards with `assets/img/og-image.png` (1200×630) |
| **Structured data** | JSON-LD `@graph` on the home page: WebSite (with alternate names), Organization (logo, contact, `sameAs` to the Chrome Web Store and GitHub), Person (author), WebPage (`speakable`), SoftwareApplication (free offer, version, features, screenshots, keywords) and FAQPage (mirrors the visible FAQ word for word: keep them in step). WebPage and BreadcrumbList on `/privacy`. No ratings or reviews until real ones exist |
| **Sitemap** | `sitemap.xml`: clean URLs with `lastmod`, plus image entries for the share image and screenshots |
| **Robots** | `robots.txt` welcomes search engines and AI search and answer engines (ChatGPT, Claude, Perplexity, Gemini, Apple and others) |
| **AI assistants** | `llms.txt` (short fact sheet) and `llms-full.txt` (every feature, the full FAQ, use cases, comparison and privacy summary), both linked from the home page head. Update `llms-full.txt` whenever the page copy or FAQ changes |
| **IndexNow** | `ba94c3cb7be1ce68e9f5b448284462b0.txt` is the IndexNow key (Bing, which feeds ChatGPT search and Copilot, plus Yandex and others). After a deploy, ping `https://api.indexnow.org/indexnow?url=https://leadlet.cloud/&key=ba94c3cb7be1ce68e9f5b448284462b0` |
| **Headings** | One `h1` per page and an ordered outline. The demo's fake website is kept out of the outline and out of search snippets (`data-nosnippet`) |
| **404** | `404.html` is `noindex` and links back to the home page |

## Run it locally

```bash
python -m http.server 8140
```

Then open http://localhost:8140. Clean URLs need Apache's `.htaccess`, so locally open `/privacy/` with the slash.

## Domain

The site lives at **https://leadlet.cloud** (it moved from `leadlet.intalix.in` on 2026-12-09). Every canonical URL, the sitemap, `robots.txt`, `llms.txt` and the structured data use `leadlet.cloud`. `.htaccess` sends `www.leadlet.cloud` and `leadlet.intalix.in` to the same path on `https://leadlet.cloud` with a permanent (301) redirect, as long as those hosts still point at this site.

## Deploy (Hostinger)

1. Run `node deploy.mjs` (Node 18+, no install). It builds `build/` with only the files the site serves, sets the `?v=` on `styles.css` and `script.js` from their contents, warns about broken local links, and zips it all as `leadlet-landing.zip`. In Hostinger's File Manager, upload the zip to `public_html` and Extract it, overwriting. If you upload `build/` by hand instead, keep `.htaccess` (a hidden file).
2. Make sure Hostinger's free SSL is active: the site redirects to `https://`.
3. Check `https://leadlet.cloud/privacy`, `/robots.txt`, `/sitemap.xml` and a made-up address (should show the 404 page).
4. Add the site in Google Search Console and Bing Webmaster Tools and submit `https://leadlet.cloud/sitemap.xml`. Submit it again after big changes.

`.htaccess` works on Apache and LiteSpeed hosting (Hostinger). Netlify, Vercel or Cloudflare Pages ignore it and need their own redirect rules for `/privacy` and the 404 page.

---

<p align="center">
  <img src="assets/img/favicon.svg" width="28" height="28" alt=""><br>
  <sub><strong>Leadlet</strong> · Your leads, one click away · <a href="https://leadlet.cloud">leadlet.cloud</a></sub>
</p>

## License

[MIT](LICENSE) © 2026 Sudip Santra
