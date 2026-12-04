---
name: kohbolt-design
description: Direction visuelle et règles de code front-end de studio.kohbolt. À utiliser avant de concevoir, coder ou réviser toute interface de studio.kohbolt — maquettes, pages du site kohbolt.com, composants, animations — et pour vérifier qu'un rendu n'a pas l'air « gabarit généré par IA ».
---

# Direction visuelle studio.kohbolt

> Version v0. Les choix marqués [À TRANCHER] attendent le designer. Tant qu'ils ne
> sont pas tranchés, proposer deux directions contrastées plutôt qu'une moyenne.
> Références : page Notion « Brief design du site studio.kohbolt — ce qu'on aime ».

## L'intention

Un studio d'artisans avec du caractère : typographie expressive (esprit Studio
Ouam), mouvement maîtrisé au défilement (esprit Adveris), rigueur de grille et
preuves chiffrées (esprit Digidop). On s'inspire, on ne copie jamais un écran.

## Typographie

- 2 familles, 3 au maximum : une grotesque très grasse ou large pour l'impact, un
  serif d'affichage (souvent en italique) pour le contraste. Les mélanger dans la
  même ligne de titre est notre signature.
- Titres d'accroche énormes : `clamp()` jusqu'à 15–20 vw, interlignage 0,9–1,
  approche serrée (`letter-spacing` négatif).
- Corps de texte sobre, 16–18 px, 60–75 caractères par ligne.
- Polices de maquette (licence gratuite) : Fontshare — Clash Display, Cabinet
  Grotesk, Satoshi, Zodiak. Polices finales : [À TRANCHER].

## Couleur et grille

- Palette réduite : un fond (noir profond ou crème), un texte, une couleur
  d'accent vive utilisée avec parcimonie. [À TRANCHER]
- Grille à 12 colonnes, marges généreuses, beaucoup de vide. Asymétrie assumée.
- Coins carrés ou presque ; les formes rondes sont réservées aux pastilles et
  au sélecteur de langue.

## Mouvement

- Outils : GSAP (ScrollTrigger, SplitText) et Lenis pour le défilement fluide.
- Titres qui apparaissent ligne par ligne ou mot par mot ; sections qui se
  superposent ; image de projet qui suit la souris au survol ; curseur
  personnalisé sur les zones interactives.
- Courbes d'animation douces (`expo.out`, `power3.out`), durées de 0,6 à 1,2 s.
- Toujours respecter `prefers-reduced-motion` : contenu visible et statique.
- Les animations se chargent après le contenu. Jamais d'écran d'entrée.

## Mascotte et autocollants

- Le kobold en autocollants (états, émotions, outils), à la manière des
  stickers de Ouam : images légères (AVIF ou WebP) ou animations Rive.

## Interdits (réflexes de gabarit à éviter)

- Les polices Inter, Roboto, Arial, Poppins ou la police système par défaut.
- Les dégradés violet-bleu, les effets de verre dépoli, les halos lumineux.
- Les cartes arrondies avec ombre portée alignées en rangées de trois.
- Les icônes génériques en trait, les émojis comme icônes.
- Une suite de sections centrées identiques : alterner les compositions.
- Les boutons en pilule avec dégradé ; les badges « Nouveau ».
- Le faux texte « Lorem ipsum » est permis dans les maquettes seulement.

## Garde-fous

- Vitesse : LCP mobile sous 2,5 s. Pas de bibliothèque 3D lourde sur l'accueil.
- Accessibilité : contrastes AA, navigation au clavier, textes alternatifs.
- Polices : vérifier la licence commerciale avant la mise en ligne.

## Comment appliquer

1. Relire l'intention et les interdits avant d'écrire du code.
2. Après chaque version : capture d'écran (bureau et mobile), comparaison avec
   les interdits, mesure de la vitesse.
3. En révision : lister les écarts, puis corriger.
