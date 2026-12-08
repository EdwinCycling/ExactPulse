# Architectuur

## Overzicht

PMpulse is een dependency-vrije Single Page Application (SPA). De interface, datagenerator, mock-API, router, AI-simulaties en tour worden allemaal uitgevoerd in de browser.

```text
index.html
   |
   +-- styles.css
   |
   `-- app.js
         |-- state en configuratie
         |-- deterministische datagenerator
         |-- mock-API
         |-- hash-router
         |-- paginarendering
         |-- signalen- en evidenceflow
         |-- AI-chat
         |-- NL/EN-localisatie
         |-- light/dark-thema
         `-- Manufacturing journey
```

## Startup en voorkeuren

Bij iedere appstart wordt Dashboard als actieve route ingesteld. Nadat de pagina volledig is gerenderd toont PMpulse een welcome-modal boven de licht geblurde interface.

Basisvoorkeuren worden centraal beheerd door `persistBasePreferences`:

- Taal
- Light/dark-thema
- Cookie `pmpulse-preferences` met een levensduur van 365 dagen
- `pmpulse-language` en `pmpulse-theme` als lokale fallback voor `file://`-preview

## Technische keuzes

### Geen runtime-dependencies

De demo gebruikt vanilla HTML, CSS en JavaScript. Dit maakt inspectie, hosting en overdracht eenvoudig en voorkomt dat fictieve data via externe analytics- of visualisatieservices loopt.

### Hash-router

Routes gebruiken `location.hash`, bijvoorbeeld:

- `#dashboard`
- `#signals`
- `#sources`
- `#product/manufacturing`
- `#knowledge`

Het voordeel is dat de SPA op elke statische webserver werkt zonder rewrite-regels.

### In-browser rendering

Elke route rendert een zelfstandig hoofdscherm in `#app`. Oude eventlisteners op verwijderde pagina-elementen verdwijnen automatisch met de DOM. Document-level delegation wordt gebruikt voor drilldowns, evidence-knoppen en het openen van probleempopups.

### Deterministische mockdata

Een kleine seed-based pseudo-randomgenerator zorgt ervoor dat klantdata bij elke start consistent is. Zo blijven demo's reproduceerbaar zonder backend.

### Mock-API

`window.PulseAPI` is een browser-side contract voor:

- `getSignals`
- `getProblems`
- `getRecommendations`
- `getCustomers`

De UI kan later op echte API's worden aangesloten zonder de zichtbare informatiearchitectuur te wijzigen.

### AI-simulatie

De AI-laag is deterministic en werkt op de fictieve lokale dataset. Chatantwoorden, confidence-uitleg, recommendation-samenvattingen en conceptreports gebruiken vooraf definieerde regels en datapunten. Er wordt geen externe LLM aangeroepen.

## Ontwerpprincipes

1. **Bewijs vóór advies**: iedere conclusie moet terugvoeren naar brondata.
2. **Consistent productbegrip**: dezelfde thema's en scores worden in dashboard, producten en roadmap hergebruikt.
3. **Traceerbaar domeinmodel**: signalen verwijzen naar problem IDs en domeinen.
4. **Demo transparantie**: mockdata is zichtbaar gelabeld.
5. **Geen verborgen placeholders**: iedere route is gevuld en interactief.
6. **Toekomstbestendige adapters**: live data kan worden aangesloten via een stabiel broncontract.

## Belangrijkste modulen in `app.js`

### Data en configuratie

- `productMeta`: 13 domeinen, health, volumes, groepen en oplossingsgebieden
- `rawProblems`: 20 algemene klantproblemen
- `getDomainProblems`: domeinspecifieke problemen, waaronder vijf uitgebreide Manufacturing-problemen
- `generateSignals`: 18.000 signalen plus 500 klantprofielen

### Routing en pagina's

- `route`
- `renderDashboard`
- `renderDataSources`
- `renderSignals`
- `renderTrends`
- `renderRoadmap`
- `renderAIInsights`
- `renderKnowledgeHub`
- `renderProduct`
- `renderOnboarding`

### Evidence en AI

- `openProblemModal`
- `questionList`
- `exampleEmails`
- `generateProductPage`
- `answerChat`

### Experience

- `startJourney`
- `showJourneyStep`
- `applyTheme`
- `applyLanguage`

## Beveiliging en privacy

- Geen externe dataopslag
- Geen accountgegevens of API-sleutels
- Geen echte PII
- URL-invoer wordt in de lokale server als pad verwerkt en buiten de projectroot geweigerd
- Toekomstige connectoren moeten read-only, geanonimiseerd en voorzien van bronretentie zijn
