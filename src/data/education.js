/*
 * ============================================================
 *  OPLEIDINGEN (nieuwste bovenaan)
 * ------------------------------------------------------------
 *  instelling: naam van de school (laat leeg '' als je die niet wil tonen)
 *  periode:    bijv. '2025 – heden' of '2019 – 2023'
 *  status:     'Bezig', 'Diploma behaald' of 'Niet afgerond'
 * ============================================================
 */
const education = [
  {
    opleiding: 'Software Developer – MBO niveau 4',
    instelling: 'MBO Utrecht',
    periode: '2025 – heden',
    status: 'Bezig',
    beschrijving:
      'Webdevelopment (PHP, Laravel, MySQL), frontend (JavaScript, React, Bootstrap), OOP, UML, gamedevelopment en werken in Scrum-teams. Keuzedeel Mobile Application Design.',
  },
  {
    opleiding: 'Havo',
    instelling: '',
    periode: '',
    status: 'Niet afgerond',
    beschrijving:
      'Na de mavo doorgestroomd naar de havo. Ik merkte dat ik meer interesse had in praktisch leren en ben daarom overgestapt naar het mbo.',
  },
  {
    opleiding: 'Mavo',
    instelling: '',
    periode: '',
    status: 'Diploma behaald',
    beschrijving: '',
  },
]

export default education
