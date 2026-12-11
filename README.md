# Portfolio – Joeri Splinter

Mijn persoonlijke portfolio, gebouwd voor **Frontend leerjaar 2, periode 2 – opdracht 2a (Portfolio)**.
Ik gebruik deze website om te laten zien wat ik kan als ik solliciteer voor een stage.

🌐 **Live:** https://jri96.github.io/Frontend-l2p2/

**Gebouwd met:** React · Vite · React Bootstrap · React Router · SASS · Motion · React Hook Form · Bootstrap Icons

![Homepage](docs/screenshots/01-home.png)

---

## Inhoud van deze repository

```
Frontend-l2p2/
├── .github/workflows/        ← automatisch online zetten op GitHub Pages
├── docs/
│   ├── wireframes/              ← wireframes van alle pagina's (svg + png)
│   └── screenshots/             ← screenshots van de opgeleverde site
├── public/                      ← bestanden die direct worden meegeleverd (favicon, cv, afbeeldingen)
├── src/
│   ├── components/              ← herbruikbare onderdelen (navbar, footer, cards, tijdlijn …)
│   ├── data/                    ← ALLE INHOUD van de site (hier pas je teksten aan!)
│   ├── hooks/                   ← eigen React hooks (paginatitel, licht/donker thema)
│   ├── utils/                   ← hulpfuncties (asset: links naar /public die ook op GitHub Pages werken)
│   ├── pages/                   ← de pagina's (Home, Projecten, ProjectDetail, Over mij, Contact, 404)
│   ├── styles/
│   │   ├── _variables.scss      ← eigen Bootstrap-variabelen (kleuren, fonts, hoeken, schaduw)
│   │   └── _custom.scss         ← kleine extra styling met SASS-nesting
│   ├── App.jsx                  ← layout: navbar + <Outlet /> + footer
│   ├── index.scss               ← laadt variabelen → Bootstrap → eigen styling
│   └── main.jsx                 ← router met alle routes
├── thema-1-bootstrap-x-react/   ← werk van thema 1 (apart project)
├── index.html
├── package.json
└── vite.config.js
```

## Starten

```bash
npm install      # eenmalig: alle packages installeren
npm run dev      # ontwikkelserver starten → http://localhost:5173
npm run build    # productieversie maken in de map dist/
npm run lint     # code controleren met oxlint
```

### Online zetten (GitHub Pages)

Bij elke push naar `main` bouwt GitHub de site automatisch en zet hem online
(zie `.github/workflows/deploy.yml`). Na ongeveer een minuut staat de nieuwe versie op
https://jri96.github.io/Frontend-l2p2/. De voortgang zie je op GitHub onder het tabblad **Actions**.

---

## Pagina's

| Route | Pagina | Wat staat er op? |
|---|---|---|
| `/` | Home | Introductie, beschikbaarheid, statistieken, uitgelichte projecten, vaardigheden, opleiding/werk, call-to-action |
| `/projecten` | Projecten | Alle projecten, filteren op categorie en zoeken op naam of techniek |
| `/projecten/:slug` | Projectdetail | Beschrijving, features, wat ik geleerd heb, mijn rol, technieken, GitHub-link, vorige/volgende |
| `/over-mij` | Over mij | Over mij, tijdlijn met opleidingen en werkervaring, vaardigheden met niveaubalkjes, hobby’s |
| `/contact` | Contact | Contactformulier met validatie, contactgegevens, beschikbaarheid |
| `*` | 404 | Nette foutpagina voor onbekende url’s |

## Functies

- **React Router** met een layout-component (`App.jsx` + `<Outlet />`), een dynamische route per project en een 404-pagina
- **React Bootstrap** voor alle onderdelen: `Navbar`, `Container`, `Row`, `Col`, `Card`, `Button`, `Badge`, `Form`, `ToggleButton`, `ProgressBar`, `ListGroup`, `Breadcrumb`, `Toast` …
- **Eigen stijl via SASS-variabelen**: kleuren uit [Flat UI Colors](https://flatuicolors.com/palette/us), twee Google Fonts (Space Grotesk voor koppen, Inter voor tekst), geen randen maar schaduwen en ronde hoeken
- **Licht en donker thema** (Bootstrap 5.3 color modes), onthouden in `localStorage`
- **Projecten filteren en zoeken**
- **Contactformulier** met validatie via React Hook Form
- **Animaties bij scrollen** via Motion (staan uit als de bezoeker “minder beweging” heeft ingesteld)
- **Volledig responsive**, getest op 390 px en 1440 px breed, zonder horizontale scrollbar
- **Toegankelijk**: `aria-labels`, goede kopstructuur en zichtbare focus

### Extra component libraries (en waarom)

| Library | Waarvoor | Meerwaarde |
|---|---|---|
| [Motion](https://motion.dev) | `AnimatedSection.jsx` | Secties schuiven rustig in beeld, wat de site levendiger maakt |
| [React Hook Form](https://react-hook-form.com) | `Contact.jsx` | Validatie en foutmeldingen zonder zelf veel state bij te houden |
| [Bootstrap Icons](https://icons.getbootstrap.com) | overal | Iconen die passen bij Bootstrap |

---

## ✏️ Zelf aanpassen en uitbreiden

Alle teksten staan in **`src/data/`**. Je hoeft de componenten dus bijna nooit aan te raken.

| Wil je … | Pas dit bestand aan |
|---|---|
| je naam, intro, e-mail, GitHub of LinkedIn wijzigen | `src/data/profile.js` |
| een project toevoegen of wijzigen | `src/data/projects.js` |
| een opleiding toevoegen | `src/data/education.js` |
| werkervaring of een stage toevoegen | `src/data/experience.js` |
| vaardigheden of niveaus aanpassen | `src/data/skills.js` |
| hobby’s aanpassen | `src/data/hobbies.js` |
| een link in het menu toevoegen | `src/data/navigation.js` (+ route in `src/main.jsx`) |
| kleuren of lettertypes veranderen | `src/styles/_variables.scss` (fonts ook in `index.html`) |

### Een nieuw project toevoegen

1. Open `src/data/projects.js`.
2. Kopieer een bestaand blok `{ ... }` en plak het bovenaan de lijst.
3. Geef het een unieke `slug` (bijv. `'mijn-nieuwe-app'`). Dat wordt de url `/projecten/mijn-nieuwe-app`.
4. Vul de rest in. Met `uitgelicht: true` komt het project ook op de homepage.
5. Een screenshot gebruiken? Zet het bestand in `public/projecten/` en vul `afbeelding: '/projecten/bestand.png'` in.

### Een nieuwe pagina toevoegen

1. Maak `src/pages/MijnPagina.jsx` (kopieer bijvoorbeeld `NotFound.jsx` als begin).
2. Voeg in `src/main.jsx` een route toe: `{ path: 'mijn-pagina', element: <MijnPagina /> }`.
3. Voeg in `src/data/navigation.js` een link toe: `{ to: '/mijn-pagina', label: 'Mijn pagina' }`.

### Nog in te vullen (TODO)

- [ ] Eigen e-mailadres in `src/data/profile.js` (nu staat er een voorbeeld-adres)
- [ ] LinkedIn-link (optioneel)
- [ ] Bedrijf en periode bij werkervaring als hovenier (`src/data/experience.js`)
- [ ] Teamgrootte en jouw rol bij Windkracht-12 (`src/data/projects.js`)
- [ ] Screenshots van je projecten in `public/projecten/` zetten
- [ ] Optioneel: cv als pdf in `public/` en de bestandsnaam invullen bij `cv` in `profile.js`

---

## Wireframes

Omdat ik voor opdracht 2a (portfolio) heb gekozen, staan de wireframes in [`docs/wireframes/`](docs/wireframes).

| Home | Projecten | Projectdetail |
|---|---|---|
| ![Home](docs/wireframes/01-home-desktop.png) | ![Projecten](docs/wireframes/02-projecten-desktop.png) | ![Projectdetail](docs/wireframes/03-project-detail-desktop.png) |

| Over mij | Contact | Mobiel |
|---|---|---|
| ![Over mij](docs/wireframes/04-over-mij-desktop.png) | ![Contact](docs/wireframes/05-contact-desktop.png) | ![Mobiel](docs/wireframes/06-home-mobiel.png) |

## Screenshots

| Projecten | Projectdetail | Over mij |
|---|---|---|
| ![Projecten](docs/screenshots/02-projecten.png) | ![Detail](docs/screenshots/03-project-detail.png) | ![Over mij](docs/screenshots/04-over-mij.png) |

| Contact (validatie, donker thema) | Projecten (donker thema) | Mobiel |
|---|---|---|
| ![Contact](docs/screenshots/06-contact-validatie-donker-thema.png) | ![Donker](docs/screenshots/07-projecten-donker-thema.png) | ![Mobiel](docs/screenshots/08-home-mobiel.png) |

---

## Thema 1

Het werk van thema 1 (Bootstrap en NPM, Geef het je eigen stijl) staat in een eigen map:
[`thema-1-bootstrap-x-react/`](thema-1-bootstrap-x-react).
