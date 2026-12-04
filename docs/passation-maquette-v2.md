# Passation — maquette v2 de la page d'accueil (session locale)

> Résumé de la session infonuagique du 3–4 décembre 2026, pour la session locale
> qui reprend la maquette. Lire aussi `CLAUDE.md` et les skills `kohbolt-design`
> et `kohbolt-voix`.

## Le studio en bref

- **studio.kohbolt** (minuscules, avec le point), domaine **kohbolt.com**. Studio
  web québécois, 3 associés (stratège, designer, architecte TI), à temps partiel.
- Notion « studio.kohbolt — QG » = source de vérité : positionnement, voix,
  offre (100 $/h ; Essentiel 4 500 $, Croissance 9 000 $…), audit de 21 studios,
  brief design, textes de la page d'accueil v0, CRM, tâches, décisions.
- Hébergement décidé : VPS OVHcloud à Beauharnois (ADR 0001).
- Le dépôt GitHub s'appelle encore `kobold-studio`.

## Où en est la maquette

- v1 « éditoriale » : branche `maquette/editoriale`, dossier `site/maquette/`
  (HTML/CSS/JS, GSAP 3.15 + Lenis 1.3 dans `vendor/`, polices Fontshare, faux
  texte). Aperçus dans `site/maquette/apercus/`.
- **Verdict de l'équipe : pas le résultat escompté.** Causes identifiées :
  1. le style a été inventé par Claude au lieu de partir de références mesurées ;
  2. Adveris n'a jamais pu être vu (anti-robot) ; Digidop lu en texte seulement ;
  3. polices gratuites communes au lieu de polices de fonderie ;
  4. visuels provisoires (aplats, formes simples) : la page paraît vide ;
  5. Figma n'a pas été utilisé.

## Ce que l'équipe aime (brief design, Notion)

- **Adveris** (adveris.fr) : section portfolio, hero, effets au défilement,
  section clients, présentation et découpage des services.
- **Digidop** (digidop.com) : section clients, design UI, témoignages chiffrés.
- **Studio Ouam** (studioouam.com) : typographie (Moderat Thin + Saol Display +
  Sharp Grotesk + pictogramme dans la ligne), stickers 3D, effets au survol,
  menu minimal et logo.
- **Majoli** (majoli.io) : « Qu'est-ce qui vous amène ? » avec cartes de
  problèmes du client.

## Plan pour la v2 (à faire dans la session locale)

1. **Étudier les références dans le vrai Chrome** (extension Claude in Chrome) :
   Adveris, Digidop, Studio Ouam, section par section. Relever précisément :
   tailles et graisses des titres, grille et marges, espacements verticaux,
   couleurs, animations (type, durée, courbe, déclencheur), comportements au
   survol, menu. Consigner ces mesures dans `site/maquette/references.md`.
2. **Tableau de références dans Figma** (connecteur Figma actif) : captures
   annotées par section, pour que l'équipe choisisse quoi reprendre.
3. **Polices** : utiliser des versions d'essai de fonderie si l'équipe les
   dépose dans `site/maquette/fonts/` (Sharp Type, Schick Toikka, ABC Dinamo,
   Pangram Pangram). Sinon, demander avant de retomber sur Fontshare.
4. **Visuels** : générer autocollants 3D, pistes de kobold et faux projets
   (Figma ou Canva), plutôt que des aplats.
5. **Recoder la v2** sur une nouvelle branche `maquette/v2`, en partant des
   mesures, avec la skill `frontend-design` et `kohbolt-design`.
6. **Vérifier** : captures et vidéos côte à côte avec les références, LCP mobile
   sous 2,5 s, `prefers-reduced-motion`, navigation au clavier.

## Règles à garder

- On s'inspire, on ne copie pas : aucun écran, texte ou visuel repris à
  l'identique.
- Faux texte permis dans la maquette ; vrais textes plus tard (page Notion
  « Textes de la page d'accueil — kohbolt.com v0 »).
- Pas de choix de technologie pour le vrai site : c'est l'architecte TI.
- Commits petits, une branche par chantier, jamais de secrets.
