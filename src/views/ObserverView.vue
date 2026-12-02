<template>
  <GridPaper class="observer">
    <Crosshairs :cells="croix" />

    <header class="observer__tete">
      <span class="observer__coord t-label">Spécimen</span>
      <input
        v-if="specimen"
        class="observer__nom"
        :value="specimen.nom"
        aria-label="Nom du spécimen"
        @change="onRenommer"
      />
    </header>

    <!-- État vide : aucun spécimen (lien profond, refresh…). On ne laisse pas
         de tuiles inertes ; une seule issue claire : en créer un. -->
    <section v-if="!specimen && carnet.charge" class="observer__vide">
      <p class="observer__vide-texte t-mono">
        Aucun spécimen ici. Crée-en un pour commencer à observer un bois.
      </p>
      <CellButton
        class="observer__vide-cta"
        coord="A1"
        title="Nouveau spécimen"
        subtitle="Observer un bois"
        :cols="2"
        @click="creerEtObserver"
      />
    </section>

    <!-- Observation : chaque test s'ouvre dans une modale plein écran. -->
    <template v-else-if="specimen">
      <section v-for="g in groupes" :key="g.titre" class="observer__groupe">
        <h2 class="observer__groupe-titre">{{ g.titre }}</h2>
        <div class="observer__tuiles">
          <CellButton
            v-for="t in g.tests"
            :key="t.id"
            :title="t.titre"
            :subtitle="etatTest(t)"
            :active="estFait(t)"
            :aria-haspopup="'dialog'"
            @click="basculerFiche(t.id)"
          />
        </div>
      </section>

      <!-- Vers l'identification. -->
      <CellButton
        class="observer__suite"
        title="Identifier ce spécimen →"
        :cols="2"
        :to="`/identifier/${specimen.id}`"
      />
    </template>

    <!-- Fiche de test : modale plein écran, 2 rem de marge tout autour. -->
    <div
      v-if="testActif"
      ref="modalEl"
      class="observer__modal"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      :aria-label="`Test : ${testActif.titre}`"
      @keydown.esc="fermerFiche"
    >
      <div class="observer__scrim" @click="fermerFiche" />
      <div class="observer__modal-panel">
        <TestFiche :test="testActif" @fermer="fermerFiche">
          <template #observer>
            <SoupeserFiche
              v-if="testActif.id === 'soupeser'"
              :mesures="specimen?.mesures"
              @mesures="onMesures"
              @categorie="onCategorieMasse"
            />
            <template v-else>
              <div
                v-for="critere in criteresDuTest"
                :key="critere.id"
                class="observer__critere"
              >
                <p class="observer__question t-mono">{{ critere.question }}</p>
                <ChoiceCells
                  :options="critere.options"
                  :label="critere.question"
                  :model-value="specimen?.answers[critere.id]"
                  @update:model-value="(v) => onReponseCritere(critere.id, v)"
                />
              </div>
              <div
                v-if="testActif.type === 'propriete' && testActif.options"
                class="observer__critere"
              >
                <p class="observer__question t-mono">{{ testActif.observer }}</p>
                <ChoiceCells
                  :options="testActif.options"
                  :label="testActif.observer"
                  :allow-unknown="false"
                  :model-value="specimen?.resultatsTests[testActif.id]"
                  @update:model-value="(v) => onResultatPropriete(v)"
                />
              </div>
            </template>
          </template>
        </TestFiche>
      </div>
    </div>
  </GridPaper>
</template>

<script setup lang="ts">
/**
 * Observer (§8.2) — papier. Deux groupes de tuiles (pour identifier / pour
 * comprendre). La fiche de test s'ouvre dans une **modale plein écran**
 * (2 rem de marge tout autour), avec fermeture au scrim ou à Échap.
 * Un lien profond `?test=<id>` (depuis Identifier) ouvre le test correspondant.
 */
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import GridPaper from '@/components/ui/GridPaper.vue'
import Crosshairs from '@/components/ui/Crosshairs.vue'
import CellButton from '@/components/ui/CellButton.vue'
import ChoiceCells from '@/components/ui/ChoiceCells.vue'
import TestFiche from '@/components/screens/observer/TestFiche.vue'
import SoupeserFiche from '@/components/screens/observer/SoupeserFiche.vue'
import { tests, criteres } from '@/data'
import type { CritereId, Mesures, Test, TestId } from '@/types/content'
import { useCarnetStore } from '@/stores/carnet'
import type { Cell } from '@/components/ui/grid'

const props = defineProps<{ specimenId?: string }>()
const route = useRoute()
const router = useRouter()
const carnet = useCarnetStore()

onMounted(() => {
  void carnet.initialiser()
})

const croix: Cell[] = [
  [1, 1], [2, 1],
  [1, 2], [2, 2],
]

const specimen = computed(() =>
  props.specimenId ? carnet.trouver(props.specimenId) : undefined,
)

// Répartition des tests en deux groupes (section 8.2).
const ID_IDENTIFIER: TestId[] = ['soupeser', 'odeur', 'coupe', 'ongle', 'ecorce-rameau']
const ID_COMPRENDRE: TestId[] = ['flexion', 'fendage', 'allumage']

const testsIdentifier = computed(() =>
  ID_IDENTIFIER.map((id) => tests.find((t) => t.id === id)).filter((t): t is Test => !!t),
)
const testsComprendre = computed(() =>
  ID_COMPRENDRE.map((id) => tests.find((t) => t.id === id)).filter((t): t is Test => !!t),
)
const groupes = computed(() => [
  { titre: 'Pour identifier', tests: testsIdentifier.value },
  { titre: 'Pour comprendre', tests: testsComprendre.value },
])

// Test déplié inline (null = aucun).
const ouvertId = ref<TestId | null>(null)
const testActif = computed<Test | null>(() =>
  ouvertId.value ? tests.find((t) => t.id === ouvertId.value) ?? null : null,
)

// Critères alimentés par le test actif (pour les tests de type critère).
const criteresDuTest = computed(() => {
  const t = testActif.value
  if (!t?.alimenteCriteres) return []
  return t.alimenteCriteres
    .map((cid) => criteres.find((c) => c.id === cid))
    .filter((c): c is NonNullable<typeof c> => !!c)
})

const modalEl = ref<HTMLElement | null>(null)

// La modale suit le paramètre `?test=<id>` : ouverture directe depuis Identifier
// (« Faire ce test »), et pilotage pas-à-pas en mode démo (ouvrir / changer /
// fermer la modale au fil des étapes). Un clic sur une tuile reste géré en local.
watch(
  () => route.query.test,
  (q) => {
    ouvertId.value = typeof q === 'string' && tests.some((t) => t.id === q) ? (q as TestId) : null
  },
  { immediate: true },
)

function basculerFiche(id: TestId): void {
  ouvertId.value = id
}

function fermerFiche(): void {
  ouvertId.value = null
}

// À l'ouverture, on déplace le focus dans la modale (fermeture à Échap possible).
watch(ouvertId, async (v) => {
  if (!v) return
  await nextTick()
  modalEl.value?.focus()
})

async function creerEtObserver(): Promise<void> {
  const id = await carnet.creer('Spécimen sans nom')
  router.push(`/observer/${id}`)
}

/** Libellé d'état d'une tuile : « à faire » ou le résultat retenu. */
function etatTest(t: Test): string {
  const spec = specimen.value
  if (!spec) return 'à faire'
  if (t.type === 'propriete') {
    const r = spec.resultatsTests[t.id]
    const opt = t.options?.find((o) => o.id === r)
    return opt ? opt.label : 'à faire'
  }
  // Test de critère ou de mesure : premier critère alimenté répondu.
  const cids = t.alimenteCriteres ?? []
  for (const cid of cids) {
    const rep = spec.answers[cid]
    if (rep && rep !== 'je-ne-sais-pas') {
      const crit = criteres.find((c) => c.id === cid)
      const opt = crit?.options.find((o) => o.id === rep)
      if (opt) return opt.label
      return rep
    }
  }
  return 'à faire'
}

function estFait(t: Test): boolean {
  return etatTest(t) !== 'à faire'
}

async function onReponseCritere(critere: CritereId, valeur: string | undefined): Promise<void> {
  if (!specimen.value) return
  await carnet.mettreAJourAnswers(specimen.value.id, { [critere]: valeur } as Record<CritereId, string>)
}

async function onResultatPropriete(valeur: string | undefined): Promise<void> {
  const t = testActif.value
  if (!specimen.value || !t || !valeur) return
  await carnet.mettreAJourResultatTest(specimen.value.id, t.id, valeur)
}

async function onMesures(mesures: Mesures): Promise<void> {
  if (!specimen.value) return
  await carnet.mettreAJourMesures(specimen.value.id, mesures)
}

async function onCategorieMasse(categorie: string): Promise<void> {
  if (!specimen.value) return
  await carnet.mettreAJourAnswers(specimen.value.id, { masse: categorie })
}

async function onRenommer(e: Event): Promise<void> {
  if (!specimen.value) return
  const nom = (e.target as HTMLInputElement).value.trim()
  if (nom) await carnet.mettreAJour(specimen.value.id, { nom })
}
</script>

<style scoped>
.observer {
  position: relative;
  min-height: 100%;
  padding-top: var(--cell);
  padding-bottom: var(--cell);
}

.observer__tete {
  display: flex;
  flex-direction: column;
  gap: calc(var(--minor) / 2);
  margin-bottom: var(--cell);
}

.observer__coord {
  color: var(--ink-2);
}

.observer__nom {
  width: 100%;
  min-height: 44px;
  padding: 0 var(--minor);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--fs-h1);
  letter-spacing: -0.03em;
  line-height: 0.92;
  text-transform: uppercase;
  color: var(--ink);
  background: transparent;
  border: var(--line) solid var(--ink);
}

/* État vide : bloc de récupération, pas de vermillon (réservé registre/destructif). */
.observer__vide {
  display: flex;
  flex-direction: column;
  gap: var(--minor);
  padding: var(--cell);
  border: var(--line) dashed var(--ink-3);
}

.observer__vide-texte {
  margin: 0;
  color: var(--ink-2);
  max-width: 34ch;
}

.observer__vide-cta {
  align-self: flex-start;
}

.observer__groupe {
  margin-bottom: var(--cell);
}

.observer__groupe-titre {
  margin-bottom: var(--minor);
  font-weight: 700;
  font-size: var(--fs-h2);
}

.observer__tuiles {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--minor);
}

.observer__suite {
  margin-top: var(--minor);
}

.observer__critere {
  display: flex;
  flex-direction: column;
  gap: var(--minor);
}

.observer__question {
  margin: 0;
  color: var(--ink);
}

/* Modale plein écran : 2 rem de marge tout autour de l'écran. */
.observer__modal {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  padding: 2rem;
  padding-top: calc(2rem + var(--safe-top));
  padding-bottom: calc(2rem + var(--safe-bottom));
}

.observer__modal:focus {
  outline: none;
}

.observer__scrim {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--ink) 55%, transparent);
}

.observer__modal-panel {
  position: relative;
  z-index: 1;
  width: 100%;
  max-height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: var(--minor);
  background: var(--paper-raised);
  border: var(--line) solid var(--ink);
}

@media (min-width: 900px) {
  .observer__tuiles {
    grid-template-columns: repeat(3, 1fr);
  }

  .observer__modal-panel {
    max-width: calc(8 * var(--cell));
    margin: 0 auto;
  }
}
</style>
