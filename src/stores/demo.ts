import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Answers, EssenceId, Mesures, ProprieteId, TestId } from '@/types/content'
import { useCarnetStore } from '@/stores/carnet'

/** Données injectées à une étape de démonstration. */
export interface InjecteEtape {
  mesures?: true | Mesures
  answers?: Answers
  identification?: EssenceId
  resultatsTests?: Partial<Record<TestId, string>>
  defi?: {
    essenceId: EssenceId
    cites: ProprieteId[]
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

// Données de scénario (section 7.7) — parcours de soutenance : un seul spécimen
// physique, la section de frêne (510 g). Les contrastes pin / forsythia (qui
// exigeaient d'autres morceaux de bois en main) sont retirés ; l'arc pédagogique
// tient en 7 étapes.
// Section ronde de frêne : Ø 12 cm (longueur = largeur) × 5,1 cm = 734 cm³ ;
// 510 g → densité 0,69 (lourd). Boîte englobante : l'app calcule la densité sur L×l×e.
export const SPECIMENS_DEMO: SpecimenDemo[] = [
  {
    id: 'demo-frene',
    nom: 'Section n°1',
    mesures: { longueur: 12, largeur: 12, epaisseur: 5.1, masse: 510 },
  },
]

export const ETAPES_DEMO: EtapeDemo[] = [
  {
    id: 'principe',
    route: '/',
    texte: 'Comprendre avant de faire. Le numérique avant et après la sortie, jamais à sa place.',
  },
  {
    id: 'densite',
    route: '/observer/demo-frene?test=soupeser',
    texte: "Une section posée sur la table — on ne sait pas encore ce que c'est. On la soupèse, on mesure : densité 0,69. Lourd.",
    injecte: {
      mesures: { longueur: 12, largeur: 12, epaisseur: 5.1, masse: 510 },
      answers: { masse: 'lourd' },
    },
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
    texte: "Il reste deux candidats. L'app ne tranche pas : elle propose le test qui les départage — la moelle.",
    injecte: {},
  },
  {
    id: 'moelle',
    route: '/identifier/demo-frene',
    texte: "Moelle fine : proposition, frêne. On confirme par l'écorce.",
    injecte: {
      answers: { moelle: 'fine', ecorce: 'grise-losanges' },
      identification: 'frene',
    },
  },
  {
    id: 'fiche',
    route: '/atlas/frene',
    texte: "Pourquoi le frêne est tenace : la coupe l'explique. Les usages restent cachés.",
  },
  {
    id: 'defi-bol',
    route: '/defis/bol?specimen=demo-frene',
    texte: "Le défi : un bol pour manger. Le jeune choisit, justifie, puis l'app révèle.",
    injecte: { defi: { essenceId: 'frene', cites: ['tenacite', 'durete'] } },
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
