# studio.kohbolt — contexte pour Claude

studio.kohbolt est un studio de création de sites web fondé par une équipe de 3 :
un stratège, un designer et un architecte TI. On part de zéro (décembre 2026).

Nom de marque : **studio.kohbolt** (en minuscules, avec le point). Domaine : `kohbolt.com`.
Le dépôt GitHub s'appelle encore `kobold-studio` (ancien nom de travail).

## Où vit l'information

- **Notion « studio.kohbolt — QG »** : positionnement, voix de marque, CRM, projets,
  tâches, décisions. C'est la source de vérité pour tout ce qui n'est pas du code.
  Lis les pages Positionnement et Voix de marque avant de rédiger du contenu public.
- **Ce dépôt** : le code (site, infra, automatisations), les skills et les décisions techniques.

## Structure

| Dossier | Contenu |
|---|---|
| `site/` | Le site studio.kohbolt |
| `infra/` | Serveur, domaine, déploiement, configuration |
| `automatisations/` | Scripts administratifs (facturation, relances, rapports) |
| `clients/` | Gabarits et outils réutilisables pour les projets clients |
| `docs/decisions/` | Décisions techniques (ADR), numérotées `NNNN-titre.md` |
| `.claude/skills/` | Skills Kohbolt réutilisables |

## Règles de travail

- Langue : français du Québec pour tout ce qui est rédigé (code commenté en français ou en anglais, au choix, mais constant par dossier).
- Tout contenu public respecte la skill `kohbolt-voix`.
- Toute interface (maquette, page, composant) respecte la skill `kohbolt-design`.
- Toute décision technique structurante (hébergeur, framework, outil payant) → un ADR dans `docs/decisions/`, résumé aussi dans la base Notion « Décisions ».
- Jamais de secrets (clés, mots de passe) dans le dépôt.
- Petits commits clairs ; une branche par chantier.
- Ne pas encore choisir de stack pour `site/` ou `infra/` : c'est la décision de l'architecte TI (à venir).
