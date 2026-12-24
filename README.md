# The Rememberancer Codex

A personal Warhammer 40,000 lore atlas: galaxy map, era storylines, character dossiers, and a Battles & Campaigns section. It is a fan project and is not affiliated with Games Workshop.

## Open it

The site lives at **https://omnissiahcypher.github.io/the-rememberancer-codex/**

The repository is public, so GitHub Pages is available on the free plan. Publishing is a GitHub Actions workflow (`.github/workflows/pages.yml`) that runs on every push to `main`.

Pages is currently set to deploy from the `gh-pages` branch. Switch it once, or the workflow will build and then have nowhere to publish:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The next push to `main` (or a manual run of the **Deploy Codex** workflow) publishes the site. Add it to an iPhone home screen from the Share menu. It opens full screen. After the first visit the atlas, including its pictures, is cached for offline use.

Routes use the URL hash (`#/battles`, `#/map`, and the rest), so a refresh stays on the same section. `404.html` is a copy of the app, which covers a request that never reaches the hash.

The Express server is not part of the published site. The client never calls it: every battle, dossier, and image is bundled or served as a static file. `npm run dev` still starts Express so Vite can run locally. `npm run build` writes the site to `dist/public` and, separately, a server bundle you do not need for Pages.

## Battles & Campaigns

The home screen opens the atlas in one tap. The era map still has the same swords button.

The section reuses the existing canvas `GalaxyMap` (segmentum backdrop, pan, and zoom) and the existing `TimelineSlider`. Battles are markers colored by era or by outcome and sized by significance. A campaign with two or more revealed battles draws a path through them in campaign order. The scrubber and the era ticks reveal battles in `sortYear` order. Play walks that order; pause stops it. Filters cover faction, era, and campaign, and the search box matches name, world, commander, and source.

Click a marker or a list row for the card: name, Imperial date, location, factions, commanders, outcome, why it mattered, campaign, and a book or codex source. A commander name links to a character dossier when `Character.name` matches. Dates that publications disagree on are called out on the card.

Markers are placed by segmentum in the same 0–1 frame as `client/src/data/galaxyData.ts`. They are not a survey chart.

## Adding a battle

Edit `client/src/data/battles.ts`. Append one object to `battles`. To extend a campaign, set `campaignId` and the next `campaignOrder`. `npm run check` does not execute the data, so run the validator while you edit:

```bash
npx tsx -e "import { validateBattleData } from './client/src/data/battles.ts'; const e = validateBattleData(); if (e.length) { console.log(e.join('\n')); process.exit(1); }"
```

Keep `significanceText` to two, three, or four sentences. Do not invent quotations. If a date or a famous detail is disputed or has been retold, set `chronologyNote`.

## Schema

### `BattleEra`

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `BattleEraId` | Stable era id. One of `great_crusade`, `horus_heresy`, `the_scouring`, `war_of_the_beast`, `age_of_apostasy`, `time_of_ending`, `era_indomitus`. |
| `name` | string | Label on the timeline and the card. |
| `year` | string | Short span shown under the era name. |
| `color` | string | Hex color used when markers are colored by era. |
| `galaxyEra` | number | Index into `eras` in `galaxyData.ts`, so the existing galaxy backdrop matches the period. |
| `summary` | string | One line on the era. |

### `Campaign`

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable id. Referenced by `Battle.campaignId`. |
| `name` | string | Arc label and filter entry. |
| `eraId` | `BattleEraId` | The era the campaign is filed under. A campaign may still contain a battle whose own era differs when the fighting crosses the boundary; Baal is the example. |
| `color` | string | Hex color of the path. |
| `summary` | string | What the path is connecting. |

A campaign needs at least two battles or the validator complains. A single famous battle can leave `campaignId` null.

### `Battle`

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable id, unique. Used in the UI and as the marker id. |
| `name` | string | Card title and map label. |
| `dateLabel` | string | What the card shows. Use a range or "year unfixed" rather than inventing a day. |
| `sortYear` | number | Timeline order. When one Imperial year is known, use `millennium * 1000 + year` (`005.M31` → `31005`, `745.M41` → `41745`). A decimal is only a tie-break inside the same year, not a day. If the year is unknown, pick a number that sits in the right place in the sequence and explain that on the card. |
| `eraId` | `BattleEraId` | Which era tick and era filter include this battle. |
| `campaignId` | string or null | Campaign this battle belongs to. Null if it stands alone. |
| `campaignOrder` | number or null | 1-based order along that campaign's path. Required when `campaignId` is set, null otherwise. |
| `segmentum` | `Solar` \| `Obscurus` \| `Ultima` \| `Tempestus` \| `Pacificus` | Region used for placement and the card. |
| `location` | string | World or system name. |
| `x`, `y` | number | Position in the galaxy frame, 0–1. See the top of `galaxyData.ts`. |
| `planetId` | string, optional | Id from `galaxyData.planets` when the world already exists there. |
| `positionApproximate` | boolean, optional | Set when even the segmentum is weakly attested. The card then says the marker is regional. |
| `factions` | string[] | Faction ids from `galaxyData.factions` (`imperium`, `chaos`, `orks`, `eldar`, `tau`, `necrons`, `tyranids`, `mechanicus`, `dark_mechanicum`, …). |
| `commanders` | `BattleCommander[]` | `name`, `factionId`, optional `role`. Use the dossier's `Character.name` exactly when a link should appear. |
| `outcome` | `BattleOutcome` | `imperial_victory`, `chaos_victory`, `xenos_victory`, `renegade_victory`, `pyrrhic`, `stalemate`, `inconclusive`, or `ongoing`. |
| `significance` | 1–5 | Marker size. 5 is galaxy-shaping. |
| `significanceText` | string | Why it mattered. Two to four sentences. No invented quotations. |
| `source` | string | Book, codex, or campaign publication. |
| `chronologyNote` | string, optional | Dispute, retcon, or an unfixed year. |
| `galaxyEra` | number, optional | Overrides the era's `galaxyEra` for the map backdrop. Used so the Great Rift appears at Cadia and after, and not for the whole of M41. |

### `BattleCommander`

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | string | Shown on the card. A link is drawn when this equals a `Character.name` in `client/src/data/characterLibrary.ts`. |
| `factionId` | string | Faction id, same set as battles. |
| `role` | string, optional | Short note, such as "Slain" or "Named Warmaster after the victory". |

## Scripts

```bash
npm run dev     # local preview (Vite, via Express)
npm run check   # tsc
npm run build   # static site in dist/public, plus an unused server bundle
```
