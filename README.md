# Eco-conscious design solutions

A website for a list of 197 eco-conscious design solutions, in seven sections: furniture, architecture, packaging, fashion, transportation, products and energy. Readers can search, filter by section or material, and save entries to a shortlist. Every entry also has a page of its own.

## See it

https://btodder.github.io/eco-design-solutions/

It is plain HTML, so any static host can serve it. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Change it

| To change | Edit |
|---|---|
| An entry | `data/entries.json` |
| The picture at the top | `src/scene.svg` |
| Colours and layout | `src/style.css` |
| Text of the main page and footer | `src/template.html` |
| Entry page layout, material notes and questions, material patterns | `src/shared.js` |
| How the main page behaves | `src/app.js` |
| How an entry page behaves, and its outer HTML | `src/entry.js`, `src/entry.html` |

Then rebuild (Node 18 or later, nothing to install):

```
npm run build
```

The build checks the data (numbering, repeated titles, unknown materials, source links) and writes `index.html`, `entries/`, `assets/` and `sitemap.xml`. Commit those, but don't edit them by hand. It also writes `dist/single.html`, a one-file copy where entries open inside the page.

## Entry fields

- `n`: the number, in order across the whole list.
- `material`: one of wood, bamboo, cork, plants, mycelium, seaweed, paper, textiles, plastics, rubber, metal, glass, earth, energy or systems.
- `title` and `text`.
- `source` (optional): an https link, shown as "Source".
- `formerId` (optional): the link name an entry had before it was retitled. It keeps old links and saved entries working. Links are the title in lower case with hyphens.

## Good to know

- The material notes and questions on entry pages are general. They describe the material, not the product, and carry no sources.
- Nine entries (4, 17, 26, 36, 61, 132, 142, 184 and 186) were researched and rewritten in December 2026 and carry source links. The rest have not all been checked against sources.
- Shortlists are kept in the reader's browser. When the one-file copy runs as a claude.ai artifact, they are kept with the reader's account instead.
