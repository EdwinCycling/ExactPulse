# Functies

## Navigatie en klantgroepen

### Entrepreneurs

- Finance: boekhouding, facturatie, cashflow en betalingen
- CRM: relatiebeheer, sales en offertes
- HR: medewerkers, verlof, performance en documenten
- Payroll: salarisverwerking
- Projects: projectbeheer en urenregistratie
- Expenses: declaraties en goedkeuringen
- Manufacturing: productie, werkorders, planning, voorraad, BOM en inkoop
- Commerce: e-commerce en orderverwerking

### Accountants

- Practice Management / Accounting Practice
- Client Management
- Reporting en Consolidation
- Compliance en Automation
- Advisory en Client Collaboration

## Dashboard

Het dashboard toont:

- AI-briefing
- Klantsignaalvolume
- AI-vragen
- Supportcases
- Nieuwe ideeën
- Vierbrongrafiek
- Toptrends
- Productprioriteiten
- Directe links naar evidence

## Customer Signals

Vier signalenpaden zijn beschikbaar:

1. Idea Board
2. In-App Usage
3. AI Questions
4. Support

Gebruikers kunnen zoeken, filteren op product en sorteren op recentheid, impact of stemmen. De huidige tabel toont representatieve voorbeelden uit de grotere dataset en vermeldt het aantal achterliggende records.

## Trendanalyse

Trends bevatten:

- Groeipercentage
- Signaalvolume
- Productkoppeling
- Patroon over tijd
- Nieuwe en afnemende onderwerpen
- Directe “Why is this trending?”- en Show Evidence-flows

## Domeinpagina's

Elke domeinpagina toont automatisch:

- Domein Health Score
- Belangrijkste trends
- Top klantproblemen
- Top AI-vragen
- Sterkst groeiende functionaliteit
- Meest gevraagde verbeteringen
- Roadmapaanbevelingen
- Productadoptie
- Actieve gebruikers
- Actieve klanten
- Onboarding Success Rate
- Productpagina- of opportunity-reportgenerator

## Roadmap Advisor

Aanbevelingen combineren:

- AI-score
- Verwachte impact
- Confidence
- Ideeën
- AI-vragen
- Supportcases
- Usage-indicatoren
- Product- en domeincontext

Show Evidence opent dezelfde traceerbare onderbouwing voor ieder advies.

## AI-samenvatting

Bij ieder klantprobleem is beschikbaar:

- AI-verklaring
- Trendimpact
- Aantal klanten
- Personas
- Producten
- Dataperiode
- Confidence-uitleg
- Evidence-tab
- Voorbeeldmails
- AI-vragen

## Show Evidence

De onderscheidende bewijsflow toont:

1. Bijdrager-ideeën
2. Relevante supportcases
3. Semantisch gerelateerde AI-vragen
4. Gebruiks- en funnelsignalen
5. Klantmails

Manufacturing bevat daarnaast:

- 127 ideeën
- 48 supportcases
- 382 AI-vragen
- 16.000 planningssessies
- 14% afname in succesvolle sessies
- 89% confidence

## Pulse AI-chat

De chat is op iedere pagina beschikbaar en reageert in de gekozen taal. Voorbeeldvragen:

- Wat zijn de grootste klantproblemen?
- Welke onderwerpen stijgen het snelst?
- Waarom adviseren jullie onboarding te verbeteren?
- Welke producten hebben de hoogste adoptie?
- Waarom is deze trend belangrijk?
- Welke klanten worden geraakt?
- Hoe betrouwbaar is deze conclusie?
- Toon bewijs.

### Agentmodus

Pulse Agent werkt volledig client-side en gebruikt de lokale PMpulse-dataset. Daardoor blijft de demo functioneel op GitHub Pages, Netlify en andere statische hosting.

Vijf antwoordniveaus:

1. **Kort** — één kernbesluit
2. **Praktisch** — actiepunten
3. **Analytisch** — metrics, signalen en bronbewijs
4. **Strategisch** — kansen, risico's en roadmaprichting
5. **Executive** — besluitvoorstel, waarde, confidence en MT-vraag

Rolperspectieven:

- CPO
- Accountant
- Salarisspecialist
- HR-directeur
- Finance manager
- Sales-/CRM-directeur
- Projectcontroller
- Expense administrator
- Manufacturing planner
- E-commerce manager

De geselecteerde rol bepaalt automatisch het primaire domein, de analysekant en de actietaal. Niveau en rol worden opgeslagen in de voorkeurencookie.

## NL/EN

- Taalkeuze in het `TF`-profielmenu
- Interface- en dashboardteksten worden vertaald
- Contextuele AI-antwoorden in de gekozen taal
- Keuze wordt opgeslagen in de `pmpulse-preferences`-cookie met lokale fallback

## Light en dark mode

- Licht is de standaard
- Themawissel in het `TF`-profielmenu
- Dashboard, tabellen, popups, chat, pipeline en journeylagen ondersteunen beide modi
- Keuze wordt hersteld via cookie bij iedere nieuwe appstart

## Start- en shellgedrag

- PMpulse opent altijd op Dashboard
- Een welcome-modal verschijnt over een geladen en licht geblurde app
- De hoofdthema's zitten in topbarmenudropdowns
- Entrepreneurs en Accountants tonen alleen de eigen PMpulse-domeinen
- Intelligence bevat bronnen, signalen, trends, roadmap, inzichten en knowledge
- De globale zoekbalk opent pas via het vergrootglaspictogram of `Ctrl/Cmd + K`
- Pulse Agent is gedockt en opent via het vraagtekenpictogram

## Databronnen

De Databronnenpagina toont zeven mockconnectoren:

- Idea Board
- AI Agent Questions
- Support Hub
- In-App Telemetry
- Customer Research
- NPS & Surveys
- Account Intelligence

Per bron zijn volume, laatste sync, kwaliteit en status zichtbaar. Knoppen simuleren een sync of verbindingstest. De pagina bevat ook de toekomstige Source Adapter API.
