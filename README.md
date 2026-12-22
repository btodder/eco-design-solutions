# Eco-conscious design solutions

A one-page website for a list of 197 eco-conscious design solutions, in seven sections: furniture, architecture, packaging, fashion, transportation, products and energy. Readers can search, filter by section or material, and save entries to a shortlist.

## See it

Open `index.html` in a browser. It is self-contained apart from two Google Fonts, so any static host can serve it.

## Change it

| To change | Edit |
|---|---|
| An entry | `data/entries.json` |
| The picture at the top | `src/scene.svg` |
| Colours and layout | `src/style.css` |
| Behaviour and material patterns | `src/app.js` |
| Page text | `src/template.html` |

Then rebuild (Node 18 or later, nothing to install):

```
npm run build
```

The build checks the data (numbering, repeated titles, unknown materials, source links) and writes `index.html`. Don't edit `index.html` by hand.

## Entry fields

- `n`: the number, in order across the whole list.
- `material`: one of wood, bamboo, cork, plants, mycelium, seaweed, paper, textiles, plastics, rubber, metal, glass, earth, energy or systems.
- `title` and `text`.
- `source` (optional): an https link, shown as "Source".
- `formerId` (optional): the link name an entry had before it was retitled. It keeps old links and saved entries working. Links are the title in lower case with hyphens.

## Good to know

- Nine entries (4, 17, 26, 36, 61, 132, 142, 184 and 186) were researched and rewritten in December 2026 and carry source links. The rest have not all been checked against sources.
- Shortlists are kept in the reader's browser. When the page runs as a claude.ai artifact, they are kept with the reader's account instead.
