# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

<!-- PWA statique installable sur iPhone (Safari → écran d'accueil), plein écran standalone.
Stack web (Vue 3 + Vite + TS) : le wrapper d'installation ne rend pas le langage de design natif. -->

## Users

Utilisateur unique : un **jeune curieux**, du collège au jeune adulte, déjà à l'aise en
forêt et maîtrisant les outils de base (couteau, hache, scie, corde, limes, gouges). Il
raisonne par lui-même ; l'app ne lui donne pas de recettes.

Pas de second rôle d'usage à préserver : pas d'interface ni de parcours animateur, éducateur
ou parent distincts. L'app sert directement le jeune, en autonomie.

## Product Purpose

**Lichen** est un dispositif d'apprentissage par déduction. Il n'enseigne pas des recettes :
le jeune **déduit** ses techniques à partir de la compréhension des propriétés de ce qui
l'entoure.

Le **module Bois** est la première brique : **identifier un bois et comprendre ses
propriétés, pour en déduire ses usages**. Il structure toute l'app par une chaîne
pédagogique : **Observer → Identifier → Comprendre → Déduire**.

Réussite : le jeune arrive à relier la structure d'un bois (porosité, résine, moelle,
densité…) à ses propriétés (ténacité, élasticité, fendabilité, allumage…) puis à un usage,
sans que l'app ait donné la réponse à l'avance.

## Positioning

Mécanisme propre, qu'un produit voisin ne pourrait pas copier honnêtement : **l'app ne donne
jamais la réponse avant que le jeune ait raisonné.** Les usages traditionnels ne sont révélés
qu'**après** un défi ; les candidats d'identification sont des « propositions », jamais des
certitudes. Le mot « certain » est banni de l'interface.

**Aucune reconnaissance d'image, aucune IA** : c'est le jeune qui observe, pas la machine.
Cela distingue Lichen de toute app d'identification automatique (type reconnaissance de
photo). L'outil **prépare et prolonge** l'expérience directe sans la remplacer.

Garde-fou explicite, visible dans l'interface : **« Ce qui se rattrape se déduit. Ce qui ne
se rattrape pas s'apprend. »** Ce qui ne se déduit pas (toxicité, bois traités) est transmis
directement, dans un registre visuellement distinct.

Le code est piloté par les données : d'autres modules Lichen (plantes, orientation…)
réutiliseront le même socle.

## Operating Context

- **Jamais en forêt.** Usage **en amont ou en aval d'une sortie**, et pendant les **temps de
  bricolage à la maison**.
- **Hors ligne obligatoire** dès la première visite terminée ; aucun réseau à l'exécution.
- **Contexte de démonstration (jury) :** présentation devant un jury avec de vrais morceaux
  de bois — un tronc de **frêne de 24 cm de diamètre**, du **pin**, du **forsythia**. L'app
  est utilisée **en direct** pendant que les tests sont faits sur les vrais bois. Un **parcours
  démo** dédié existe pour cette présentation.
- Gestes de test réels manipulés en parallèle : soupeser, odeur, coupe, ongle, écorce/rameau,
  flexion, fendage, allumage.

## Capabilities and Constraints

Écrans / capacités confirmés (routes existantes) : Accueil, **Observer**, **Identifier**,
**Atlas** + fiche **Essence**, **Défis** + **Défi**, **Registre**, **Carnet** + **Spécimen**,
parcours **Démo**, et un Styleguide (dev seulement).

Essences du modèle de données socle : frêne, pin sylvestre, noisetier, forsythia, if
(extensible ; d'autres essences d'Annecy ont été ajoutées côté contenu).

Contraintes non négociables :

1. **100 % statique, aucune API, aucun appel réseau à l'exécution** : pas de CDN, polices
   auto-hébergées, pas d'analytics, pas de télémétrie.
2. **Fonctionne hors ligne** (precache complet de tous les assets).
3. **Installable sur iPhone**, plein écran `standalone`, safe areas respectées.
4. **Déployable sur Coolify** via Dockerfile (build Node → nginx).
5. **Aucune reconnaissance d'image, aucune IA.**
6. **L'app ne révèle jamais la réponse avant le raisonnement.**
7. **Interface en français**, tutoiement, phrases courtes.
8. **Le parcours de démo complet fonctionne sans aucune photo** : les visuels principaux sont
   des illustrations SVG procédurales ; les photos réelles s'ajoutent ensuite sans changer le
   code.
9. **Ne reproduire aucun texte, nom, logo ou image des références visuelles** : on n'en reprend
   que le langage graphique.

Terminologie : « propositions » (jamais « certitudes »), « déduire » vs « apprendre »,
« essence », « critère », « propriété », « test », « défi », « registre », « spécimen »,
« coordonnée » (position d'une essence sur la planche Atlas, ex. `B2`).

## Brand Commitments

- **Nom : Lichen** ; ce livrable est le **module Bois**.
- **Voix :** français, **tutoiement**, phrases courtes, pédagogique, jamais surplombant.
- **Mot interdit : « certain »** (et toute formulation de certitude sur l'identification).
- **Références visuelles** (`docs/references/ref-a-papier.jpg`, `ref-b-coordonnees.jpg`) :
  binding comme **langage graphique uniquement** — leur contenu (texte, noms, logos, images)
  ne doit jamais être reproduit.
- Vermillon `--signal` **réservé** au registre « ce qui ne se déduit pas » et aux actions
  destructrices.

## Evidence on Hand

- **SPEC.md** (racine, ~1157 lignes) : source de vérité produit et visuelle.
- **Deux images de référence** du langage graphique dans `docs/references/`.
- **Vrais bois pour la démo jury** : frêne 24 cm, pin, forsythia (matériel physique, pas dans
  le dépôt).
- **Photos des essences : absentes par défaut.** Le code repli sur des illustrations SVG
  procédurales ; les photos sont optionnelles (`assets-src/` → `pnpm images` → `public/img/`).
  Ne pas fabriquer de photos ni de données d'essence non confirmées.
- Pas de testimonial, client, benchmark, prix ni licence : ne rien inventer.

## Product Principles

1. **Déduire avant d'apprendre.** La réponse se mérite ; l'app ne la livre qu'après le
   raisonnement. Ce qui ne se déduit pas (danger) se transmet dans un registre distinct.
2. **Le jeune observe, pas la machine.** Aucune IA, aucune reconnaissance d'image — l'outil
   structure l'observation, il ne la remplace pas.
3. **Prolonger l'expérience directe, pas la remplacer.** Avant/après la sortie et au bricolage,
   jamais sur le terrain.
4. **Piloté par les données.** Un socle réutilisable pour les futurs modules Lichen.
5. **Hors ligne, autonome, sobre.** Aucune dépendance réseau à l'exécution ; rien ne fuit.

## Accessibility & Inclusion

**Cible formelle visée : RGAA / WCAG AA** (contexte scolaire / jeune public), à documenter
comme contrainte durable des évolutions.

Contraintes déjà actées : cibles tactiles ≥ 44 px, champs de saisie ≥ 16 px (évite le zoom
iOS au focus), respect de `prefers-reduced-motion` (aucune animation), focus visible
(filet `--moss-ink` 2 px), interface en français.

## Project Context

Livrable de **mémoire / diplôme** présenté devant un **jury** (soutenance datée — date à
confirmer dans le dépôt). La **démo P0** (parcours complet : Observer / Identifier / Fiche /
Défis / Registre, design system fidèle aux références, PWA hors ligne installable, Dockerfile
Coolify) **prime sur tout le reste**. P1 (Carnet complet, suggestion du meilleur test suivant,
styleguide, e2e) puis P2 (simulation de flexion, écrans de démarrage iOS) ne passent qu'après.
