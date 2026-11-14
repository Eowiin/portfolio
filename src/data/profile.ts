// Parcours, formation et compétences affichés sur l’accueil.
// Une liste vide masque la section correspondante.

export type Experience = {
  company: string;
  role: string;
  /** Mention courte affichée à côté du rôle (« Freelance », « Stage »…). */
  kind?: string;
  start: string;
  /** null = poste en cours. */
  end: string | null;
  context?: string;
  /** Évolution du contrat, affichée sous le rôle. */
  path?: string;
  highlights: string[];
  stack: string[];
};

export type Education = {
  school: string;
  title: string;
  place?: string;
  period: string;
  note?: string;
};

export type SkillGroup = {
  domain: string;
  items: string[];
};

export const experiences: Experience[] = [
  {
    company: "IT-OneView",
    role: "Développeur full-stack",
    start: "sept. 2025",
    end: null,
    context: "SaaS B2B multi-tenant",
    path: "Stage à temps partiel → stage à temps plein → CDD → freelance",
    highlights: [
      "Abonnements Stripe : offres freemium, périodes d’essai, limites par siège et par formule.",
      "Parcours d’arrivée et de départ pilotés par événements, avec emails, SMS et signature électronique.",
      "Connexion par passkeys (WebAuthn) et module de scoring de conformité ISO 27001.",
      "Surveillance automatique des sauvegardes ; latence de l’interface réduite par des optimisations SQL et API.",
    ],
    stack: ["Laravel", "Angular", "PostgreSQL", "Redis", "WebSockets", "Stripe"],
  },
  {
    company: "Ministère des Armées",
    role: "Développeur Python",
    kind: "Stage",
    start: "févr. 2024",
    end: "juin 2024",
    highlights: [
      "Plugins NetBox open source pour mieux suivre le parc et l’infrastructure informatique.",
      "Vues de topologie réseau, outils de requête et centralisation de l’inventaire matériel.",
    ],
    stack: ["Python", "Django", "NetBox", "PostgreSQL", "Docker"],
  },
  {
    company: "Epitech Paris",
    role: "Assistant pédagogique technique",
    start: "avr. 2023",
    end: "janv. 2024",
    context: "Web Academy, Coding Academy, MSc Pro",
    highlights: [
      "Accompagnement d’étudiants en développement sur les stacks web modernes et la revue de code.",
    ],
    stack: [],
  },
  {
    company: "Scalesquad",
    role: "Développeur logiciel",
    kind: "Stage",
    start: "juil. 2022",
    end: "déc. 2022",
    highlights: [
      "Plateforme interne d’inventaire et de supervision du parc informatique, en remplacement d’un logiciel sous licence.",
      "Script de collecte des informations machines, en partie via SNMP.",
    ],
    stack: ["Django", "SNMP"],
  },
];

export const education: Education[] = [
  {
    school: "Epitech Paris",
    title: "MSc Computer Science",
    period: "2021 – 2026",
    note: "Diplôme bac + 5 et titre RNCP de niveau 7",
  },
  {
    school: "Inha University",
    title: "Échange universitaire",
    place: "Incheon, Corée du Sud",
    period: "2024 – 2025",
  },
];

export const languages = ["Français, langue maternelle", "Anglais, niveau C1"];

// Uniquement ce que j’ai utilisé en entreprise ou sur un projet publié.
export const skills: SkillGroup[] = [
  {
    domain: "Backend",
    items: ["Python", "Django", "PHP", "Laravel", "PostgreSQL", "MySQL", "SQLite", "Redis", "Celery"],
  },
  {
    domain: "Mobile",
    items: ["Flutter", "Dart", "React Native"],
  },
  {
    domain: "Front-end",
    items: ["TypeScript", "Angular", "React", "Svelte"],
  },
  {
    domain: "Systèmes",
    items: ["C", "C++", "Rust"],
  },
  {
    domain: "Production",
    items: ["Docker", "GitHub Actions", "nginx", "WebSockets", "Stripe", "App Store", "Google Play"],
  },
];
