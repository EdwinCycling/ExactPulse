# Datamodel en mock-API

## Datasetvolumes

De browser genereert:

| Type | Aantal | Belangrijkste velden |
| --- | ---: | --- |
| AI Questions | 10.000 | `id`, `product`, `problemId`, `topic`, `text`, `persona`, `day` |
| Supportcases | 5.000 | `id`, `product`, `problemId`, `topic`, `text`, `company`, `day` |
| Ideeën | 3.000 | `id`, `product`, `problemId`, `topic`, `text`, `votes`, `company`, `day` |
| Klantprofielen | 500 | `company`, `persona`, `product`, `health`, `activeUsers`, `sessions` |
| Algemene problemen | 20 | `title`, `description`, `product`, `trend`, `confidence`, impact en volumes |
| Manufacturing-problemen | 5 | Uitgebreid met usage, usageDrop en uitgebreide confidence |

## Problem record

```js
{
  id: number,
  title: string,
  description: string,
  product: string,
  trend: number,
  confidence: number,
  ideas: number,
  questions: number,
  support: number,
  customers: number,
  impact: "Hoog" | "Middel" | "Laag",
  score: number,
  age: number,
  usage?: number,
  usageDrop?: number
}
```

## Productrecord

`productMeta` bevat per domein:

- Klantgroep
- Merkkleur
- Icon
- Health score
- Gebruikersvolume
- AI-vragen
- Supportcases
- Ideeën
- Trend
- Onboarding-succes
- Actieve klanten
- Actieve gebruikers
- Beschrijving
- Oplossingsgebieden

## Mock-API

### `PulseAPI.getSignals(options)`

```js
const result = await PulseAPI.getSignals({
  type: "question",
  product: "Manufacturing",
  query: "planning",
  limit: 25
});
```

Opties:

- `type`: `all`, `question`, `support`, `idea`
- `product`
- `query`
- `limit`

### `PulseAPI.getProblems(options)`

Geeft de 20 algemene klantproblemen terug, optioneel gefilterd op product.

### `PulseAPI.getRecommendations()`

Geeft AI-roadmapaanbevelingen met impact en confidence terug.

### `PulseAPI.getCustomers()`

Geeft alle 500 fictieve klantprofielen terug.

## Toekomstig Source Adapter v2-contract

Een echte read-only connector kan later records leveren met:

```text
signal_id
source_type
product_domain
customer_segment
occurred_at
message
topic_cluster
votes
status
metadata
```

Aanbevolen eisen:

- Pseudonimisering of anonimisering vóór ingest
- Idempotente bron-ID's
- Bronprovenance per record
- Toestemming per datatype
- Bewaarbeleid en verwijderverzoeken
- Read-only connecties
- Replaybare syncjobs
- Auditlog
- Schema- en qualitychecks

## Vertaling en voorkeuren

De volgende lokale voorkeuren worden opgeslagen:

- `pmpulse-language`
- `pmpulse-theme`
- `pmpulse-preferences` cookie

De cookie bevat uitsluitend `{ language, theme, agentLevel, agentRole }` en is 365 dagen geldig. Bij een HTTP-start heeft deze cookie voorrang; op `file://` wordt de lokale fallback gebruikt. Geen klantdata of AI-resultaten worden in cookie of `localStorage` opgeslagen.
