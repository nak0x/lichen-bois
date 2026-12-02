import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Answers, EssenceId, Mesures, ProprieteId, TestId } from '@/types/content'
import { useCarnetStore } from '@/stores/carnet'

/** Données injectées à une étape de démonstration. */
export interface InjecteEtape {
  /** Renomme le spécimen (étape « nom rempli »). */
  nom?: string
  mesures?: true | Mesures
  answers?: Answers
  identification?: EssenceId
  resultatsTests?: Partial<Record<TestId, string>>
  defi?: {
    essenceId: EssenceId
    cites: ProprieteId[]
    /** Sous-étape du défi à afficher : 1 besoin · 2 choix · 3 justifier · 4 verdict. */
    etape?: 1 | 2 | 3 | 4
  }
}

/** Définition d'une étape démo. */
export interface EtapeDemo {
  id: string
  route: string
  texte: string
  injecte?: InjecteEtape
}

/** Spécimen démo à créer au démarrage. */
export interface SpecimenDemo {
  id: string
  nom: string
  mesures?: Mesures
}

// Parcours de soutenance « cliquer sur Suivant » : un seul spécimen physique (la
// section de frêne). Chaque étape ne change qu'UN état visible — on sépare
// « modale ouverte vide » et « modale remplie » pour montrer le raisonnement pas
// à pas. Le spécimen est créé SANS mesures ni réponses : la démo les injecte.
// Section de frêne : 12 × 12 × 5,1 cm = 734 cm³ ; 510 g → densité 0,69 (lourd).
export const SPECIMENS_DEMO: SpecimenDemo[] = [
  { id: 'demo-frene', nom: 'Spécimen sans nom' },
]

const MESURES_FRENE: Mesures = { longueur: 12, largeur: 12, epaisseur: 5.1, masse: 510 }

export const ETAPES_DEMO: EtapeDemo[] = [
  // 1 — Accueil.
  {
    id: 'accueil',
    route: '/',
    texte: 'Comprendre avant de faire. Le numérique avant et après la sortie, jamais à sa place.',
  },
  // 2 — Écran d'observation, par défaut.
  {
    id: 'observer-defaut',
    route: '/observer/demo-frene',
    texte: "Une section posée sur la table — on ne sait pas encore ce que c'est. On part de zéro.",
  },
  // 3 — Le spécimen prend un nom.
  {
    id: 'observer-nom',
    route: '/observer/demo-frene',
    texte: "On lui donne un nom pour s'y retrouver : « Tronc n°1 ».",
    injecte: { nom: 'Tronc n°1' },
  },
  // 4 — Modale « Soupeser et mesurer », vide.
  {
    id: 'densite-vide',
    route: '/observer/demo-frene?test=soupeser',
    texte: 'Premier test : soupeser et mesurer. La fiche explique le geste, rien n’est encore saisi.',
  },
  // 5 — Mesures remplies → densité.
  {
    id: 'densite-remplie',
    route: '/observer/demo-frene?test=soupeser',
    texte: 'On saisit les quatre mesures : densité 0,69. Un bois lourd.',
    injecte: { mesures: MESURES_FRENE, answers: { masse: 'lourd' } },
  },
  // 6 — Modale « Sentir et toucher », vide.
  {
    id: 'sentir-vide',
    route: '/observer/demo-frene?test=odeur',
    texte: 'Deuxième test : sentir et toucher une surface fraîchement coupée.',
  },
  // 7 — Résine : non.
  {
    id: 'sentir-remplie',
    route: '/observer/demo-frene?test=odeur',
    texte: "Aucune odeur de résine : ce n'est pas un résineux.",
    injecte: { answers: { resine: 'non' } },
  },
  // 8 — Modale « Lire la coupe », vide.
  {
    id: 'coupe-vide',
    route: '/observer/demo-frene?test=coupe',
    texte: 'Troisième test : lire la coupe à la loupe.',
  },
  // 9 — Coupe : anneau de gros pores.
  {
    id: 'coupe-remplie',
    route: '/observer/demo-frene?test=coupe',
    texte: 'Un anneau de gros pores au début de chaque cerne : un bois à zone poreuse.',
    injecte: { answers: { coupe: 'pores-zone' } },
  },
  // 10 — Identification : encore trop de candidats.
  {
    id: 'identifier-trop',
    route: '/identifier/demo-frene',
    texte: "Plusieurs bois correspondent encore. L'app ne tranche pas : elle propose le test qui départage le mieux.",
  },
  // 11 — Modale « Écorce et rameau », vide.
  {
    id: 'ecorce-vide',
    route: '/observer/demo-frene?test=ecorce-rameau',
    texte: 'On fait le test suggéré : écorce et rameau.',
  },
  // 12 — Écorce + rameau remplis.
  {
    id: 'ecorce-remplie',
    route: '/observer/demo-frene?test=ecorce-rameau',
    texte: 'Écorce grise en losanges, bourgeons noirs opposés : la signature du frêne.',
    injecte: { answers: { ecorce: 'grise-losanges', rameau: 'bourgeons-noirs-opposes', moelle: 'fine' } },
  },
  // 13 — Identification terminée.
  {
    id: 'identifier-fini',
    route: '/identifier/demo-frene',
    texte: 'Proposition confirmée : frêne commun. Le jeune a déduit, pas deviné.',
    injecte: { identification: 'frene' },
  },
  // 14 — Le carnet.
  {
    id: 'carnet',
    route: '/carnet',
    texte: 'Le spécimen est consigné dans le carnet : observé, mesuré, identifié.',
  },
  // 15 — Fiche atlas du frêne.
  {
    id: 'fiche-frene',
    route: '/atlas/frene',
    texte: "Pourquoi le frêne est tenace : la coupe l'explique. Les usages, eux, restent cachés.",
  },
  // 16 — La liste des défis.
  {
    id: 'defis',
    route: '/defis',
    texte: 'Comprendre les propriétés, c’est pouvoir en déduire des usages. Place aux défis.',
  },
  // 17 — Défi « Un bol pour manger » : le besoin.
  {
    id: 'defi-besoin',
    route: '/defis/bol?specimen=demo-frene',
    texte: 'Le défi : un bol pour manger. D’abord le besoin, sans nommer les propriétés.',
    injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'durete', 'travail'], etape: 1 } },
  },
  // 18 — Choix du bois.
  {
    id: 'defi-choix',
    route: '/defis/bol?specimen=demo-frene',
    texte: 'Le jeune choisit un bois : son frêne, qu’il vient d’identifier.',
    injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'durete', 'travail'], etape: 2 } },
  },
  // 19 — Justification par propriétés.
  {
    id: 'defi-justif',
    route: '/defis/bol?specimen=demo-frene',
    texte: 'Il justifie son choix par les propriétés qu’il a déduites.',
    injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'durete', 'travail'], etape: 3 } },
  },
  // 20 — Le verdict et la révélation.
  {
    id: 'defi-verdict',
    route: '/defis/bol?specimen=demo-frene',
    texte: "L'app confronte le choix aux exigences, puis révèle les usages traditionnels.",
    injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'durete', 'travail'], etape: 4 } },
  },
  // 21 — Clôture.
  {
    id: 'cloture',
    route: '/?demo=cloture',
    texte: 'Ce qui se rattrape se déduit. Ce qui ne se rattrape pas s’apprend. — Fin de la démo.',
  },
]

export const useDemoStore = defineStore('demo', () => {
  const actif = ref(false)
  const etapeIndex = ref(0)

  const etapeCourante = computed<EtapeDemo | null>(() =>
    actif.value ? (ETAPES_DEMO[etapeIndex.value] ?? null) : null,
  )

  const total = computed(() => ETAPES_DEMO.length)

  const peutReculer = computed(() => etapeIndex.value > 0)
  const peutAvancer = computed(() => etapeIndex.value < ETAPES_DEMO.length - 1)

  /** Démarre le mode démo : réinitialise l'état démo et crée les spécimens. */
  async function demarrer(router?: { push: (route: string) => void }): Promise<void> {
    const carnet = useCarnetStore()

    // Supprimer les spécimens démo existants
    await carnet.effacerDemo()

    // Créer les spécimens démo
    for (const spec of SPECIMENS_DEMO) {
      await carnet.creerAvecId(spec.id, spec.nom)
      if (spec.mesures) {
        await carnet.mettreAJourMesures(spec.id, spec.mesures)
      }
    }

    etapeIndex.value = 0
    actif.value = true

    if (router) {
      router.push(ETAPES_DEMO[0].route)
    }
  }

  /** Navigue vers l'étape suivante en appliquant l'injection. */
  async function suivant(router?: { push: (route: string) => void }): Promise<void> {
    if (!peutAvancer.value) return
    etapeIndex.value++
    await appliquerEtape(etapeIndex.value, router)
  }

  /** Navigue vers l'étape précédente. */
  async function precedent(router?: { push: (route: string) => void }): Promise<void> {
    if (!peutReculer.value) return
    etapeIndex.value--
    await appliquerEtape(etapeIndex.value, router)
  }

  /** Applique l'injection d'une étape donnée (index). */
  async function appliquerEtape(
    index: number,
    router?: { push: (route: string) => void },
  ): Promise<void> {
    const etape = ETAPES_DEMO[index]
    if (!etape) return

    const carnet = useCarnetStore()

    if (etape.injecte) {
      const inj = etape.injecte

      // Déterminer le specimenId depuis la route (ex. /observer/demo-frene)
      const match = etape.route.match(/\/(observer|identifier)\/([^?]+)/)
      const specimenId = match ? match[2] : null

      if (specimenId) {
        if (inj.nom) {
          await carnet.mettreAJour(specimenId, { nom: inj.nom })
        }
        if (inj.mesures && typeof inj.mesures === 'object') {
          await carnet.mettreAJourMesures(specimenId, inj.mesures as Mesures)
        }
        if (inj.answers) {
          await carnet.mettreAJourAnswers(specimenId, inj.answers)
        }
        if (inj.identification) {
          await carnet.mettreAJourIdentification(specimenId, inj.identification)
        }
        if (inj.resultatsTests) {
          for (const [testId, resultat] of Object.entries(inj.resultatsTests)) {
            await carnet.mettreAJourResultatTest(
              specimenId,
              testId as TestId,
              resultat,
            )
          }
        }
      }
    }

    if (router) {
      router.push(etape.route)
    }
  }

  /** Réinitialise complètement le mode démo sans le redémarrer. */
  async function reinitialiser(): Promise<void> {
    const carnet = useCarnetStore()
    await carnet.effacerDemo()
    etapeIndex.value = 0
    actif.value = false
  }

  /** Quitte le mode démo (ne supprime pas les spécimens démo). */
  function quitter(): void {
    actif.value = false
  }

  /** Numéro d'étape affiché (1-based) pour la barre présentateur (section 8.9). */
  const numeroEtape = computed(() => etapeIndex.value + 1)

  /** Texte de l'étape courante pour la barre présentateur. */
  const texteEtape = computed<string | null>(() =>
    etapeCourante.value?.texte ?? null,
  )

  return {
    actif,
    etapeIndex,
    etapeCourante,
    total,
    peutReculer,
    peutAvancer,
    numeroEtape,
    texteEtape,
    demarrer,
    suivant,
    precedent,
    appliquerEtape,
    reinitialiser,
    quitter,
  }
})
