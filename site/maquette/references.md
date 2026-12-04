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
| **adveris.fr** | Bloqué dans le Chromium du conteneur (Cloudflare, HTTP 403) ; **relevé fait ensuite dans un vrai Chrome** (Claude in Chrome), le 3 décembre 2026 | Mesures fiables **à 1920 × 863** (la fenêtre n'a pas pu être ramenée à 1440). Mobile non relevé. Voir « Pour Adveris » en bas. |

L'extension Claude in Chrome n'était pas disponible : la session tourne dans le
nuage, sans ordinateur relié. D'où le Chromium du conteneur. Adveris a été
relevé plus tard, séparément, dans un vrai Chrome.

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

> Relevé du 3 décembre 2026 dans un vrai Chrome (extension Claude in Chrome),
> fenêtre **1920 × 863** (zone utile 1905 px avec la barre de défilement) : la
> fenêtre n'a pas pu être réduite à 1440. Les tailles fluides sont donc données
> à 1920 **et** recalculées à 1440 à partir de leur `clamp()`. Valeurs tirées de
> `getComputedStyle`, de la feuille `app.css` du thème et du code `app.js`
> (paramètres GSAP), sauf mention « estimé (capture) ». **Mobile non relevé.**

Site WordPress (thème maison « yagami »), jQuery, **GSAP + ScrollTrigger +
SplitText**, Swiper, Lottie. **Pas de défilement fluide** (ni Lenis ni
Locomotive) : défilement natif du navigateur.

### Jetons globaux

| Élément | Valeur |
|---|---|
| Police | **Telegraf** seule (300, 400, 500, 600, 700). |
| Couleurs | `#f8f7f3` (fond crème, partout), `#1a1919` (texte, fond sombre des sections « domaines » et pied de page), **`#226d68` vert sapin = accent** (59 règles : mots-clés de l'accroche, titres de projets, boutons, filets), `#dafbeb` (vert très pâle : texte sur sombre, pastilles d'icônes), `rgba(26,25,25,.33)` (gris de la 1re ligne de l'accroche), `rgba(34,109,104,.3)` (filets verts translucides), `#bbc9c4` (filet sous l'en-tête), `#fff` (cartes). |
| Grille | Conteneur **1760 px max (110 rem)** centré → **73 px** de marge à 1920. Projets et cartes : **3 colonnes de 567 px**, gouttière **≈ 30 px**. Variable `--side-margin: clamp(20px, 3.5vw, 70px)`. |
| Espacement vertical | Échelle fixe en px : `pt-lg` / `pb-lg` / `mt-lg` / `mb-lg` = **80 px**, `mb-md` = 32, `mb-xs` = 8, `py-banner` = 66, pied de page `py-lg-med` = 120. Accroche : 96 px haut, 128 px bas. |
| Corps | 17,6 px / 21,1 px (`fs-sm`), paragraphes de cartes **18 / 27 px** (interligne 1,5). |
| Points de rupture | 576, 768, 1024, 1216, 1280, 1440 px (+ 1660). Survols réservés à `@media (hover: hover)` ; `prefers-reduced-motion` géré. |

### Échelle typographique (Telegraf, toutes fluides)

| Rôle | Formule | À 1920 | À 1440 (calculé) | Graisse | Approche |
|---|---|---|---|---|---|
| Accroche | `clamp(3rem, 1.99rem + 4.65vw, 7.22rem)` | **115,5 / 115,5 px** (1,0) | ≈ 99 px | **600** | normale |
| `title-xl` (chiffres clés) | `clamp(1.875rem, … 7.19vw …, 8.98rem)` | **143,7 px**, interligne 1,0 | ≈ 109 px | 500 | normale |
| `title-sm` (intro, bandeau) | `clamp(1.5rem, … 1.89vw …, 3.37rem)` | **53,9 / 70,1 px** (1,3) | ≈ 45 px | 500 (mots forts en **700**) ; bandeau en **300** | normale |
| `title-xs` (titres de section) | `clamp(1.75rem, … 0.92vw …, 2.66rem)` | **42,6 / 55,3 px** (1,3) | ≈ 38 px | 500 | normale |
| `fs-xl` (titres de cartes, services) | `clamp(1.25rem, …, 1.9rem)` | **30,4 / 36,5 px** | ≈ 30 px | 500 | normale |
| Sous-titre de l'accroche (le vrai `h1`) | `fs-md` | 21,6 / 25,9 px | — | 500, vert | — |
| Menu principal | — | **20 px** | — | 500 | — |
| Boutons, liens secondaires | `fs-sm` | 17,6 px, **capitales** | — | 400 (600 pour CONTACT) | — |

Aucun espacement négatif des lettres : la tension vient de la **graisse** et
du **contraste gris / vert**, pas de l'approche.

### Courbes et durées

| Courbe | Où | Fréquence |
|---|---|---|
| `cubic-bezier(.6, 0, .3, 1)` (CustomEase « bezier », *ease-in-out* marqué) | Animations GSAP : révélation des projets, accroche | 8 appels JS, 4 règles CSS |
| `cubic-bezier(.19, 1, .22, 1)` (≈ *expo.out*) | Longues transitions CSS : **1,8 s, 2,8 s, 3,8 s** (zoom lent d'images de carrousel `scale(1.1)` en 3,8 s) | 13 |
| `cubic-bezier(1, -.01, 0, .99)` 0,6 s | Déplacements (`transform`) | 4 |
| `ease` / défaut 0,3–0,4 s | Survols : couleurs, fonds, bordures | ≈ 30 |
| `power1.easeOut`, `power2/3.out` | Petits mouvements GSAP | ≈ 15 |

Durées GSAP les plus fréquentes : **0,5 s** (7), **1 s** (6), 0,6 s (5),
1,2 s (4), 1,4 s (3). Déclencheurs ScrollTrigger : `top 80%`, `top 70%`,
`top 60%`, `top 50%`, `top bottom` ; `toggleActions: "play none none reverse"`
(l'animation se rejoue à l'envers en remontant) ; quelques `scrub` (lié au
défilement), dont un `scrub: .75`.

### Section par section

| # | Section | Mise en page | Typo mesurée | Mouvement / interaction |
|---|---|---|---|---|
| 0 | **Accroche** (fond crème + **ombre de fenêtre** floue projetée en fond) | Titre 2 lignes à gauche, largeur `min(100%, 15ch)`. Sous-titre (le `h1` SEO) aligné en bas à droite, 320 px de large. Dessous : **vidéo** sur toute la largeur du conteneur, hauteur **70 vh** (1760 × 604 à 1920). | Ligne 1 « Agence digitale » en **gris 33 %**, ligne 2 un mot en **vert `#226d68`**, 115,5 px / 600. | **Entrée** : mots découpés (SplitText, `fade-text-words`) qui apparaissent en fondu ; titre complet vers **≈ 2,5 s** (estimé capture). La vidéo arrive réduite (≈ 0,63 de la largeur) et s'agrandit à pleine largeur (estimé capture). **Mot tournant** : créative → agile → impactante. Le mot sortant glisse de 110 % hors du cadre (`overflow: hidden`), l'entrant monte depuis 110 %, en **≈ 1,2 s** chacun, chevauchés ; chaque mot reste **≈ 3,6 s** ; cycle ≈ 4,8 s. **Au défilement** (`scrub`) : la vidéo grossit de `scale(1)` à **`scale(1.0909)`**, soit exactement la pleine largeur de l'écran, entre ≈ 100 et ≈ 550 px défilés. **Survol de la vidéo** : le curseur est caché (`cursor: none`) et remplacé par une **pastille « OUVRIR LA VIDÉO »** en verre dépoli (`backdrop-filter: blur(3px)` + filtre SVG de distorsion, rayon 100vmax, capitales 16 px / 600) qui suit la souris, fondu 0,3 s. |
| 1 | **Intro** « Depuis 2009… » | Colonne gauche de **720 px** : phrase en `title-sm` avec la fin en gras, bouton contour « NOS RÉALISATIONS », pictogramme vert, paragraphe 26 / 31 px. À droite (≈ 386 px) : carte « Notre dernière réalisation » (pastille verte + vignette). | 53,9 / 70,1 px, 500 → **700** sur « avec une approche responsable ». | Bouton : contour 1 px vert, rayon pilule, `13px 20px 10px` ; **survol → fond vert, texte blanc, 0,3 s**. |
| 2 | **Portfolio « Projets à la une »** | Titre `title-xs` + bouton contour « VOIR LES ÉTUDES DE CAS » sur la même ligne. **Grille 3 × 2** : pour chaque projet, nom (30,4 px / 500, vert), une ligne de description (17,6 / 26,4 px), puis image **567 × 378 (3:2)**, coins droits, pas de cadre. | — | **Révélation** : chaque image se découvre **de bas en haut** (`clip-path: inset(100% 0 0)` → `inset(0)`) en **≈ 1 s**, courbe *in-out* (`.6, 0, .3, 1`), **décalage ≈ 0,12 s** entre les 3 cartes d'une rangée ; déclenché quand le haut de la carte entre dans l'écran (≈ 97 % de la hauteur). **Parallaxe** de l'image dans son cadre : −38 → +38 px, ≈ 6 px pour 100 px défilés. **Survol** : aucun changement mesuré (ni zoom ni couleur) — seulement le pointeur. |
| 3 | **Services / domaines** (fond `#1a1919`, 66 px haut et bas) | 3 rangées séparées par un filet vert 1 px : logo de la marque-fille (128 px de large) à gauche, titre `fs-xl` + **liste de pastilles** de sous-services. | Titres 30,4 px / 500 en `#dafbeb`. Pastilles 16 px / 400, contour vert, rayon pilule, `.65rem 1.125rem .5rem`, espacement 12 × 16 px. | **Survol d'une pastille** : fond vert `#226d68`, 0,2 s *ease*. Le découpage = **3 pôles** (Site internet et apps / Réseaux sociaux, branding et contenus / Acquisition de trafic), chacun avec **4 à 5 sous-services** en pastilles. |
| 4 | **Bandeau défilant** (distinctions) | Une ligne pleine largeur qui déborde : « Great Place To Work® 2023 • Ecovadis Silver 2023 • 2ème agence en France la + active sur Awwwards • … » | `title-sm` 53,9 px en **300** (léger). | Défilement horizontal **continu, linéaire, 20 s** par boucle (`@keyframes txt-anim`) ; **pause au survol**. Liens soulignés 2 px, décalage 5 → 3 px au survol. |
| 5 | **Chiffres clés** | 3 chiffres en quinconce sur 2 rangées séparées par un filet vert translucide : « 2009 » à gauche, « 60 » à droite, « 500+ » au centre ; chaque libellé en petites capitales vertes, collé au chiffre (avant ou après). | `title-xl` **143,7 px / 500**, interligne 1,0. Libellés 14 px env., capitales, vert. | Aucune transformation au repos ; animation d'entrée non relevée. |
| 6 | **Clients « Parmi nos clients »** (80 px au-dessus) | Titre `title-xs`, puis **mur de logos 6 × 3** en gris (ENGIE, FDJ, SNCF, Banque Populaire, Crédit Mutuel, Chronopost, Stade de France, UNESCO, Parlement européen…). Les logos sont **deux grandes images** (2 × 880 × 572), pas des logos séparés. | — | Pas de survol par logo (impossible : une seule image). Transition d'opacité 0,4 s sur les images. |
| 7 | **Approche** (3 cartes) | 3 cartes blanches de 567 px, coins droits, `20px 40px 20px 30px` ; la carte du centre est **décalée vers le bas (≈ 17 %)** ; une **pastille ronde vert pâle de 83 px** avec pictogramme chevauche un coin de chaque carte (à 30 px du bord). | Titres 30,4 / 36,5 px / 500 vert ; texte 18 / 27 px. | **Parallaxe différenciée** (`scrub`) : les cartes extérieures montent d'environ 100 px sur 900 px défilés, celle du centre ≈ 16 px → les cartes « respirent » l'une par rapport à l'autre. |
| 8 | **Éco-conception** puis **texte SEO** et **pied de page** | Carte blanche large, illustration à gauche, titre + sous-titre vert + paragraphe + bouton contour. Puis 5 blocs de texte SEO denses (titres 16 px verts). Pied de page `#1a1919`, 120 px haut et bas. | — | — |

### Menu et survols

- En-tête **fixe, 144 px** sur deux étages : barre utilitaire (Nos engagements, Blog, Recrutement ↗, EN) en 17,6 px, puis logo à gauche et menu principal à droite (Expertises ⌄, Projets, Secteurs, Agence en **20 px / 500**, « Parlons IA ✦ » en vert, bouton **CONTACT** contour vert pilule 153 × 47 px avec flèche dans un rond). Filet `#bbc9c4` de 1 px sous l'en-tête, aligné sur le conteneur.
- **Se cache en descendant** (`translateY(-144px)`), **réapparaît en remontant** avec un fond crème `#f8f7f3` ; transition **0,5 s**. Transparent tout en haut.
- **Expertises** s'ouvre **au clic** (pas au survol) : méga-menu blanc de 790 px, 3 colonnes (une par pôle, avec le logo de la marque-fille), titres 16 px / 700, liens 17,6 px verts, couleur 0,2 s *ease-out* au survol ; apparition en **fondu 0,6 s**.
- Survols des liens du menu : pas d'effet de forme (ni souligné animé ni rotation) mesuré.
- Boutons « cta » : variante avec flèche dans un rond qui se **remplit** au survol (fond du rond → couleur du texte, flèche inversée), 0,3 s.

### Ce qu'on en retient pour studio.kohbolt

| Adveris fait | Intérêt pour nous |
|---|---|
| **Un seul accent** (vert sapin) réservé aux mots qui comptent, sur fond crème | Confirme la leçon d'Ouam/Digidop : peu de couleur, mais ici une couleur **signature** assumée. |
| Accroche **gris + couleur** avec un mot qui tourne | Variante du titre « deux tons » de Digidop, avec du mouvement en boucle. |
| Vidéo qui **grossit jusqu'au bord** de l'écran au défilement | Effet simple (un `scale` lié au défilement) qui donne de l'ampleur sans WebGL. |
| Images de projets **révélées de bas en haut** + légère parallaxe | Mouvement sobre et lisible, une seule courbe *in-out* partout. |
| Services = **3 pôles + pastilles** cliquables | Découpage très clair, réutilisable tel quel comme principe (pas comme visuel). |
| Défilement **natif**, pas de Lenis | Preuve qu'on peut avoir un site perçu comme « animé » sans défilement fluide. |
