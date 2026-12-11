/*
 * ============================================================
 *  VAARDIGHEDEN
 * ------------------------------------------------------------
 *  niveau: getal van 0 t/m 100 (wordt een balkje op "Over mij")
 *  icoon:  naam van een Bootstrap Icon, zie https://icons.getbootstrap.com
 *  Zet op een eerlijke manier je niveau neer en pas het aan
 *  naarmate je beter wordt.
 * ============================================================
 */
const skills = [
  {
    categorie: 'Backend',
    icoon: 'bi-server',
    items: [
      { naam: 'PHP', niveau: 80 },
      { naam: 'Laravel', niveau: 80 },
      { naam: 'MySQL / SQL', niveau: 70 },
      { naam: 'OOP & MVC', niveau: 70 },
    ],
  },
  {
    categorie: 'Frontend',
    icoon: 'bi-window',
    items: [
      { naam: 'HTML & CSS', niveau: 75 },
      { naam: 'JavaScript', niveau: 60 },
      { naam: 'React', niveau: 50 },
      { naam: 'Bootstrap & SASS', niveau: 65 },
    ],
  },
  {
    categorie: 'Games & design',
    icoon: 'bi-controller',
    items: [
      { naam: 'Phaser 3', niveau: 55 },
      { naam: 'Unity (C#)', niveau: 25 },
      { naam: 'Figma / wireframes', niveau: 55 },
      { naam: 'UML-diagrammen', niveau: 60 },
    ],
  },
  {
    categorie: 'Werkwijze & tools',
    icoon: 'bi-kanban',
    items: [
      { naam: 'Git & GitHub', niveau: 70 },
      { naam: 'Scrum / Azure DevOps', niveau: 60 },
      { naam: 'Docker', niveau: 35 },
      { naam: 'VS Code / WAMP', niveau: 75 },
    ],
  },
]

// Korte lijst die op de homepage als "badges" wordt getoond
export const highlightedSkills = [
  'PHP',
  'Laravel',
  'MySQL',
  'JavaScript',
  'React',
  'Bootstrap',
  'SASS',
  'Phaser 3',
  'Git',
  'Scrum',
]

export default skills
