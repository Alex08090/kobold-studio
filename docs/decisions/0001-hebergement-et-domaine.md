# 0001 — Hébergement et nom de domaine

- **Statut :** Acceptée (fournisseur choisi le 2026-12-04 ; détails techniques à l'architecte TI)
- **Date :** 2026-12-03
- **Décideurs :** architecte TI (décision), stratège et designer (consultés)
- **Fiche Notion :** base « Décisions », fiche « Hébergement et nom de domaine »

## Contexte

Kohbolt doit héberger son propre site, puis les sites des clients abonnés
(abonnement Gardien à 79 $/mois, voir la page Notion « Offre & grille tarifaire »).
« Notre propre serveur » est un argument de vente.

Contraintes :

- **Temps :** l'équipe travaille à côté d'un emploi à temps plein. L'entretien
  du serveur doit prendre peu de temps et se scripter.
- **Vitesse :** on garantit un affichage mobile sous 2,5 s (LCP) à la livraison.
- **Données personnelles :** nos clients sont des PME québécoises. Avec la
  Loi 25, communiquer des renseignements personnels hors du Québec demande une
  évaluation des facteurs relatifs à la vie privée (EFVP). Héberger au Québec
  simplifie le discours et le dossier du client. (À valider : nous ne sommes
  pas juristes.)
- **Budget :** de départ, quelques dizaines de dollars par mois au maximum.

## Options considérées

Prix trouvés en ligne en décembre 2026, souvent sur des sites tiers. À confirmer
sur les pages de commande avant d'acheter.

| Option | Pour | Contre | Coût indicatif |
|---|---|---|---|
| **A. VPS OVHcloud à Beauharnois (Québec)** | Données au Québec ; vrai « serveur à nous » ; trafic illimité ; une seule machine pour tous les sites vitrines | On gère tout : mises à jour, sécurité, sauvegardes, supervision | ~5 $/mois (2 vCPU, 4 Go) à ~10 $/mois (4 vCPU, 8 Go), selon un agrégateur |
| **B. VPS Hetzner (Ashburn ou Hillsboro, É.-U.)** | Très bon rapport performance-prix ; outils d'automatisation solides | Données aux États-Unis (EFVP Loi 25) ; hausses de prix en 2026 et anciens forfaits retirés | ~4 à 7 $ US/mois, chiffres incohérents entre sources |
| **C. Plateforme gérée pour sites statiques (Cloudflare Pages ou équivalent)** | Presque rien à entretenir ; gratuit pour démarrer ; réseau mondial, donc très rapide | Pas un « serveur à nous » ; dépend des limites et conditions du fournisseur ; formulaires et dynamique via fonctions | 0 $ au départ (500 déploiements par mois, ressources statiques illimitées) |
| **D. Hybride : VPS A + Cloudflare devant (DNS, cache, protection)** | Données d'origine au Québec ; vitesse du cache ; protection contre les attaques ; certificats simples | Deux fournisseurs ; le cache passe par des serveurs hors Québec (à couvrir dans l'EFVP si des données personnelles transitent) | ~5 à 10 $/mois + 0 $ pour Cloudflare gratuit |

**Nom de domaine :** un `.ca` (exige une présence au Canada), de préférence avec
le `.com` équivalent pour protéger la marque. Environ 10 à 18 $ par an par
domaine selon le registraire (OVHcloud, GoDaddy, Hostinger, Dynadot…). Éviter les
prix promotionnels de première année : comparer le prix de renouvellement.

## Décision

**L'équipe choisit OVHcloud** : un VPS dans le centre de données de Beauharnois
(Québec) comme serveur d'hébergement de Kohbolt et des sites clients. Les noms de
domaine sont aussi pris chez OVHcloud, pour n'avoir qu'un fournisseur et qu'une
facture. **Domaine retenu : `kohbolt.com`** (marque « studio.kohbolt », décidée le 2026-12-04).

Reste à confirmer par l'architecte TI :

- le modèle de VPS (VPS-1 suffit pour démarrer ; VPS-2 si plusieurs sites clients) ;
- l'ajout de Cloudflare gratuit devant le serveur (option D ci-dessous), ou non ;
- l'endroit des sauvegardes hors serveur.

## Recommandation initiale (pour mémoire)

**Option D** : un VPS OVHcloud à Beauharnois comme serveur d'origine, avec
Cloudflare en DNS et en cache, plus les domaines `.ca` et `.com` chez un
seul registraire.

Pourquoi : on garde l'argument « hébergé au Québec, sur notre serveur », la
vitesse du cache aide à tenir la garantie LCP, et le coût reste sous 15 $/mois
au départ.

Conditions pour que ça tienne avec peu de temps :

1. Configuration du serveur décrite en code dans `infra/` (reproductible).
2. Mises à jour de sécurité automatiques.
3. Sauvegardes quotidiennes **hors du serveur** (autre fournisseur ou autre
   région canadienne), avec un test de restauration par trimestre.
4. Supervision simple : alerte si un site tombe ou si le LCP se dégrade.

Le choix du système, du serveur web et de l'outillage reste à l'architecte TI.

## Conséquences

- **Plus facile :** argument Loi 25 pour la vente, coûts prévisibles, abonnement
  Gardien rentable dès quelques clients.
- **Plus difficile :** on devient responsables de la sécurité et de la
  disponibilité. Une panne touche tous les clients en même temps.
- **À revoir :** au-delà d'une vingtaine de sites clients, si un client a des
  besoins transactionnels, ou si l'entretien dépasse 2 h par mois.

## Questions ouvertes

- [ ] L'architecte TI a-t-il déjà une préférence ou de l'expérience avec un fournisseur ?
- [x] Nom de domaine : `kohbolt.com` (décidé le 2026-12-04). À envisager : `kohbolt.ca` en protection.
- [ ] Valider avec une ressource juridique ce qu'on peut promettre au sujet de la Loi 25.

## Sources

- OVHcloud — VPS Canada : https://www.ovhcloud.com/fr-ca/vps/vps-canada/
- Valebyte — prix VPS OVH au Canada : https://valebyte.com/en/vps/canada/?provider=ovh
- Hetzner — ajustement de prix : https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/
- Better Stack — revue Hetzner Cloud 2026 : https://betterstack.com/community/guides/web-servers/hetzner-cloud-review/
- Cloudflare Pages — limites : https://developers.cloudflare.com/pages/platform/limits/
- OVHcloud — domaines .ca : https://www.ovhcloud.com/fr-ca/domains/tld/ca/
- GoDaddy — domaines .ca : https://www.godaddy.com/fr-ca/tlds/ca-domain
