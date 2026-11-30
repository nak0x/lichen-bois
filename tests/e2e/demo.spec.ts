import { test, expect } from '@playwright/test'

// Parcours des 7 étapes du mode démo (soutenance, frêne seul) et vérification des textes clés.
test('le mode démo enchaîne les 7 étapes avec l\'état injecté', async ({ page }) => {
  await page.goto('/demo', { waitUntil: 'networkidle' })

  // La barre présentateur apparaît : 1 / 7.
  const compteur = page.locator('.demo-presenter__compteur')
  await expect(compteur).toContainText('1 / 7')

  const avancer = async (n: number) => {
    for (let i = 0; i < n; i++) {
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(150)
    }
  }

  // Étape 5 (index 4) : moelle fine → proposition frêne.
  await avancer(4)
  await expect(compteur).toContainText('5 / 7')
  await expect(page.getByText('Proposition : Frêne commun')).toBeVisible()

  // Étape 7 (index 6) : défi du bol avec le frêne → le choix tient (dernière étape).
  await avancer(2)
  await expect(compteur).toContainText('7 / 7')
  await expect(page.getByText('Ton choix tient', { exact: false })).toBeVisible()
})
