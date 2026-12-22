# Nada Reda — portfolio

Static site. No build step, no framework, no dependencies. Open `index.html` in a
browser, or drop the folder on GitHub Pages / Netlify / Vercel.

## Pages

```
index.html          home: hero, the four project folders, about, toolkit, contact
work-mean.html      MEAN Stack
work-ux.html        UI/UX
work-front.html     Frontend
work-ai.html        AI
```

Each folder page carries the same header, theme toggle and language toggle, so
moving between pages does not feel like leaving the site. Browser back returns
to the home page.

## Files

```
index.html, work-*.html   the content
assets/css/styles.css     tokens, layout, responsive, RTL
assets/js/main.js         theme, language dictionary, folder counts, reveals, copy email
assets/img/*              project images
assets/fonts/*.woff2      Instrument Serif, Inter, Alexandria (self-hosted, works offline)
```

## Colours

The palette comes from an Adobe Color theme ("Home blue"):

```
#003E8F  royal blue    links, primary button
#8F5E01  ochre         small accents, project tags, the dot after the name
#14243A  navy ink      the projects band, hover fill
#FFD482  sand          contact block button, band hover
#ADD0FF  ice           tinted surfaces
```

Light and dark are designed separately and both live at the top of `styles.css`
as CSS variables (`:root` and `[data-theme="dark"]`). The accents are the same
family in both themes, lifted for dark.

## Editing

- **Text** lives in the HTML, marked with `data-i18n="key"`. The English is in
  the markup; the Arabic for the same key is in the `AR` object in
  `assets/js/main.js`. Add a key in both places.
- **Folder counts** are never typed by hand: the folder pages count their own
  cards, and the home page uses the `COUNTS` constant in `main.js`, generated
  from the project lists. Add a card, the number follows.
- **A new project** is one `<article class="pcard">` block inside the grid of its
  folder page; the image goes in `assets/img/` at 1400×1050.
- **A new folder** means a new `work-<name>.html`, one more row in the home
  page's `.folders` list, and one more entry in `COUNTS`.

## Deploying

- GitHub Pages: push the folder, enable Pages on the branch.
- Netlify / Vercel: drag the folder in, no settings needed.

Before publishing, change `og:image` in each page to a full URL.
