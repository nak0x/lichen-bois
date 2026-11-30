<template>
  <GridPaper class="carnet">
    <Crosshairs :cells="[[1, 1], [2, 1], [1, 2]]" />
    <div class="carnet__corps">
      <div class="carnet__content">
        <header class="carnet__entete">
          <h1 class="carnet__titre">Carnet</h1>
          <p class="carnet__sous t-mono">
            Tes spécimens : ce que tu as observé, mesuré, identifié et déduit.
          </p>
        </header>

        <p v-if="messageImport" class="carnet__flash t-mono">{{ messageImport }}</p>

        <section v-if="vide" class="carnet__vide">
          <p class="t-mono">
            Ton carnet est vide. Crée ton premier spécimen avec le bouton
            « Nouveau spécimen » en bas.
          </p>
        </section>

        <ul v-else class="carnet__liste">
          <li v-for="s in specimensVisibles" :key="s.id">
            <SpecimenCarte :specimen="s" />
          </li>
        </ul>

        <!-- Outils secondaires : sauvegarde / restauration / purge.
             Destructif « Tout effacer » écarté à droite pour éviter le mis-tap. -->
        <section class="carnet__outils" aria-label="Gérer le carnet">
          <button
            type="button"
            class="carnet__outil t-label"
            :disabled="vide"
            @click="exporter"
          >
            Exporter
          </button>
          <button type="button" class="carnet__outil t-label" @click="declencherImport">
            Importer
          </button>
          <button
            type="button"
            class="carnet__outil carnet__outil--effacer t-label"
            :disabled="vide"
            @click="demandeEffacer = true"
          >
            Tout effacer
          </button>
          <input
            ref="champImport"
            class="visually-hidden"
            type="file"
            accept="application/json,.json"
            @change="onImport"
          />
        </section>
      </div>

      <VerticalLabel class="carnet__vlabel" title="CARNET" subtitle="spécimens" />
    </div>

    <!-- Action primaire dans la zone du pouce : toujours à portée, quel que soit
         le défilement de la liste. -->
    <div class="carnet__cta">
      <CellButton
        title="Nouveau spécimen"
        subtitle="Observer un bois"
        coord="A1"
        :cols="2"
        @click="nouveau"
      />
    </div>

    <ConfirmationSignal
      v-if="demandeEffacer"
      titre="Tout effacer"
      message="Cette action supprime définitivement tous tes spécimens et leurs photos. Elle est irréversible."
      libelleConfirmer="Tout effacer"
      @annuler="demandeEffacer = false"
      @confirmer="confirmerEffacer"
    />
  </GridPaper>
</template>

<script setup lang="ts">
/**
 * CarnetView — liste des spécimens du carnet (§8.8).
 * Illustration/photo + nom + identification + date + nb défis. Action primaire
 * « Nouveau spécimen » collée en bas (zone du pouce). Outils secondaires :
 * Exporter (JSON), Importer, Tout effacer (vermillon, confirmation, écarté).
 * Appelle initialiser() au montage.
 */
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import GridPaper from '@/components/ui/GridPaper.vue'
import Crosshairs from '@/components/ui/Crosshairs.vue'
import VerticalLabel from '@/components/ui/VerticalLabel.vue'
import CellButton from '@/components/ui/CellButton.vue'
import SpecimenCarte from '@/components/screens/carnet/SpecimenCarte.vue'
import ConfirmationSignal from '@/components/screens/carnet/ConfirmationSignal.vue'
import { useCarnetStore } from '@/stores/carnet'

const carnet = useCarnetStore()
const router = useRouter()

const champImport = ref<HTMLInputElement | null>(null)
const demandeEffacer = ref(false)
const messageImport = ref('')

onMounted(() => {
  void carnet.initialiser()
})

// Masque les spécimens « Atlas » implicites, qui ne sont pas de vrais spécimens.
const specimensVisibles = computed(() =>
  carnet.specimens.filter((s) => !s.id.startsWith('atlas-')),
)
const vide = computed(() => specimensVisibles.value.length === 0)

async function nouveau() {
  const id = await carnet.creer('Nouveau spécimen')
  router.push(`/observer/${id}`)
}

function exporter() {
  const json = carnet.exporterJSON()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `carnet-lichen-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function declencherImport() {
  champImport.value?.click()
}

async function onImport(e: Event) {
  const input = e.target as HTMLInputElement
  const fichier = input.files?.[0]
  if (!fichier) return
  try {
    const texte = await fichier.text()
    await carnet.importerJSON(texte)
    messageImport.value = 'Import réussi.'
  } catch {
    messageImport.value = "Fichier illisible : l'import a échoué."
  } finally {
    input.value = ''
  }
}

async function confirmerEffacer() {
  await carnet.toutEffacer()
  demandeEffacer.value = false
}
</script>

<style scoped>
.carnet {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.carnet__corps {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  flex: 0 0 auto;
}

/* Colonne principale : tous les blocs empilés verticalement. */
.carnet__content {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.carnet__vlabel {
  flex: 0 0 auto;
  margin-left: var(--minor);
  padding-top: var(--cell);
}

.carnet__entete {
  padding-top: var(--cell);
  margin-bottom: var(--cell);
}

.carnet__titre {
  margin-bottom: var(--minor);
}

.carnet__sous {
  max-width: 40ch;
  color: var(--ink-2);
}

.carnet__flash {
  margin-bottom: var(--minor);
  color: var(--moss-ink);
}

.carnet__vide {
  border: var(--line) dashed var(--ink-3);
  padding: var(--cell);
  color: var(--ink-2);
}

.carnet__liste {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--minor);
}

/* Outils secondaires. */
.carnet__outils {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--minor);
  margin-top: var(--cell);
  padding-top: var(--minor);
  border-top: var(--line) solid var(--grid-major);
}

.carnet__outil {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--minor);
  color: var(--ink);
  background: transparent;
  border: var(--line) solid var(--ink);
  cursor: pointer;
}

.carnet__outil:disabled {
  color: var(--ink-3);
  border-color: var(--ink-3);
  cursor: not-allowed;
}

/* Destructif : vermillon réservé, et écarté des deux autres. */
.carnet__outil--effacer {
  margin-left: auto;
  color: var(--signal);
  border-color: var(--signal);
}

.carnet__outil--effacer:disabled {
  color: var(--ink-3);
  border-color: var(--ink-3);
}

/* Action primaire collée en bas, au-dessus de la navigation (zone du pouce). */
.carnet__cta {
  position: sticky;
  bottom: calc(72px + var(--safe-bottom));
  z-index: 5;
  /* Pousse le CTA en bas quand le contenu est court (pas de chevauchement),
     reste collé au-dessus de la nav quand la liste défile. */
  margin-top: auto;
  padding-top: var(--minor);
  /* background: var(--paper); */
	display: flex;
	justify-content: flex-end;
}

.carnet__cta :deep(.cell-btn) {
  background: var(--paper-raised);
}
</style>
