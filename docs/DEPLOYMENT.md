# Deployment

## Lokaal

```bash
npm start
```

De dependency-vrije server luistert op `http://localhost:4173`. `PORT` kan worden gebruikt om een andere poort te kiezen:

```bash
PORT=8080 npm start
```

## GitHub Pages

De SPA gebruikt hash-routing en kan daardoor zonder rewrites op GitHub Pages draaien.

1. Open repository **Settings > Pages**.
2. Kies **Deploy from a branch**.
3. Selecteer `main` en `/ (root)`.
4. Sla de instellingen op.

De publicatie bevat:

- `index.html`
- `styles.css`
- `app.js`
- documentatiebestanden

## Andere statische hosting

Upload de repositoryroot naar bijvoorbeeld een statische hostingservice. Vereiste rewrite-regels zijn niet nodig omdat alle routes na `#` blijven.

## Productiedomein

Voor een productievariant:

- Serveer via HTTPS
- Voeg een Content Security Policy toe
- Host fonts lokaal of leg leveranciers expliciet vast
- Vervang `window.PulseAPI` door geauthenticeerde API-calls
- Voeg logging, rate limits en audittrails server-side toe
- Gebruik geanonimiseerde bronrecords
- Test toegankelijkheid, contrast en toetsenbordnavigatie
- Houd mockdata uit productiebronnen gescheiden

## Live-data migratie

1. Implementeer de Source Adapter v2.
2. Voeg identity- en tenantisolatie toe.
3. Leg bronrecht en dataclassificatie vast.
4. Activeer source validation.
5. Vervang mockrecords incrementeel per bron.
6. Verifieer dat confidence- en evidence-ID's stabiel blijven.
7. Voeg observability en retrybeleid toe.

De UI hoeft niet te worden vervangen; de bronlaag kan achter `window.PulseAPI` en de paginarendering worden geplaatst.
