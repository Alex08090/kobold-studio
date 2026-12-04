# Relevé des références — maquette v2 de l'accueil

> Relevé du 4 décembre 2026, fait dans un Chromium sans interface (Playwright),
> fenêtre 1440 × 900 et iPhone 13 (390 × 844). Les valeurs viennent des styles
> calculés par le navigateur (`getComputedStyle`) et des feuilles de style des
> sites, sauf mention « estimé (capture) ».
>
> On s'inspire, on ne copie pas : ce document sert à comprendre **pourquoi** ces
> pages fonctionnent, pas à reproduire leurs écrans.

## Limites du relevé (à lire d'abord)

| Site | Accès | Conséquence |
|---|---|---|
| **studioouam.com** | Complet | Mesures fiables. |
| **digidop.com** | Complet | Mesures fiables. Menu déroulant non ouvert au survol (s'ouvre au clic). |
| **adveris.fr** | **Bloqué** : page de contrôle Cloudflare « Just a moment… » (HTTP 403) | **Aucune mesure.** On ne contourne pas une protection anti-robot. Il faut la regarder dans un vrai navigateur (voir « Pour Adveris » en bas). |

L'extension Claude in Chrome n'était pas disponible : la session tourne dans le
nuage, sans ordinateur relié. D'où le Chromium du conteneur.

---

## Studio Ouam — studioouam.com

Site Nuxt (Vue), défilement fluide **Lenis** (`html.lenis`), pas de GSAP. Scène
**WebGL (three.js)** pour le carrousel de projets et le rideau de transition.

### Jetons globaux

| Élément | Valeur |
|---|---|
| Polices | **Moderat Thin** (titres légers, menu, petits textes), **Moderat Regular** (corps), **Saol Display Semibold** (serif d'affichage), **Sharp Grotesk Bold 25** (grotesque très large et grasse) |
| Couleurs | `#000` (fond principal), `#fff`, `#141414` (`--c-dark`, pied de page), `#232323` (`--c-grey`, section autocollants). **Aucune couleur d'accent** : toute la couleur vient des projets et des autocollants. |
| Grille | Bloc de contenu de **1071 px** centré à 1440 (marges de **184 px ≈ 12,8 vw**), grille de **6 colonnes**, gouttière **24 px**. Logo et menu, eux, débordent dans la marge (20 px du bord). |
| Mobile | Marge de **24 px**. |
| Espacement vertical | Sections : **186 px** haut et bas (intro), 187 / 259 (autocollants), 120 / 120 (pied de page). |
| Corps | Moderat Regular **19 px / 30,27 px** (interligne 1,59), colonne de **524 px** (≈ 60 caractères). |

### Courbes et durées (feuilles de style)

| Courbe | Usage | Fréquence |
|---|---|---|
| `cubic-bezier(0.19, 1, 0.22, 1)` (≈ *expo.out*) | Presque tout : soulignés, menu, couleurs | 17 règles |
| `cubic-bezier(0.34, 1.56, 0.64, 1)` (rebond léger) | Autocollants, pastilles | 9 |
| `cubic-bezier(0.68, -0.55, 0.265, 1.55)` (*back in-out*) | Logo-œil du menu | 3 |

Durées : **0,6 s** (9 règles), **0,4 s** (7), 0,25 s, 1 s.

### Section par section

| # | Section | Mise en page | Typo mesurée | Mouvement / interaction |
|---|---|---|---|---|
| 0 | **Accroche** (100 vh, fond noir) | Titre centré sur 4 lignes, ~1070 px de large. Trait vertical de 1 px en bas (invitation à défiler). | 4 styles **dans la même ligne** : Moderat Thin capitales, Saol Display capitales, Sharp Grotesk capitales, + logo et pictogramme œil intégrés à la ligne. Corps estimé **≈ 88 px (≈ 6,1 vw)**, pas de ligne **93 px** (interligne ≈ 1,05). | **Entrée mot par mot** (capturée image par image) : chaque mot monte avec une légère rotation/déformation, décalage d'environ 0,1 s ; titre complet vers **1,6 s**, menu et logo apparaissent à **2,2–3 s**, trait vertical en dernier. |
| 1 | **Intro « Bienvenue chez ouam »** (fond blanc) | Deux lignes géantes qui **débordent l'écran**, puis paragraphe de 4 lignes à la colonne 1, lien en Sharp Grotesk souligné. | « BIENVENUE CHEZ » Moderat Thin **90 px / 81 px** (interligne 0,9), « ouam » en Sharp Grotesk. Lien **30 px / 41 px**. | **Bandeau lié au défilement** : les deux lignes glissent en sens opposés, **450 px horizontaux pour 300 px défilés** (ratio 1,5). Pas de défilement automatique. |
| 2 | **Travaux « That's our work. »** (noir) | Titre en 2 lignes collé au coin haut-gauche du carrousel (le mot « WORK. » chevauche la 1re image). Carrousel plein écran d'images **720 × 440** environ, espacées de **24 px**, qui débordent à gauche et à droite. Lien « SEE MORE ⟶ » centré. | « THAT'S OUR » Saol Display **75 px / 75 px** ; « WORK. » Sharp Grotesk **73 px**. | Carrousel en **WebGL** (déformation des images au glissement). Au survol d'une carte : image **scale(1.1)**. |
| 3 | **Autocollants** (fond `#232323`) | Amas d'autocollants qui se chevauchent au centre, phrase en capitales derrière. | Moderat Regular **62 px / 64 px**, capitales, centré. | Chaque autocollant a un **recto et un verso** (`e-sticker__front / __back`) : effet de **décollement** au survol/défilement, courbe à rebond. Images PNG. |
| 4 | **Bloc « This is ouam ? »** puis **pied de page** | Titre 2 lignes (Saol + Sharp) à gauche, bouton-lien à droite. Pied : autocollants empilés à gauche, crédits au centre, courriel géant à droite. | Pied : Moderat Thin **16 / 26 px** ; courriel Sharp Grotesk **23 px**. | Soulignés qui se dessinent de gauche à droite (`scaleX`, origine gauche). Icônes sociales rondes. |

### Menu et survols

- En-tête **fixe, transparent**, 88 px. Logo à gauche ; à droite WORK / STUDIO / CONTACT en **Moderat Thin 16 px, capitales, soulignés**, très espacés ; sélecteur FR (cercle) / EN.
- **Survol d'un lien du menu** : le lien **pivote de −5°**, le souligné disparaît et une **ellipse dessinée à la main** se trace autour (`stroke-dashoffset`, 0,6 s, *expo.out*).
- Survol du logo : l'œil **cligne** (animation 0,2 s).
- **Mobile** : logo réduit à l'œil + menu hamburger ; menu plein écran avec les 3 entrées en **Sharp Grotesk énorme**, séparées par des filets, réseaux sociaux en bas. L'accroche passe à 7 lignes, un mot fort par ligne.

---

## Digidop — digidop.com

Site Webflow, **GSAP 3.15** + ScrollTrigger + SplitText, Swiper, hls.js (vidéos).

### Jetons globaux

| Élément | Valeur |
|---|---|
| Police | **Aeonik** seule (400, 500, 700). |
| Couleurs | `#101010` (fond sombre), `#f8f8f8` (fond clair et texte sur sombre), `#c5c5c5` (texte secondaire sur sombre), `#4c4b49` (texte secondaire sur clair), `#959494` (**2e ligne des titres**). Jaune de marque uniquement dans le logo et les visuels. |
| Grille | Marge globale **40 px** + conteneur **1280 px max** → texte à **80 px** du bord à 1440. Mobile : **20 px**. |
| Espacement vertical | `padding-section-large` = **96 px** haut et bas, partout. |
| Rayons | 0, 4 (boutons), 6, 8, 14 px (cartes). |
| Bouton principal | Fond clair, texte `#101010`, **rayon 4 px**, `10px 20px`, 16 px / 500. |

### Échelle typographique (Aeonik)

| Rôle | Taille / interligne | Graisse | Approche |
|---|---|---|---|
| H1 accroche | **80 / 72 px** (0,9) — mobile 48 / 43 | 500 | **−2,4 px (−0,03 em)** |
| H2 section | **48 / 48 px** (1,0) | 500 | −0,96 px (−0,02 em) |
| H3 carte | 32 / 35 px ; 21 / 21 px | 500 | −0,64 px ; −0,1 px |
| Chiffre-preuve | **70–80 px** | 400–500 | −2,4 px |
| Corps | 16 / 21,6 px ; 18 / 24,3 px | 400 | −0,16 px |

**Signature** : chaque titre est en **deux tons** — 1re moitié en blanc/noir, 2e moitié en gris `#959494` (« Trusted by +180 / *ambitious brands* »).

### Courbes et durées

| Courbe | Usage |
|---|---|
| `ease` 0,3 s | 49 règles : couleurs, opacité, bordures au survol (sobre) |
| `cubic-bezier(0.62, 0.05, 0.01, 0.99)` 600 ms | Déplacements (menus, panneaux) — accélération forte, arrivée très douce |
| `cubic-bezier(0.65, 0.05, 0, 1)` | Variante de la précédente |
| `cubic-bezier(0.22, 1, 0.36, 1)` | Entrées (≈ *quint.out*) |

### Section par section

| # | Section | Mise en page | Chiffres / typo | Mouvement / interaction |
|---|---|---|---|---|
| 0 | **Accroche** (sombre, 100 vh) | Titre en bas à gauche (colonnes 1–7), 2 pastilles de crédibilité au-dessus, carte « Projet récent » en bas à droite, filet puis phrase d'appui + flèche ↓. Vidéo de faisceaux dorés en fond. | H1 80 px, dernière partie en gris. | Titre **affiché sans animation** (visible dès 0,6 s). La vidéo de fond s'allume vers 1 s, la carte projet glisse en place vers 1 s. |
| 1 | **Vidéo vitrine** | Grande vidéo pleine largeur dans un cadre à coins arrondis. | — | Lecture automatique. |
| 2 | **Clients « Trusted by +180 »** (clair `#f8f8f8`) | Titre à gauche + lien. Dessous : **grille de 8 logos (4 × 2)** en cases carrées + **grande carte client** à droite (vidéo-témoignage + chiffre **+43 %**). | Chiffre 70 px. | **Survol d'un logo** : il passe du **gris à sa couleur**, sa pastille-flèche devient noire ; la carte de droite affiche le cas de ce client. |
| 3 | **Services « deux offres claires »** | Titre centré (2 tons), sous-titre, **2 cartes égales** avec grand visuel, titre 21 px, texte, lien « Explorer l'offre → ». | — | Survol : bordure et fond légèrement changés (0,3 s). |
| 4 | **Études de cas** | Titre gauche + lien droite. Grande carte photo (logo client en surimpression, vignettes) + carte texte avec **gros chiffre « 8 »** et légende. | — | Défilement de cas. |
| 5 | **Témoignages chiffrés** (blanc) | 5/5 étoiles, titre 2 tons, **rangée de cartes** : photo avec **gros chiffre** en surimpression (25+, 3+, 12, +43 %) + citation + nom/poste + logo. Barre de progression du carrousel en bas. | Chiffres **80 px / 500 / −2,4 px**. Libellés 14 px `#dcdcdc`. | Carrousel Swiper (glisser). |
| 6 | **Prix** | Titre 2 tons à gauche, rangée de 6 tuiles prix (photo ou aplat). | — | — |
| 7 | **Appel à l'action intercalé** (carte sombre) | Carte pleine largeur à rayon 14 px, titre 42 px 2 tons + 2 boutons. | — | — |
| 8 | **Industries** | Titre centré. Liste verticale (onglets) à gauche, photo avec chiffre « 70+ », texte et logos à droite. | Onglet actif noir, inactifs gris. | Onglets cliquables. |
| 9–11 | Portée mondiale, événements, ressources | Cartes, carte du monde, carrousel d'événements, liste d'articles. | — | — |
| 12 | **Appel final** | Titre 48 px 2 tons à gauche, 2 boutons, faisceaux dorés à droite. | — | — |
| 13 | **Pied de page** | Logo grand, phrase, réseaux, infolettre. | — | — |

### Menu

- En-tête **fixe, 68 px**, transparent sur l'accroche, fond `#101010` ensuite. Il **se cache et réapparaît** selon le sens du défilement (`translateY(-68px)`).
- 5 entrées 18 px avec flèche ↓, langue, bouton « Contact sales » clair à rayon 4 px.
- Mobile : logo + hamburger (2 traits).

---

## Ce que la v1 avait inventé et que les mesures contredisent

| v1 | Références |
|---|---|
| Accent orange partout (lignes qui se remplissent, etc.) | Ouam : **aucun accent**, noir/blanc + couleur des images. Digidop : gris neutres, couleur seulement dans les visuels. |
| Titres en 2 styles (grotesque + serif italique) | Ouam en mêle **3 + un pictogramme**, et en **capitales**. Le serif n'est **pas italique** (Saol Display droit). |
| Marges standard | Ouam : marges énormes (**12,8 vw**), le titre déborde volontairement. Digidop : 80 px stricts. |
| Pas de visuels | Les deux pages tiennent par leurs **images** : projets plein cadre, autocollants, photos de clients avec chiffres. |
| Lignes de titres qui montent (SplitText) | Ouam : mots qui montent **avec rotation** ; Digidop : titre **sans animation**, le mouvement est dans le fond. |

---

## Pour Adveris

À faire dans un vrai Chrome (extension Claude in Chrome sur votre ordinateur, ou à
la main avec les outils de développement) : accroche, portfolio, effets au
défilement, section clients, découpage des services. Les colonnes « Adveris »
de la proposition ci-dessous sont donc **en attente**, pas devinées.
