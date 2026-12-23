# KMD Christmas tree

A 5-second, seamlessly looping GIF: the landing hero's wind and water lines draw a Christmas tree, then blow it away.
Standalone tool; nothing here ships with the landing page.

| File | Use |
| :--- | :--- |
| `kmd-christmas-tree-linkedin.gif` | Post this one: 536 × 670, 20 fps |
| `kmd-christmas-tree-hd.gif` | Master: 1080 × 1350, 25 fps |

## Change it

```bash
git submodule update --init   # from the repo root: the logo comes from the design system
cd social/christmas-tree
npm install && npx playwright install chromium
npm run preview               # live canvas with a slider for every setting
npm run render                # writes the LinkedIn GIF
npm run render:hd             # writes the HD GIF
```

In the preview, **Copy changes** copies your tweaks as JSON. Put them in `config.js`, or try them once:

```bash
npm run render -- --config '{"lineDecay": 250, "windLines": 140}' --out /tmp/test.gif
```

`config.js` documents every setting. The usual ones: `lineDecay` (trail length), `windLines` / `waterLines` /
`ambientLines` (how many lines at once), `lineSpeed`, `boughs`, `twigsPerBough`, `lights`, `drawEnd` (how fast
the tree draws), `releaseStart` (how long it holds). The LinkedIn preset in `render.mjs` overrides `fps`,
`lineWidth`, `headRadius` and `lightRadius`, because thin lines vanish at the smaller size.

## Why it loops

Every line is a fixed path, and its visible part depends only on the loop position (0..1). The frame after the
last one is therefore exactly the first. Keep `shimmerCycles` a whole number.
