# Maquette hybride — typo Studio Ouam × interface Adveris

Maquette de travail en faux texte. Question posée : « avec les typos de Ouam et
l'UI d'Adveris, ça donnerait quoi ? ». Règle : **aucun orange**.

## Voir la maquette

Servir le dossier `site/maquette/` (la maquette utilise `../vendor/`), puis
ouvrir `/hybride/`. Par exemple, depuis `site/maquette/` : `npx serve .`

## Ce qui vient d'où

| De Studio Ouam (typo) | D'Adveris (interface) |
|---|---|
| 3 voix mêlées dans la même ligne, en capitales : fine, serif d'affichage droit, grotesque très large | Fond crème, **un seul accent**, texte presque noir |
| Mots qui montent avec une légère rotation | Accroche en deux tons : 1re ligne grise, mot de couleur qui tourne (≈ 1,2 s de glissement, ≈ 3,6 s d'affichage) |
| Menu mobile plein écran en grotesque énorme | Bobine vidéo qui s'élargit jusqu'aux bords de l'écran au défilement, avec une pastille-curseur |
| Autocollants intégrés aux titres | En-tête sur deux étages, caché en descendant, méga-menu au clic |
| | Projets en grille 3 × 2, images 3:2 révélées de bas en haut (1 s, *in-out*, décalage 0,12 s) |
| | Services sur fond sombre en 3 pôles avec pastilles, bandeau défilant (20 s), chiffres géants, mur de clients, 3 cartes décalées avec parallaxe |

## Polices (doublures gratuites)

Les polices de Ouam sont payantes. On les double avec Fontshare (licence gratuite) :

| Ouam | Ici |
|---|---|
| Moderat Thin / Regular | **Switzer** 100–500 |
| Saol Display | **Zodiak** 400 |
| Sharp Grotesk Bold 25 | **Panchang** 800 |

## Couleur

Accent **bleu outremer `#2b3cd0`** (et `#dfe3ff` pâle), un seul dans tout le
site. C'est une proposition : elle se change en une ligne (`--accent` dans
`styles.css`). On n'a volontairement pas repris le vert d'Adveris.

## Écarts assumés par rapport à Adveris

- Pas d'effet de verre dépoli sur la pastille de la bobine (interdit par
  `kohbolt-design`) : aplat crème.
- Défilement fluide Lenis (règle `kohbolt-design`), alors qu'Adveris garde le
  défilement natif.
- Petits survols ajoutés là où Adveris n'en a pas (cartes projets : léger zoom ;
  logos clients : passage au noir).
