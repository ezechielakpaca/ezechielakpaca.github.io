// Toutes les informations du profil. Modifie ce fichier pour mettre à jour
// l’alternance recherchée, les expériences, les compétences ou les liens.

export const profil = {
  nom: 'Marie-Ezéchiel Akpaca',
  email: 'ezechielakpaca@gmail.com',
  ville: 'Lille',
  liens: {
    github: 'https://github.com/ezechielakpaca',
    linkedin: 'https://www.linkedin.com/in/marie-ezechiel-akpaca/',
    behance: 'https://www.behance.net/ezechielakpaca',
  },
};

export const alternance = {
  missions: ['Java / Spring Boot', 'Full-stack', 'Analyse fonctionnelle', 'Front-end & UX'],
  fiche: [
    { cle: 'Début', valeur: 'Septembre 2027' },
    { cle: 'Contrat', valeur: 'Alternance', note: 'apprentissage ou professionnalisation' },
    { cle: 'Lieu', valeur: 'Lille et métropole', note: 'télétravail partiel possible' },
    { cle: 'Cadre', valeur: 'Master MIAGE visé', note: 'L3 MIAGE en cours, Université de Lille' },
  ],
};

export const experiences = [
  {
    quand: '2025 – 2026',
    ou: 'BFT · Bénin',
    poste: 'Développeur Java / Spring Boot, puis UX designer',
    points: [
      'Services backend et <strong>API REST</strong> pour un core banking system, dans une équipe de 20+ personnes.',
      'UX et prototypes d’une <strong>application de microcrédit</strong>.',
    ],
    tags: ['Java', 'Spring Boot', 'SQL', 'Figma'],
  },
  {
    quand: '2023 – 2024',
    ou: 'e-Gbavou · stage',
    poste: 'UX designer & développeur front-end',
    points: ['Interface en <strong>Vue.js / Nuxt.js</strong>, tests unitaires et intégration continue.'],
    tags: ['Vue.js', 'Nuxt.js', 'Tailwind', 'CI'],
  },
];

export const competences = [
  { label: 'Backend', items: ['Java', 'Spring Boot', 'API REST', 'SQL', 'Laravel'] },
  { label: 'Front-end', items: ['Vue.js', 'Nuxt.js', 'React', 'Angular', 'Tailwind CSS'] },
  { label: 'Produit & UX', items: ['Analyse fonctionnelle', 'Parcours utilisateurs', 'Wireframes', 'Figma'] },
  { label: 'Méthodes', items: ['Git', 'Agile', 'UML', 'Tests & TDD', 'CI'] },
];

export const formation = [
  { titre: 'Licence 3 MIAGE', lieu: 'Université de Lille', annees: '2026 – 2027' },
  { titre: 'DN MADE 1re année, Design de l’objet', lieu: 'Lycée Théophile-Legrand, Louvroil', annees: '2025 – 2026' },
  {
    titre: 'Licence 3 Informatique',
    lieu: 'IFRI, Université d’Abomey-Calavi',
    annees: '2020 – 2024',
    note: 'Soutenance en 2024, mention Très Bien',
  },
];

export const certifications = [
  { titre: 'UX Design', source: 'Google' },
  { titre: 'Project Management', source: 'Google' },
  { titre: 'Software Engineering', source: 'IBM · en cours' },
];

export const langues = ['Français C2', 'Anglais B1'];

// Bandeau défilant sous le hero
export const motsCles = ['Java', 'Spring Boot', 'API REST', 'Vue.js', 'React', 'SQL', 'UX / UI', 'Figma'];

// Chiffres de la section « À propos »
export const chiffres = [
  { valeur: '1', unite: 'an', label: 'Java / Spring Boot en banque' },
  { valeur: '20', unite: '+', label: 'personnes dans l’équipe' },
  { valeur: '6', unite: 'mois', label: 'de stage front-end' },
  { valeur: '2', unite: 'rôles', label: 'développeur et UX designer' },
];

// Capsules de la section Compétences (icônes Devicon : https://devicon.dev)
export const technos = [
  { nom: 'Java', icone: 'devicon-java-plain colored' },
  { nom: 'Spring Boot', icone: 'devicon-spring-plain colored' },
  { nom: 'Vue.js', icone: 'devicon-vuejs-plain colored' },
  { nom: 'React', icone: 'devicon-react-original colored' },
  { nom: 'Figma', icone: 'devicon-figma-plain colored' },
  { nom: 'Git', icone: 'devicon-git-plain colored' },
];
