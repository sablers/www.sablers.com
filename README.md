# Sable Bandits · 검은단비산적단

The static company site for [www.sablers.com](https://www.sablers.com/).

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open
`http://localhost:8000/`. Visit `/404.html` to preview the error page.

## Structure

- `index.html` contains the English page and sharing metadata.
- `styles.css` and `main.js` provide responsive styling and the language switcher.
- `assets/` contains the logo, paper grain, social card, touch icon, and font
  subsets with their SIL Open Font Licenses. `favicon.ico` is at the root.
- `CNAME` and `.nojekyll` support serving the site from the GitHub Pages root.

The web logo retains the full ink circle. The paper beyond it fades to
transparency in WebP and to the exact page ivory in PNG. No build step is needed
to serve the checked-in assets.

## Add a language

Add an entry to `i18n` in `main.js` and a corresponding button in the language
group in `index.html`. Use the same BCP 47 tag for the entry key and the button’s
`data-language` and `lang` attributes. Give the button a label in that language.
Add an `og:locale:alternate` entry and extend the font subsets or supply a
script-appropriate fallback if needed. English is the HTML default, and the
switcher remembers a visitor’s explicit choice when browser storage is available.
