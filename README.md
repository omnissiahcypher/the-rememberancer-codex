# The Rememberancer Codex

A personal Warhammer 40,000 lore atlas: galaxy map, era storylines, character dossiers, and a Battles & Campaigns section. It is a fan project and is not affiliated with Games Workshop.

## Battles & Campaigns

Open it from the swords button on the left of the galaxy view.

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
npm run dev     # client and API
npm run check   # tsc
npm run build   # production build
```
