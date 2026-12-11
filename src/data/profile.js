/*
 * ============================================================
 *  PROFIEL – algemene informatie over jou
 * ------------------------------------------------------------
 *  Alles wat hier staat wordt op meerdere plekken in de site
 *  gebruikt (homepage, over mij, contact, footer).
 *  Pas de teksten gerust aan.
 *  Laat een veld leeg ('') om het te verbergen.
 * ============================================================
 */
const profile = {
  naam: 'Joeri Splinter',
  voornaam: 'Joeri',
  initialen: 'JS',

  // Wordt groot op de homepage getoond
  functie: 'Software Developer in opleiding',
  opleiding: 'MBO Software Developer niveau 4 · MBO Utrecht',
  locatie: 'Regio Woerden / Utrecht',
  leeftijd: 18,

  // Korte zin onder je naam op de homepage
  tagline:
    'Ik bouw webapplicaties met PHP en Laravel, en ontdek steeds meer van de frontend met React.',

  // Wordt getoond als groen labeltje. Laat leeg als je niets zoekt.
  beschikbaarheid: 'Op zoek naar een stageplek als software developer',

  // Langere tekst voor "Over mij". Elke string is een alinea.
  overMij: [
    'Hoi! Ik ben Joeri, 18 jaar en student Software Developer (niveau 4) aan het MBO Utrecht. Ik ben in 2025 begonnen met de opleiding.',
    'Na mijn mavo-diploma ben ik naar de havo gegaan, maar ik merkte dat ik veel meer haal uit praktisch bezig zijn. Daarom ben ik overgestapt naar het mbo, en dat was een goede keuze: hier leer ik door echte projecten te bouwen.',
    'Het sterkst ben ik in backend development met PHP en Laravel. Daarnaast werk ik met MySQL, maak ik UML-diagrammen en heb ik games gebouwd met Phaser 3. Dit portfolio heb ik zelf gemaakt met React, React Bootstrap en React Router.',
    'Naast school werk ik als hovenier. Daar heb ik geleerd om aan te pakken, zelfstandig te werken en een klus goed af te maken. Dat neem ik mee in alles wat ik bouw.',
  ],

  // Contactgegevens – VUL HIER JE EIGEN E-MAILADRES IN
  email: 'jouwnaam@voorbeeld.nl',
  github: 'https://github.com/jri96',
  githubGebruikersnaam: 'jri96',
  linkedin: '', // bijv. 'https://www.linkedin.com/in/jouw-naam'

  // Optioneel: zet een pdf in de map /public en vul hier de naam in, bijv. '/cv-joeri-splinter.pdf'
  cv: '',
}

export default profile
