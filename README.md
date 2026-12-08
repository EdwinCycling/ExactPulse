# PMpulse

PMpulse is een fictief, volledig interactief customer-intelligenceplatform in een compacte enterprise-stijl. De applicatie combineert klantvragen, supportcases, ideeën, productgebruik en klantfeedback tot trends, productinzichten en onderbouwde roadmapaanbevelingen.

> Alle namen, organisaties, signalen, e-mails, gebruikers, scores en analyses zijn fictief en bedoeld voor demonstratie.

## Kernfunctionaliteit

- Dashboard met AI-briefing, KPI's, trends en productprioriteiten
- Twee hoofdklantgroepen: **Entrepreneurs** en **Accountants**
- 13 domeinpagina's voor Entrepreneurs en Accountants
- Volledige topbarmenustructuur met PMpulse-, Entrepreneurs-, Accountants- en Intelligence-dropdowns
- Vast gedockte Pulse Agent via het vraagtekenicoon
- Pulse Agent met 5 antwoordniveaus en 10 specialistische rolperspectieven
- Volledig client-side agentmodus, geschikt voor statische Netlify-hosting zonder backend
- PMpulse heartbeat-favicon voor browser-tabbladen
- Welkomstmodal over de volledig geladen Dashboard-start
- Profielmenu met taal- en themavoorkeuren
- Persistente basisinstellingen via `pmpulse-preferences`-cookie en lokale fallback
- 10.000 AI-vragen, 5.000 supportcases, 3.000 ideeën en 500 klantprofielen
- Dynamische zoekfunctie, filters en sortering
- Click-through signalen met AI-samenvatting, bronnen, voorbeeldmails en vragen
- Roadmap Advisor met impact- en confidence-scores
- Manufacturing-journey voor Product Manager Mark de Jong
- **Show Evidence**: van AI-aanbeveling naar ideeën, cases, vragen, usage-data en klantmails
- Product Opportunity Report-generator met ROI-indicatie
- AI-chat met contextgerichte productvragen
- Onboarding-, adoptie- en activatieanalyses
- Nederlandstalige en Engelstalige interface
- Lichte en donkere modus; licht is de standaard
- Databronnenpagina met zeven fictieve connectoren, kwaliteit, volumes en syncstatus
- Responsieve desktop-, tablet- en mobiele interface

## Snel starten

Vereisten: Node.js 18 of nieuwer.

```bash
npm start
```

Open daarna [http://localhost:4173](http://localhost:4173).

Voor Netlify kan de repository direct worden gepubliceerd met de meegeleverde `netlify.toml`.

Het project gebruikt geen runtime-dependencies. De applicatie kan ook rechtstreeks via `index.html` worden geopend.

## Projectstructuur

```text
.
|-- index.html             # Applicatieshell, navigatie, chat, modal en journeylaag
|-- styles.css             # Responsive enterprise-design, dark mode en tour-stijlen
|-- app.js                 # Data-generator, routes, pagina's, AI, popups en interacties
|-- server.js              # Dependency-vrije lokale HTTP-server
|-- package.json
`-- docs/
    |-- ARCHITECTURE.md
    |-- FEATURES.md
    |-- DATA-MODEL.md
    |-- USER-GUIDE.md
    |-- MANUFACTURING-JOURNEY.md
    `-- DEPLOYMENT.md
```

## Belangrijkste pagina's

| Route | Doel |
| --- | --- |
| `#dashboard` | AI-overzicht, KPI's, trends en prioriteiten |
| `#sources` | Mockdatabronnen, datakwaliteit en pipeline |
| `#signals` | Doorzoekbare klantsignalen |
| `#trends` | Groeiende en afnemende onderwerpen |
| `#roadmap` | AI-roadmapaanbevelingen |
| `#insights` | Cross-domein AI-inzichten |
| `#knowledge` | Product- en analysemethodologie |
| `#product/manufacturing` | Volledig uitgewerkt Manufacturing-domein |
| `#product/<domein>` | Productdetailpagina voor ieder domein |

## Manufacturing showcase

De Manufacturing-pagina bevat een uitgewerkt 08:00-08:40-scenario voor Mark de Jong, Senior Product Manager Manufacturing. De journey laat Dashboard, domeinnavigatie, zoeken, Show Evidence, Pulse Agent, AI-analyse, roadmapadvies, databronnen, Intelligence, persoonlijke instellingen en reportgeneratie zien. De kernroute is:

1. Klantprobleem
2. Signaalbronnen
3. AI-analyse
4. Roadmapadvies
5. Product Opportunity Report
6. ROI-beslissing

Open in de topbar het applicatiemenu via **PMpulse** en kies **Walkthrough Mark de Jong**.

## Data en privacy

- Alle data wordt lokaal en deterministisch gegenereerd in `app.js`.
- Er worden geen persoonsgegevens of echte klantdata verstuurd.
- De mock-API is beschikbaar via `window.PulseAPI`.
- De huidige bronadapter is expliciet gelabeld als demo.
- Zie [docs/DATA-MODEL.md](docs/DATA-MODEL.md) voor recordtypen, volumes en live-connectorrichting.

## Documentatie

- [Architectuur](docs/ARCHITECTURE.md)
- [Functies en interacties](docs/FEATURES.md)
- [Datamodel en mock-API](docs/DATA-MODEL.md)
- [Gebruikershandleiding](docs/USER-GUIDE.md)
- [Manufacturing journey](docs/MANUFACTURING-JOURNEY.md)
- [Deployment](docs/DEPLOYMENT.md)

## Validatie

De applicatie is end-to-end gecontroleerd op:

- Alle hoofd- en domeinroutes
- Zoek-, filter- en sorteerinteracties
- AI-chat en globale zoekfunctie
- NL/EN-weergave en light/dark-opslag
- Modal-tabbladen, 250 AI-vragen en voorbeeldmails
- Alle zeven mockdatabronnen
- De volledige Manufacturing-journey
- Show Evidence-volumes en Product Opportunity Report
- JavaScript-syntax via `node --check app.js`
