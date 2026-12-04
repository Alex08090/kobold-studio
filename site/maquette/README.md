# Maquette éditoriale v0 — studio.kohbolt

Maquette de travail en faux texte (lorem ipsum), direction « éditoriale » :
noir et crème, serif italique (Zodiak) mêlé à une grotesque grasse (Clash
Display), corps en Satoshi. Polices Fontshare, licence gratuite.

Ce n'est **pas** le choix de technologie du vrai site (décision de l'architecte TI).

## Voir la maquette

Depuis ce dossier :

    python3 -m http.server 8000

puis ouvrir http://localhost:8000.

## Ce qu'il y a dedans

| Section | Effet |
|---|---|
| Accroche | Titre géant en 3 styles, lignes qui montent, autocollants qui flottent, pastille tournante |
| Qu'est-ce qui vous amène ? | Lignes qui se remplissent d'orange au survol |
| Forfaits | Section claire qui monte par-dessus, prix en grand |
| Preuves | Compteurs, bandeau de faux logos |
| Travaux | L'image suit la souris au survol |
| Processus | Défilement horizontal épinglé (bureau) |
| Témoignage, équipe, engagements, FAQ, contact | Titres révélés ligne par ligne, bandeau, bouton magnétique |

Mouvement : GSAP 3.15 (ScrollTrigger, SplitText) et Lenis 1.3, copiés dans
`vendor/`. Tout se coupe si le visiteur a demandé de réduire les animations.
Les autocollants sont des formes provisoires en attendant le kobold du designer.
