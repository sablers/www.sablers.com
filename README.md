# Sable Bandits · 검은단비산적단

The static company site for [www.sablers.com](https://www.sablers.com/).

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open
`http://localhost:8000/` (or `/ko/`, `/ja/` …). Visit `/404.html` to preview
the error page (`http.server` doesn't serve it for missing paths; GitHub Pages
does).

## Build

Every page is prerendered from one copy map, so each locale has its own URL
and its HTML is already in that language (no flash, crawlable). After editing
copy, run (Node 18+, no dependencies):

```sh
node tools/build.mjs
```

and commit the regenerated files. GitHub Pages serves them as-is; there is no CI.

- `tools/i18n.mjs`: all copy per locale (slug, `hreflang`, picker label,
  title, meta description, page text), the English share copy and the
  Organization data.
- `tools/build.mjs`: writes `index.html` (English), `<slug>/index.html` for
  each other locale, `404.html`, `sitemap.xml`, `robots.txt`,
  `site.webmanifest`, `llms.txt` and the IndexNow key file. It fails if
  Korean shows up outside the `ko` page (the picker's own name "한국어" and
  the JSON-LD `alternateName` are allowed).
  Don't hand-edit the generated files.

## Structure

- `main.js` enhances the language picker (closes on outside click/Escape)
  and remembers the visitor's manual choice. It holds no copy.
- `styles.css` provides responsive styling, including per-script font stacks.
- `assets/` contains the logo, paper grain, social card (`og.png`, English, no
  Korean), touch and manifest icons, and font subsets with their SIL Open Font
  Licenses. `favicon.ico` is at the root.
- `CNAME` and `.nojekyll` support serving the site from the GitHub Pages root.

The web logo retains the full ink circle. The paper beyond it fades to
transparency in WebP and to the exact page ivory in PNG.

## Languages and URLs

| Language | URL | `hreflang` |
| --- | --- | --- |
| English (default) | `/` | `en` (also `x-default`) |
| 한국어 | `/ko/` | `ko` |
| 日本語 | `/ja/` | `ja` |
| 简体中文 | `/zh-hans/` | `zh-Hans` |
| 繁體中文 | `/zh-hant/` | `zh-Hant` |
| Español | `/es/` | `es` |
| Français | `/fr/` | `fr` |
| Deutsch | `/de/` | `de` |
| Português | `/pt/` | `pt` |
| Italiano | `/it/` | `it` |
| Bahasa Indonesia | `/id/` | `id` |

- The URL alone decides the page language. Nothing redirects, and there is
  no browser-language detection: every first visit to `/` is English.
- The picker is a `<details>` menu of real links (works without JavaScript).
  Choosing a language saves its tag in `localStorage["sablers-language"]`.
  The saved choice never moves anyone off `/`; it is only used by the 404
  page (below).
- `404.html` is prerendered in English and localized in the browser: a locale
  prefix in the missing URL wins (`/ja/foo` → Japanese), then the saved
  choice, then English. Its back link goes to that locale's home page.
- Share tags (`og:*`, `twitter:*`, `og.png`) are English on every page. Titles
  and meta descriptions are per locale. The Korean name 검은단비산적단 is shown
  only on `/ko/` (and on the 404 page when it is in Korean).

### Add a language

1. Add an entry to `locales` in `tools/i18n.mjs` (copy every key from `en`;
   `slug` lowercase, `label` is the language's own name).
2. If the script isn't Latin, add font-stack rules in `styles.css` like the
   existing `:lang(ja)` ones.
3. Run `node tools/build.mjs`. If you changed any Korean copy, regenerate
   the Gowun Batang subsets (below).

## SEO

Each page has a canonical URL, `hreflang` alternates for all locales plus
`x-default` (→ `/`), and Organization JSON-LD. `robots.txt` points to
`sitemap.xml`, which lists every locale URL with `xhtml:link` alternates.
`404.html` is `noindex`.

`robots.txt` allows everyone, with explicit groups for Googlebot, Bingbot,
Yeti (Naver), Daumoa (Daum), OAI-SearchBot (ChatGPT search) and GPTBot
(the list is `namedCrawlers` in `tools/build.mjs`). `llms.txt` is a short
English summary for LLM tools.

- **Analytics**: Google Analytics 4 (`G-FRSEENQJCT`, `gaMeasurementId` in
  `tools/build.mjs`) via the async gtag.js loader at the end of `<head>` on
  every page, including `404.html`.
- **Verification**: Google Search Console: verify the domain with a DNS TXT
  record at Porkbun after launch, then submit
  `https://www.sablers.com/sitemap.xml`. Bing Webmaster Tools
  (`msvalidate.01`) and Naver Search Advisor (`naver-site-verification`) use
  HTML meta tags: the marked `SITE VERIFICATION` comment in the root page's
  `<head>` (written by `tools/build.mjs`) is where they go, along with
  `google-site-verification` if you use the HTML-tag method for Google.
- **IndexNow**: the key is `indexNowKey` in `tools/build.mjs`; the build writes
  `/<key>.txt` containing exactly the key. After deploying changes, submit
  the changed URLs to `https://api.indexnow.org/indexnow` with that key.

## Fonts

- `fraunces.woff2`: exact glyphs for "Sable Bandits" only.
- `fraunces-text.woff2`, `eb-garamond-italic.woff2`: Latin-1 + Latin
  Extended-A, so all Latin-script languages render in the brand faces.
- `gowun-batang*.woff2`: only the Hangul used in the `ko` copy (plus space
  and full stop), including the 404 page and the picker's "한국어" (~9 KB each),
  declared with a Hangul `unicode-range`, so non-Korean pages fetch them only
  if the visitor opens the language menu (to draw "한국어").
- Japanese and Chinese use system Mincho/Song/Ming fonts (Hiragino, Yu Mincho,
  Songti, PMingLiU, Noto Serif CJK) instead of web fonts to keep payloads small.

To regenerate the Korean subsets (requires `fonttools` and `brotli`), write
the Hangul the `ko` copy renders to `ko.txt` with
`node tools/build.mjs --hangul > ko.txt`, then:

```sh
pyftsubset GowunBatang-Regular.ttf --text-file=ko.txt --unicodes=U+0020,U+002E \
  --flavor=woff2 --layout-features=kern,liga,calt,ccmp,mark,mkmk --no-hinting \
  --output-file=assets/fonts/gowun-batang.woff2
# Repeat with GowunBatang-Bold.ttf → gowun-batang-bold.woff2
```
