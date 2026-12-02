import { test, expect } from '@playwright/test'

// Parcours « cliquer sur Suivant » du mode démo (soutenance, frêne seul) : 21 étapes
// qui déroulent observation → identification → défi, un état visible par étape.
test('le mode démo déroule le scénario pas à pas', async ({ page }) => {
  await page.goto('/demo', { waitUntil: 'networkidle' })

  const compteur = page.locator('.demo-presenter__compteur')
  await expect(compteur).toContainText('1 / 21')

  const avancer = async (n: number) => {
    for (let i = 0; i < n; i++) {
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(120)
    }
  }

  // Étape 3 : le spécimen est nommé « Tronc n°1 ».
  await avancer(2)
  await expect(compteur).toContainText('3 / 21')
  await expect(page.locator('.observer__nom')).toHaveValue('Tronc n°1')

  // Étape 4 : la fiche de test s'ouvre dans une modale plein écran.
  await avancer(1)
  await expect(compteur).toContainText('4 / 21')
  await expect(page.locator('.observer__modal')).toBeVisible()

  // Étape 10 : identification encore ouverte (plusieurs candidats).
  await avancer(6)
  await expect(compteur).toContainText('10 / 21')
  await expect(page.locator('.identifier__compte')).toContainText('possible')

  // Étape 13 : proposition confirmée, frêne.
  await avancer(3)
  await expect(compteur).toContainText('13 / 21')
  await expect(page.getByText('Identifié comme Frêne commun', { exact: false })).toBeVisible()

  // Étape 20 : le défi du bol, le choix tient.
  await avancer(7)
  await expect(compteur).toContainText('20 / 21')
  await expect(page.getByText('Ton choix tient', { exact: false })).toBeVisible()

  // Étape 21 : clôture.
  await avancer(1)
  await expect(compteur).toContainText('21 / 21')
})
