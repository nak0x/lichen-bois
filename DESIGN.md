---
name: Lichen — Module Bois
description: Deux surfaces imprimées calées sur grille — papier d'action, planche de savoir — en aplat d'encre, sans ombre ni arrondi.
colors:
  paper: "#EBE5DF"
  paper-raised: "#F4F0EB"
  plate: "#FFFFFF"
  ink: "#1B1A17"
  ink-2: "#5E554D"
  ink-3: "#6B635A"
  grid-minor: "#D8CEC5"
  grid-major: "#A9978A"
  plate-grid: "#DCDCD8"
  cross: "#4E4037"
  moss: "#8A9A3B"
  moss-soft: "#DCE2BE"
  moss-ink: "#262E0E"
  signal: "#C0432A"
  signal-soft: "#F3D9D2"
typography:
  display:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(44px, 13vw, 104px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(32px, 9vw, 56px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 300
    lineHeight: 1.55
    letterSpacing: "0.03em"
  label:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.08em"
  vertical:
    fontFamily: "Major Mono Display, JetBrains Mono, monospace"
    fontSize: "clamp(28px, 8vw, 44px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.2em"
rounded:
  none: "0"
spacing:
  line: "1px"
  margin-mobile: "20px"
  margin-desktop: "32px"
  cell: "calc((100vw - 2 * var(--margin)) / var(--cols))"
  minor: "calc(var(--cell) / 4)"
components:
  cell-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "var(--minor)"
  cell-button-active:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.moss-ink}"
  cell-button-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  cell-button-signal:
    backgroundColor: "transparent"
    textColor: "{colors.signal}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  chip-selected:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.moss-ink}"
  choice:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "var(--minor)"
  choice-selected:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.moss-ink}"
  panel:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "var(--minor)"
  panel-safety:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  panel-signal:
    backgroundColor: "{colors.signal-soft}"
    textColor: "{colors.ink}"
  bottom-nav-item:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
  bottom-nav-item-active:
    backgroundColor: "{colors.moss-soft}"
    textColor: "{colors.ink}"
  header-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 12px"
---

# Design System: Lichen — Module Bois

## Overview

**Creative North Star: "La planche naturaliste"**

Lichen vit entre deux objets imprimés que tout naturaliste connaît : le **carnet de terrain**
en papier millimétré chaud, où l'on note et déduit à la main, et la **planche d'atlas à
coordonnées**, où le savoir est classé, repéré, définitif. Le système n'imite pas un écran ; il
imite une **impression sur papier**. Rien ne brille, rien ne flotte : l'encre est posée en
aplat sur la fibre, les filets font 1 px, et chaque bloc occupe un nombre entier de cellules
d'une grille visible. La rigueur d'un atlas scientifique, la chaleur d'un cahier de notes.

Deux surfaces portent cette dualité et ne se mélangent jamais. Le **papier** (beige rosé
millimétré) est la surface de l'**action** : Accueil, Observer, Identifier, Carnet — là où le
jeune manipule, observe, saisit. La **planche** (panneau blanc à règles de coordonnées) est la
surface du **savoir** : Atlas, Fiche essence, Défis, Registre — là où l'app transmet et classe.
Le passage de l'une à l'autre est un passage de l'enquête au référentiel.

L'autorité du système tient à sa **retenue absolue** : aucune ombre, aucun dégradé, aucun coin
arrondi, aucun effet. La personnalité n'est pas décorative, elle est **structurelle** — elle
naît de la grille, des coordonnées de repérage, des croix d'arpenteur et des titres posés à la
verticale dans la marge. Deux couleurs seulement colorent cet univers d'encre : le **vert de
mousse** pour ce qui est observé et validé, le **vermillon d'alerte** pour ce qui ne se déduit
pas. Anti-références : le skeuomorphisme (ombres de papier, cornes pliées, textures photo de
cahier), le material design flottant, tout halo ou lueur.

**Key Characteristics:**
- Deux surfaces imprimées exclusives : papier d'action (beige), planche de savoir (blanche).
- Tout s'aligne sur une grille visible ; les blocs occupent des cellules entières.
- Aplat d'encre : zéro ombre, zéro arrondi, zéro dégradé, filets de 1 px.
- Système de coordonnées comme identité (A2, B4…), croix de repérage, règles en marge.
- Deux accents seulement : vert de mousse (validé), vermillon (ce qui ne se déduit pas).
- Trois polices à rôles stricts : grotesque serré, mono, display vertical.

## Colors

Un univers monochrome d'encre sur papier chaud, troué par deux accents à sémantique stricte.
La couleur n'est jamais décorative : elle **nomme un état** ou **nomme un danger**.

### Primary
- **Encre** (`#1B1A17`) : le quasi-noir de tout le texte, des filets, des bordures de
  composants et des règles de grille. C'est la couleur qui écrit et qui trace.
- **Vert de mousse** (`#8A9A3B`) : l'aplat de l'état « observé / validé / sélectionné » —
  fond des tuiles actives, des chips et des choix cochés. La couleur du vivant et de la bonne
  déduction.
- **Mousse foncée** (`#262E0E`) : le texte et les filets posés sur un aplat de mousse, et la
  couleur du focus visible (filet 2 px). Assez sombre pour tenir le ratio AA (≥ 4.5:1) même
  pour le petit texte posé sur l'aplat de mousse.
- **Mousse claire** (`#DCE2BE`) : fond très doux de l'onglet de navigation actif.

### Secondary
- **Vermillon d'alerte** (`#C0432A`) : la seule couleur chaude vive. Strictement réservée au
  registre « ce qui ne se déduit pas » (toxicité, bois traités) et aux actions destructrices.
- **Vermillon doux** (`#F3D9D2`) : fond des panneaux `signal` (encadrés de registre).

### Neutral
- **Papier chaud** (`#EBE5DF`) : le fond beige rosé de toute la surface d'action.
- **Papier relevé** (`#F4F0EB`) : surface légèrement plus claire — barre de navigation,
  surfaces surélevées.
- **Planche** (`#FFFFFF`) : le blanc des surfaces de savoir (Atlas, Fiche, Registre).
- **Encre 2 / Encre 3** (`#5E554D` / `#6B635A`) : textes secondaires et tertiaires, sous-titres,
  états désactivés. Les deux tiennent le ratio AA (≥ 4.5:1) sur le papier comme texte courant.
- **Taupe de grille mineure / majeure** (`#D8CEC5` / `#A9978A`) : lignes du papier millimétré,
  posées en alpha réduit (~0,4) pour rester discrètes.
- **Gris de planche** (`#DCDCD8`) : grille interne et règles de coordonnées de la planche.
- **Brun de croix** (`#4E4037`) : les petites croix « + » d'arpenteur sur les intersections
  majeures.

### Named Rules
**La règle des deux accents.** En dehors de l'encre et des neutres, un écran ne porte que deux
couleurs possibles : le vert de mousse (validé) et le vermillon (indéductible). Jamais une
troisième.

**La règle « le vermillon ne se déduit pas ».** Le vermillon n'est jamais décoratif, jamais un
accent de marque, jamais un survol. Il n'apparaît que sur le registre « ce qui ne se déduit
pas » et sur les actions destructrices. Partout ailleurs, son absence est le message.

## Typography

**Display Font:** Inter Tight (avec `system-ui, sans-serif`)
**Body Font:** JetBrains Mono (avec `ui-monospace, monospace`)
**Vertical/Display Font:** Major Mono Display (avec `JetBrains Mono, monospace`)

**Character:** un grotesque géométrique serré, poussé en capitales à interlignage très court,
tient tous les titres comme sur une planche d'atlas ; le texte courant passe en **monospace
léger et espacé**, posé directement sur le papier comme une note de terrain tapée. Un troisième
caractère, display monospace, ne sert qu'aux **titres verticaux** dans la marge. Trois polices,
trois rôles, aucun chevauchement.

### Hierarchy
- **Display** (Inter Tight 800, `clamp(44px, 13vw, 104px)`, lh 0.92, `-0.03em`, capitales) :
  grands titres d'accueil et d'écran, mot-symbole.
- **Headline** (Inter Tight 800, `clamp(32px, 9vw, 56px)`, lh 0.92, `-0.03em`, capitales) : h1,
  titres d'écran et noms d'essence ; se coupe proprement (`hyphens`) plutôt que de déborder.
- **Title** (Inter Tight 700, `22px`, lh 1, `-0.01em`, capitales) : h2, titres de tuiles et de
  panneaux.
- **Body** (JetBrains Mono 300, `15px`, lh 1.55, `0.03em`) : tout le texte courant, posé sur le
  papier. Le registre « note tapée » du système.
- **Label** (Inter Tight 500, `11px`, `0.08em`, capitales) : coordonnées, étiquettes, chips,
  clés de navigation.
- **Vertical** (Major Mono Display 400, `clamp(28px, 8vw, 44px)`, `0.2em`, `writing-mode:
  vertical-rl`) : titre d'écran ou d'essence posé dans la marge droite.

### Named Rules
**La règle des trois rôles.** Inter Tight ne fait que les titres et étiquettes ; JetBrains Mono
ne fait que le texte courant et les champs ; Major Mono Display ne fait que la verticale. Une
police ne quitte jamais son rôle.

**La règle des 16 px.** Tout champ de saisie fait au moins 16 px (`--fs-input`), sinon iOS
zoome au focus. Non négociable sur cette PWA mobile.

## Layout

Le système est **entièrement piloté par une grille** matérialisée à l'écran. La page se divise
en `--cols` colonnes (**6 sur mobile, 12 à partir de 900 px**), avec une marge de `--margin`
(**20 px mobile, 32 px desktop**, largeur plafonnée à 1280 px). La cellule `--cell` est fluide
— `(100vw − 2·marge) / colonnes` — et la sous-unité `--minor` vaut un quart de cellule ; c'est
l'unité de respiration de tous les espacements internes (`padding: var(--minor)`).

**Tout occupe un nombre entier de cellules.** Tuiles, images, panneaux et blocs de texte sont
dimensionnés en cellules, pas en pixels arbitraires. La grille du **papier** est un
`background-image` de lignes majeures (par cellule) et mineures (par quart), en taupe à alpha
réduit, qui **défile avec le contenu**. La **planche** affiche sa propre grille blanche encadrée
de **règles de coordonnées** (chiffres 1…N en haut/bas, lettres A… à gauche/droite).

Hauteur de gabarit : `100dvh`, avec respect des **safe areas iOS** (`env(safe-area-inset-*)`)
en haut, bas, gauche et droite. La navigation basse réserve `--safe-bottom`.

### Named Rules
**La règle du zéro scroll horizontal.** Une page ne défile **jamais** horizontalement (hors
conteneur à défilement latéral explicite et borné, comme la grille Atlas en `overflow-x: auto`).
Un débordement de la largeur du viewport casse l'usage à une main et est traité comme un bug
bloquant. Test concret : `document.documentElement.scrollWidth` ≤ `clientWidth` sur chaque route,
à 320 px comme à 390 px.

**La règle de la planche contenue.** Toute surface qui pose une `Plate` (réf. B) **recalcule un
`--cell` local** pour que la planche entière — grille *et* règles de coordonnées — tienne dans
la largeur, sinon les `N` graduations à `--cell` chacune débordent. La formule est
`--cell: calc((min(100vw, 1280px) − 2·var(--margin)) / (cols + 1))` : le `+1` réserve la place
des règles (`ruler-pad = --cell/2` de chaque côté). Atlas (`cols 6` → `/7`), Registre et les
fiches Essence/Défi (`cols 12` → `/13`) suivent cette règle. Le filet qui déborde se corrige **à
la source** (recalcul du `--cell` ou réduction des colonnes), jamais avec un `overflow-x: hidden`
global qui masquerait le défaut et casserait les éléments `position: sticky`.

## Elevation & Depth

**Aucune ombre. Aucune élévation.** Le système est strictement plat — c'est une impression, pas
une interface matérielle. `box-shadow: none` et `border-radius: 0` sont posés globalement sur
`*, *::before, *::after`. La profondeur, quand elle existe, est **tonale et graphique**, jamais
lumineuse :

- la hiérarchie des surfaces se lit par la **teinte du fond** (papier `#EBE5DF` → papier relevé
  `#F4F0EB` → planche blanche), pas par une ombre portée ;
- la seule « profondeur » animée est la **révélation en escalier** (`GridReveal`) : des cellules
  couleur-fond se retirent une à une pour dévoiler une illustration, cellule par cellule.

### Named Rules
**La règle de l'aplat imprimé.** Aucune ombre, aucun dégradé, aucune lueur, aucun flou (hors le
`blur(1px)` fonctionnel du contenu verrouillé). Si un élément doit se détacher, il le fait par un
**filet de 1 px** ou par un **changement d'aplat**, jamais par une ombre.

## Shapes

**Angle vif, partout.** Le rayon est `0` sur chaque élément sans exception — tuiles, champs,
chips, panneaux, cases à cocher, boutons. La forme-signature du système est le **filet de 1 px**
(`--line`) en encre : il dessine les bordures de tous les composants, les cellules de la grille,
les règles de coordonnées. Les éléments de notation sont des **carrés** stricts (case de choix
16 px, carrés 1–5 de l'échelle de propriété, pixels du mot-symbole). Les seules courbes tolérées
du système sont les **croix « + »** d'arpenteur et les glyphes des polices. Rien n'est jamais
adouci.

## Components

Caractère commun : **filet imprimé, franc.** Chaque composant est un aplat bordé d'un filet
d'encre de 1 px ; la sélection bascule en aplat de mousse, la pression inverse encre/papier. Net,
tactile, sans transition molle (bascule 120 ms linéaire, aucun rebond).

### Buttons
Deux familles : la **tuile** (`CellButton`, navigation/action) et le **bouton d'en-tête**
(`AppHeader`).
- **Shape:** angle vif (rayon 0), filet encre 1 px.
- **Tuile — défaut :** fond transparent, texte encre, filet encre, `padding: var(--minor)` ;
  coordonnée en haut à gauche (opacité 0,75), titre Inter Tight 700 capitales, sous-titre mono.
  Occupe N × M cellules ; hauteur mini `max(44px, span·cell)`.
- **Tuile — active :** aplat **vert de mousse** `#8A9A3B`, texte mousse foncée `#3E4A1E`, filet
  mousse foncée.
- **Tuile — pressée :** inversion **encre/papier** (fond encre, texte papier).
- **Tuile — signal :** texte et filet **vermillon** ; pressée, aplat vermillon / texte papier.
  Réservée aux actions destructrices.
- **Tuile — désactivée :** encre 3 `#8C8178`, filet encre 3, `pointer-events: none`.
- **Bouton d'en-tête :** filet encre, label 11 px capitales, hauteur 44 px ; pressé = inversion
  encre/papier.

### Chips
- **Style:** rectangle à angle vif, filet encre 1 px, label 11 px capitales `0.08em`, hauteur
  mini 32 px, `padding: 6px 10px`.
- **State:** sélectionné = aplat vert de mousse + texte mousse foncée. Variante signal = filet
  et texte vermillon ; sélectionné-signal = aplat vermillon + texte papier.

### Choice cells (`ChoiceCells`)
Liste de choix exclusifs, avec une option « Je ne sais pas » toujours présente.
- **Style:** rangée filet encre, `padding: var(--minor)`, hauteur mini 44 px ; **case carrée de
  16 px** à filet 1 px en tête de ligne ; label en mono 15 px, aide en mono 11 px (encre 2).
- **Selected:** aplat vert de mousse, texte mousse foncée, **case pleine** mousse foncée.

### Panels (`Panel`) — composant de signature
Encadré à quatre variantes qui porte la sémantique du système :
- **default :** filet encre 1 px, fond transparent, titre 22 px capitales.
- **safety :** aplat **encre pleine**, texte papier — l'encadré « SÉCURITÉ ».
- **signal :** fond **vermillon doux** `#F3D9D2`, filet et titre **vermillon** — l'encadré du
  registre « ce qui ne se déduit pas ».
- **locked :** contenu voilé (`blur(1px)`) sous un message centré, tant que le raisonnement n'a
  pas eu lieu. Matérialise la règle « l'app ne donne pas la réponse avant la déduction ».

### Inputs / Fields
- **Style:** héritent du filet encre et de l'angle vif ; **taille de police ≥ 16 px** imposée
  (`--fs-input`) pour empêcher le zoom iOS.
- **Focus:** filet **mousse foncée 2 px** (`:focus-visible`, `outline-offset: 1px`) — jamais de
  halo.

### Navigation (`BottomNav`)
- **Style:** barre fixe en bas, 5 cellules égales séparées par un filet taupe, fond papier
  relevé `#F4F0EB`, filet encre en haut, `padding-bottom: var(--safe-bottom)`.
- **Item:** clé + label 11 px capitales, texte encre 2 au repos ; hauteur mini 56 px.
- **Active:** fond **mousse claire** `#DCE2BE`, texte encre, clé en mousse foncée.
- **Mobile/démo:** masquée en mode démo plein écran.

### Signature marks
- **PixelWordmark** : « LICHEN » dessiné en `<rect>` SVG de 3 × 5 pixels sur la grille mineure,
  révélable pixel par pixel. Jamais une police pixel externe.
- **Crosshairs** : croix « + » de 12 px, trait 1,5 px en brun de croix `#4E4037`, posées sur des
  intersections majeures choisies, en grappe — jamais partout.
- **VerticalLabel** : titre d'écran en Major Mono Display vertical dans la marge droite.
- **GridReveal** : révélation en escalier déterministe (`stairMask(cols, rows, seed)`) par
  essence ; en `prefers-reduced-motion`, tout est révélé instantanément.

## Do's and Don'ts

### Do:
- **Do** garder les deux surfaces séparées : **papier beige** pour l'action, **planche blanche
  à coordonnées** pour le savoir. Ne jamais les mélanger sur un même écran.
- **Do** aligner chaque bloc sur un **nombre entier de cellules** et espacer en `var(--minor)`.
- **Do** border chaque composant d'un **filet d'encre de 1 px** et garder l'angle vif (rayon 0).
- **Do** réserver le **vert de mousse** à « observé / validé / sélectionné » et le focus à un
  **filet mousse foncée de 2 px**.
- **Do** donner à chaque essence sa **coordonnée** (ex. `B2`) et l'afficher en petit en haut à
  gauche de sa tuile.
- **Do** tenir les trois polices dans leurs rôles et les champs à **≥ 16 px**.
- **Do** recalculer un **`--cell` local** sur toute surface qui pose une `Plate` (règle de la
  planche contenue) : `/(cols + 1)`, pour que règles comprises la planche tienne dans la largeur.
- **Do** vérifier à chaque écran qu'**aucune page ne défile horizontalement** (`scrollWidth` ≤
  `clientWidth`) à 320 px comme à 390 px.

### Don't:
- **Don't** ajouter une **ombre, un dégradé, un arrondi, une lueur ou un flou** décoratif —
  l'aplat imprimé est la règle.
- **Don't** utiliser le **vermillon** ailleurs que sur le registre « ce qui ne se déduit pas »
  et les actions destructrices.
- **Don't** introduire une **troisième couleur d'accent** : seuls mousse et vermillon colorent
  l'encre.
- **Don't** laisser une tuile, une image ou un panneau tomber **entre deux cellules** de la
  grille.
- **Don't** révéler un usage ou une réponse **avant la déduction** : garder le contenu en
  `Panel locked` tant que le raisonnement n'a pas eu lieu.
- **Don't** reproduire le **texte, les noms, les logos ou les images** des références visuelles —
  on n'en reprend que le langage graphique.
- **Don't** poser une `Plate` avec le `cols` par défaut (12) **sans recalculer `--cell`** : les
  règles de coordonnées déborderaient et créeraient un **scroll horizontal** sur mobile.
- **Don't** régler un débordement horizontal avec un **`overflow-x: hidden` global** : corriger
  la cause (recalcul `--cell` ou colonnes), sinon on masque le bug et on casse le `sticky`.
