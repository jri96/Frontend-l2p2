/*
 * ============================================================
 *  PROJECTEN
 * ------------------------------------------------------------
 *  Een nieuw project toevoegen? Kopieer een blok { ... },
 *  plak het bovenaan de lijst en pas de velden aan.
 *
 *  slug          uniek, kleine letters en streepjes (wordt de url: /projecten/<slug>)
 *  titel         naam van het project
 *  samenvatting  1 zin, te zien op de project-card
 *  beschrijving  lijst met alinea's voor de detailpagina
 *  categorie     'Web', 'Game', 'Design' of 'Frontend' (bepaalt de filterknoppen)
 *  team          'Solo' of 'Team (4 personen)' enz.
 *  rol           jouw rol / bijdrage (verplicht bij teamprojecten!)
 *  periode       bijv. 'Leerjaar 2 · periode 1'
 *  technieken    lijst met gebruikte technieken (worden badges)
 *  features      wat kan de applicatie?
 *  geleerd       wat heb je ervan geleerd?
 *  links         { github: '...', live: '...' } – leeg laten = knop verbergen
 *  uitgelicht    true = ook op de homepage tonen
 *  icoon         Bootstrap Icon voor de cover (https://icons.getbootstrap.com)
 *  kleuren       twee kleuren voor de verloop-achtergrond van de cover
 *  afbeelding    optioneel: zet een screenshot in /public/projecten/ en
 *                vul hier bijv. '/projecten/jamin.png' in. Dan wordt die
 *                gebruikt in plaats van het icoon.
 *  screenshots   optioneel: extra afbeeldingen voor de detailpagina
 * ============================================================
 */
const projects = [
  {
    slug: 'portfolio',
    titel: 'Persoonlijk portfolio',
    samenvatting: 'Deze website: een portfolio gebouwd met React, React Bootstrap, React Router en SASS.',
    beschrijving: [
      'Voor het vak Frontend (leerjaar 2, thema 2a) heb ik gekozen om een eigen portfolio te bouwen. Het doel: een website die ik kan meesturen als ik solliciteer voor een stage.',
      'Alle inhoud (projecten, opleidingen, werkervaring, vaardigheden) staat in losse data-bestanden. Daardoor kan ik makkelijk nieuwe projecten toevoegen zonder de componenten aan te passen.',
      'De styling is gemaakt door de variabelen van Bootstrap aan te passen met SASS: eigen kleuren uit Flat UI Colors, twee Google Fonts, ronde hoeken en schaduwen in plaats van randen.',
    ],
    categorie: 'Frontend',
    team: 'Solo',
    rol: 'Ontwerp (wireframes), ontwikkeling en inhoud',
    periode: 'Leerjaar 2 · periode 2',
    technieken: ['React', 'Vite', 'React Bootstrap', 'React Router', 'SASS', 'Motion', 'React Hook Form'],
    features: [
      'Meerdere pagina’s met React Router (incl. 404-pagina)',
      'Projecten filteren op categorie en zoeken op naam of techniek',
      'Detailpagina per project via een dynamische route',
      'Contactformulier met validatie (React Hook Form)',
      'Lichte en donkere modus, onthouden in de browser',
      'Volledig responsive, zonder horizontale scrollbar',
    ],
    geleerd: [
      'Een React-project opzetten met een duidelijke mappenstructuur',
      'Werken met een layout-component en <Outlet /> van React Router',
      'Bootstrap aanpassen via SASS-variabelen in plaats van veel eigen CSS',
      'Data scheiden van componenten zodat de site makkelijk uit te breiden is',
    ],
    links: {
      github: 'https://github.com/jri96/Frontend-l2p2',
      live: 'https://jri96.github.io/Frontend-l2p2/',
    },
    uitgelicht: true,
    icoon: 'bi-person-badge',
    kleuren: ['#6c5ce7', '#00b894'],
  },
  {
    slug: 'jamin-magazijn',
    titel: 'Jamin magazijnbeheer',
    samenvatting: 'Laravel MVC-applicatie voor snoepfabrikant Jamin: producten, leveranciers, leveringen en allergenen.',
    beschrijving: [
      'Een backend-project in meerdere opdrachten voor het (fictieve) magazijn van Jamin. De applicatie laat per product zien welke leveringen er zijn geweest en welke allergenen erin zitten, en geeft een overzicht van leveranciers en hun producten.',
      'De database bestaat uit stamtabellen (Product, Allergeen, Leverancier) en koppeltabellen (Magazijn, ProductPerAllergeen, ProductPerLeverancier). Alle tabellen hebben systeemvelden zoals IsActief, Opmerking, DatumAangemaakt en DatumGewijzigd.',
      'Er moest gewerkt worden met een vaste git-workflow: per userstory een feature branch, die via dev naar main wordt gemerged.',
    ],
    categorie: 'Web',
    team: 'Solo',
    rol: 'Volledige backend: database, MVC-structuur, userstories en git-workflow',
    periode: 'Leerjaar 2 · periode 1',
    technieken: ['Laravel', 'PHP', 'MySQL', 'PDO', 'Stored procedures', 'OOP', 'MVC', 'Git'],
    features: [
      'Leveringsinformatie per product',
      'Allergeneninformatie per product',
      'Overzicht van leveranciers en hun geleverde producten',
      'Nieuwe levering toevoegen',
    ],
    geleerd: [
      'Userstories met scenario’s vertalen naar werkende functionaliteit',
      'Stored procedures aanroepen via PDO',
      'Werken met feature branches, dev en main',
      'Een database specificeren en normaliseren',
    ],
    links: {
      github: 'https://github.com/jri96/L2P1BE-3.3-4.3',
      live: '',
    },
    uitgelicht: true,
    icoon: 'bi-box-seam',
    kleuren: ['#e84393', '#fd79a8'],
  },
  {
    slug: 'smilepro',
    titel: 'SmilePro – tandartspraktijk',
    samenvatting: 'Teamproject voor een tandartspraktijk, gebouwd in sprints met Scrum en Azure DevOps.',
    beschrijving: [
      'SmilePro is een applicatie voor een tandartspraktijk die we met een team van vier hebben gebouwd. Iedereen in het team was verantwoordelijk voor één rol in de applicatie: patiënt, assistent, tandarts of praktijkmanager.',
      'De backlog stond in Azure DevOps: de vier rollen waren de epics, taken van gebruikers de features en de userstories de product backlog items. Elke sprint was een release, te beginnen met het MVP in sprint 1.',
      'Code staat op GitHub, met één branch per userstory. We reviewden en testten elkaars werk in vaste duo’s.',
    ],
    categorie: 'Web',
    team: 'Team (4 personen)',
    rol: 'Verantwoordelijk voor alle userstories van de rol Praktijkmanager; reviewen en testen van het werk van een teamgenoot',
    periode: 'Leerjaar 2 · periode 2',
    technieken: ['Scrum', 'Azure DevOps', 'Git', 'GitHub', 'Userstories'],
    features: [
      'Functionaliteit per rol: patiënt, assistent, tandarts en praktijkmanager',
      'Planning in sprints met releases (MVP → release 2 → release 3)',
    ],
    geleerd: [
      'Een backlog opbouwen met epics, features en PBI’s',
      'Samenwerken in één codebase met feature branches',
      'Code van anderen reviewen en testen',
    ],
    links: {
      github: 'https://github.com/jri96/Project-L2-P2',
      live: '',
    },
    uitgelicht: true,
    icoon: 'bi-emoji-smile',
    kleuren: ['#0984e3', '#74b9ff'],
  },
  {
    slug: 'windkracht-12',
    titel: 'Windkracht-12 kitesurfschool',
    samenvatting: 'Laravel-webapp om kitesurflessen te reserveren en te beheren, met rollen voor klant, instructeur en eigenaar.',
    beschrijving: [
      'Een webapplicatie voor kitesurfschool Windkracht-12. Klanten kunnen lessen reserveren, en de school kan lessen, klanten en instructeurs beheren.',
      'Er is gewerkt met inloggen, sessies en rollen (klant, instructeur, eigenaar), zodat elke gebruiker alleen ziet wat voor hem bedoeld is. De sprintplanning stond in Azure DevOps.',
    ],
    categorie: 'Web',
    team: '', // TODO: 'Solo' of 'Team (x personen)'
    rol: '', // TODO: beschrijf wat jij precies hebt gebouwd (leeg = verborgen)
    periode: 'Leerjaar 1',
    technieken: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Azure DevOps'],
    features: [
      'Inloggen en sessiebeheer',
      'Rollen: klant, instructeur en eigenaar',
      'Lessen reserveren en accountoverzicht',
      'Homepage in een oceaan-thema',
    ],
    geleerd: [
      'Authenticatie en rollen in Laravel',
      'Migrations en Blade-views',
      'Een sprint plannen met epics, features, PBI’s en taken',
    ],
    links: {
      github: '',
      live: '',
    },
    uitgelicht: false,
    icoon: 'bi-wind',
    kleuren: ['#00cec9', '#0984e3'],
  },
  {
    slug: 'star-catcher',
    titel: 'Star Catcher',
    samenvatting: 'Browsergame in Phaser 3: vang vallende sterren met je ruimteschip en ontwijk asteroïden.',
    beschrijving: [
      'Star Catcher is mijn eindproject voor gamedevelopment. Je bestuurt een ruimteschip dat vallende sterren moet vangen, terwijl je asteroïden ontwijkt.',
      'Hoe kleiner en sneller de ster, hoe meer punten: een grote ster is 10 punten, een middelgrote 25 en een kleine 50. Je hebt drie levens en het spel wordt steeds moeilijker.',
      'Voordat ik ging bouwen heb ik een Game Design Document en een testformulier gemaakt.',
    ],
    categorie: 'Game',
    team: 'Solo',
    rol: 'Game design, ontwikkeling en testen',
    periode: 'Leerjaar 1 · eindproject',
    technieken: ['Phaser 3', 'JavaScript', 'HTML5 Canvas'],
    features: [
      'Drie soorten sterren met verschillende punten',
      'Asteroïden ontwijken',
      'Drie levens',
      'Moeilijkheid loopt op tijdens het spel',
    ],
    geleerd: [
      'Een game plannen met een Game Design Document',
      'Werken met scenes, physics en botsingen in Phaser',
      'Een game laten testen met een testformulier',
    ],
    links: {
      github: '',
      live: '',
    },
    uitgelicht: true,
    icoon: 'bi-stars',
    kleuren: ['#2d3436', '#6c5ce7'],
  },
  {
    slug: 'groei-mindfulness-app',
    titel: 'Groei – mindfulness-app (ontwerp)',
    samenvatting: 'Ontwerp van een mobiele app die eerstejaars verpleegkundigen helpt stress te verminderen.',
    beschrijving: [
      'Voor het keuzedeel Mobile Application Design heb ik een concept ontwikkeld voor een mindfulness-app. De doelgroep: verpleegkundigen in hun eerste werkjaar (22–27 jaar), die net uit de opleiding komen en veel stress ervaren.',
      'Na onderzoek naar bestaande apps en de doelgroep heb ik drie concepten geschetst. Het concept "Groei", met stemming, doelen en voortgang, is gekozen en verder uitgewerkt tot vormgevingsconcept met lo-fi wireframes in Figma.',
      'Het ontwerp is minimalistisch, met veel witruimte, zodat de app rust uitstraalt.',
    ],
    categorie: 'Design',
    team: 'Solo',
    rol: 'Onderzoek, doelgroepanalyse, schetsen en vormgevingsconcept',
    periode: 'Leerjaar 2 · keuzedeel',
    technieken: ['Figma', 'Wireframes', 'Doelgroeponderzoek', 'UX'],
    features: [
      'Stemming bijhouden',
      'Doelen stellen',
      'Voortgang bekijken',
    ],
    geleerd: [
      'Een doelgroep afbakenen met marktsegmentatie',
      'Van schets naar vormgevingsconcept werken',
      'Feedback van een opdrachtgever verwerken',
    ],
    links: {
      github: '',
      live: '',
    },
    uitgelicht: false,
    icoon: 'bi-flower1',
    kleuren: ['#00b894', '#55efc4'],
  },
  {
    slug: 'aurora-theater',
    titel: 'Aurora theater – ticketsysteem',
    samenvatting: 'PHP-ticketsysteem voor een theater, met inloggen en accountoverzichten.',
    beschrijving: [
      'Een ticketsysteem voor een theater. Ik heb onder andere aan de authenticatie gewerkt: inloggen, uitloggen, een overzicht voor medewerkers en een accountoverzicht.',
      'De userstories hebben we in het Nederlands geschreven in BDD-stijl (gegeven / wanneer / dan). Het project draaide in Docker en stond op GitHub.',
    ],
    categorie: 'Web',
    team: 'Team',
    rol: 'Authenticatie: inloggen, uitloggen, medewerkersoverzicht en accountoverzicht',
    periode: 'Leerjaar 1',
    technieken: ['PHP', 'MySQL', 'Docker', 'Git', 'BDD-userstories'],
    features: ['Inloggen en uitloggen', 'Overzicht voor medewerkers', 'Accountoverzicht'],
    geleerd: ['Merge conflicts oplossen in Git', 'Een project draaien in Docker', 'Userstories schrijven in BDD-stijl'],
    links: {
      github: '',
      live: '',
    },
    uitgelicht: false,
    icoon: 'bi-ticket-perforated',
    kleuren: ['#d63031', '#e17055'],
  },
  {
    slug: 'bootstrap-x-react',
    titel: 'Bootstrap x React (thema 1)',
    samenvatting: 'Eerste stappen met Bootstrap via npm in een React-app, met eigen kleuren via SASS.',
    beschrijving: [
      'In thema 1 van Frontend heb ik Bootstrap via npm geïnstalleerd in een Vite + React-app, in plaats van via een CDN.',
      'Daarna heb ik SASS toegevoegd en de primary en secondary kleur van Bootstrap aangepast met eigen variabelen.',
    ],
    categorie: 'Frontend',
    team: 'Solo',
    rol: 'Volledige opdracht',
    periode: 'Leerjaar 2 · periode 2',
    technieken: ['React', 'Vite', 'Bootstrap', 'SASS', 'npm'],
    features: ['Bootstrap cards in een grid', 'Eigen primary en secondary kleur'],
    geleerd: ['Bootstrap installeren met npm', 'Bootstrap-variabelen aanpassen met SASS'],
    links: {
      github: 'https://github.com/jri96/Frontend-l2p2/tree/main/thema-1-bootstrap-x-react',
      live: '',
    },
    uitgelicht: false,
    icoon: 'bi-bootstrap',
    kleuren: ['#7952b3', '#61dafb'],
  },
]

// Alle categorieën, automatisch afgeleid uit de projecten (voor de filterknoppen)
export const categories = [...new Set(projects.map((p) => p.categorie))]

export default projects
