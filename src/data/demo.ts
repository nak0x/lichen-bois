import type { EssenceId, Answers, Mesures, ProprieteId, TestId } from '@/types/content'

// Spécimen de démo : données minimales, le store complète les champs manquants au démarrage.
// Décision : SpecimenDemo n'implémente pas Specimen complet pour ne pas forcer des données
// vides sans signification (photos, notes, defis, creeLe). Voir docs/DECISIONS.md.
export interface SpecimenDemo {
  id: string
  nom: string
  mesures?: Mesures
}

// Injection progressive des données pendant la démo.
export interface InjecteEtape {
  mesures?: true
  answers?: Answers
  identification?: EssenceId
  resultatsTests?: Partial<Record<TestId, string>>
  defi?: {
    essenceId: EssenceId
    cites: ProprieteId[]
  }
}

export interface Etape {
  id: string
  route: string
  texte: string
  injecte?: InjecteEtape
}

export interface Demo {
  specimens: SpecimenDemo[]
  etapes: Etape[]
}

// Parcours de soutenance : un seul spécimen physique, la section de frêne (~600 g).
// Les contrastes pin / forsythia (qui exigeaient d'autres morceaux de bois en main)
// sont retirés ; l'arc pédagogique complet tient en 9 étapes.
// Section de frêne : 24 × 8 × 4,5 cm = 864 cm³ ; 600 g → densité 0,69 (lourd).
export const demo: Demo = {
  specimens: [
    { id: 'demo-frene', nom: 'Section n°1', mesures: { longueur: 24, largeur: 8, epaisseur: 4.5, masse: 600 } },
  ],
  etapes: [
    {
      id: 'principe',
      route: '/',
      texte: 'Comprendre avant de faire. Le numérique avant et après la sortie, jamais à sa place.',
    },
    {
      id: 'densite',
      route: '/observer/demo-frene?test=soupeser',
      texte: 'Une section posée sur la table — on ne sait pas encore ce que c\'est. On la soupèse, on mesure : densité 0,69. Lourd.',
      injecte: { mesures: true, answers: { masse: 'lourd' } },
    },
    {
      id: 'coupe',
      route: '/observer/demo-frene?test=coupe',
      texte: 'À la loupe : un anneau de gros pores au début de chaque cerne. Pas de résine.',
      injecte: { answers: { resine: 'non', coupe: 'pores-zone' } },
    },
    {
      id: 'identifier',
      route: '/identifier/demo-frene',
      texte: 'Il reste deux candidats. L\'app ne tranche pas : elle propose le test qui les départage — la moelle.',
      injecte: {},
    },
    {
      id: 'moelle',
      route: '/identifier/demo-frene',
      texte: 'Moelle fine : proposition, frêne. On confirme par l\'écorce.',
      injecte: { answers: { moelle: 'fine', ecorce: 'grise-losanges' }, identification: 'frene' },
    },
    {
      id: 'fiche',
      route: '/atlas/frene',
      texte: 'Pourquoi le frêne est tenace : la coupe l\'explique. Les usages restent cachés.',
    },
    {
      id: 'defi-manche',
      route: '/defis/manche-hache?specimen=demo-frene',
      texte: 'Le défi : un manche de hache. Le jeune choisit, justifie, puis l\'app révèle.',
      injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'fendabilite'] } },
    },
    {
      id: 'if',
      route: '/defis/arc-simple?essence=if',
      texte: 'Et pour un ustensile ou un arc ? L\'if est parfait… et toxique. Rien dans le bois ne le dit : ça ne se déduit pas, ça s\'apprend.',
      injecte: { defi: { essenceId: 'if', cites: ['elasticite', 'tenacite'] } },
    },
    {
      id: 'cloture',
      route: '/?demo=cloture',
      texte: 'Ce qui se rattrape se déduit. Ce qui ne se rattrape pas s\'apprend.',
    },
  ],
}
