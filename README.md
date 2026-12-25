# Eco-conscious design solutions

A website for a list of 198 eco-conscious design solutions, in seven sections: furniture, architecture, packaging, fashion, transportation, products and energy. Readers can search, filter by section or material, and save entries to a shortlist. Every entry also has a page of its own.

## See it

https://btodder.github.io/eco-design-solutions/

It is plain HTML, so any static host can serve it. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Change it

| To change | Edit |
|---|---|
| An entry | `data/entries.json` |
| Which entry pictures each section at the top | `LOOK` in `src/shared.js` |
| Colours and layout | `src/style.css` |
| Text of the main page and footer | `src/template.html` |
| Entry page layout, material notes and questions, material patterns | `src/shared.js` |
| How the main page behaves | `src/app.js` |
| How an entry page behaves, and its outer HTML | `src/entry.js`, `src/entry.html` |

Then rebuild (Node 18 or later, nothing to install):

```
npm run build   # also writes about/ and before/, the About and Before you specify pages
```

The build checks the data (numbering, repeated titles, unknown materials, source links) and writes `index.html`, `entries/`, `assets/` and `sitemap.xml`. Commit those, but don't edit them by hand. It also writes `dist/single.html`, a one-file copy where entries open inside the page.

## Entry fields

- `n`: the number, in order across the whole list.
- `material`: one of wood, bamboo, cork, plants, mycelium, seaweed, paper, textiles, plastics, rubber, metal, glass, earth, energy or systems.
- `title` and `text`.
- `detail` (optional): a sentence or two of extra facts from the source, shown on the entry's page.
- `source`: an https link, shown as "Source".
- `buy` (optional): where to buy it. `url` (https, without tracking codes) and `seller` are required. Add `item` when the shop sells an example of the entry instead of the exact thing, `note` for anything a buyer should know, and `"quote": true` when there is no price or online checkout.
- `photo` (optional): `file` (in `images/`, with a smaller copy in `images/small/`), `shows`, `by`, `license`, `licenseUrl` and `page`. Use photos whose license allows reuse, or, with `maker: true`, a photo of the item from a maker, magazine, photographer or shop (no license fields; `by` is the credit and `page` is where it came from). In `shows`, say so when the photo is a raw material or a similar item. Licensed photos keep their own licenses, given with each one. The others remain their owners' property.
- `also` (optional): a second source link.
- `formerId` (optional): the link name, or list of names, an entry had before it was retitled or merged. It keeps old links and saved entries working. Links are the title in lower case with hyphens.

## Good to know

- The material notes and questions on entry pages are general. They describe the material, not the product. Each links to a Wikipedia article for background.
- Every entry was checked against one published source in December 2026. Some of those sources are the makers' own pages, so their figures are claims, not independent findings.
- Shop links were checked in December 2026. Prices and stock change.
- Shortlists are kept in the reader's browser. When the one-file copy runs as a claude.ai artifact, they are kept with the reader's account instead.
