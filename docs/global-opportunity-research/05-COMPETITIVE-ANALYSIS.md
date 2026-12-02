# 05 — Analyse concurrentielle

> Analyse des fournisseurs de fiscalité internationale : voir [03](03-CROSS-BORDER-TAX-RESEARCH.md), § 3. Ce document couvre la concurrence pour les problèmes du top 5. Tarifs : publics quand c'est indiqué, sinon non trouvés.

## P2 — Factures normalisées multi-pays en Afrique francophone

| Concurrent | Ce qu'il fait | Limite |
|---|---|---|
| Portails DGI (e-MECeF, FNE…) | Gratuits, manuels | Pas d'intégration aux logiciels |
| Modules Odoo par pays (ADELABS, grev, Pokutsoft) | 138–379 $, achat unique | Un pays, une plateforme, maintenance incertaine |
| Bibliothèques open source (npm, Packagist) | Gratuites | Aucun support, un seul pays |
| Sage (offre FNE), partenaires SAP | Intégration native ou par projet | Leurs propres clients seulement |
| Edicom | Mondial, grands comptes | 10 000 € de mise en place (exemple en Amérique latine) |
| Avalara, Sovos | Mondial | Bénin, Côte d'Ivoire, Sénégal non pré-intégrés (Zuora) |
| Fonoa | API pour plateformes | Couverture de l'Afrique francophone non confirmée |

**Lacune :** aucune API unique multi-pays pour les éditeurs et intégrateurs de la zone.
**Menace :** qu'Odoo ou Sage intègre nativement tous les pays, ou que Fonoa ou Edicom s'étende à l'Afrique de l'Ouest.

## P12 — Production comptable offshore pour les cabinets français

| Concurrent | Ce qu'il fait | Limite |
|---|---|---|
| Prestataires malgaches (cabinets d'externalisation, freelances sur Malt) | Saisie, rapprochements, dossiers de TPE et PME | Qualité variable [Non vérifié] |
| Tunisie, Maroc (Forvis Mazars Tunisie, Deloitte Afrique du Nord) | Externalisation des fonctions comptables | Plutôt pour des entreprises que pour de petits cabinets [Non vérifié] |
| Outils (Dext et autres outils de pré-comptabilité) | Automatisation de la saisie | Ne remplacent pas la révision et les dossiers |
| Intérim et recrutement en France | Ressources sur place | Coûteux, pénurie [Hypothèse] |

**Lacune possible :** une production **outillée par l'IA** (lecture des pièces, pré-imputation, contrôles) et facturée **au dossier** plutôt qu'à l'heure. À prouver.
**Menace :** les éditeurs comptables qui automatisent la saisie réduisent le volume externalisable.

## P13 — Saisie des pièces dans les cabinets OHADA

| Concurrent | Limite |
|---|---|
| Logiciels comptables locaux et sur-mesure | Peu d'automatisation de la saisie [Non vérifié] |
| Dext et outils français | Pas pensés pour le plan SYSCOHADA ni pour le mobile money |
| Saisie manuelle par des stagiaires | Coût faible, qualité variable |

**Lacune :** une capture des pièces adaptée à l'OHADA, branchée sur les factures normalisées (P2). C'est une synergie directe avec P2.

## P5 — Conventionnement des praticiens aux États-Unis

| Concurrent | Ce qu'il fait |
|---|---|
| Medallion, Assured, CAQH | Plateformes de credentialing |
| Sociétés d'externalisation (Medwave et autres) | Services à 100–300 $ par assureur et par praticien |
| BPO en Inde et aux Philippines | Back-office à bas coût |

**Lacune :** aucune pour une petite équipe sans présence aux États-Unis, sauf la sous-traitance en marque blanche, où la concurrence se fait sur les prix face à l'Inde et aux Philippines.

## P3 — Traçabilité EUDR

| Concurrent | Ce qu'il fait |
|---|---|
| Koltiva, Farmforce, SourceMap, Satelligence, Tracextech, TrackLab, Bindu | Plateformes de traçabilité |
| Systèmes nationaux (cacao) | Traçabilité publique [À vérifier pays par pays] |
| Outils open source (via TechnoServe) | Collecte de données à 0,30 $ par producteur |

**Lacune affirmée par un concurrent :** des prix jugés inadaptés à l'Afrique (eProd, Kolonell) [Non vérifié]. Le marché est déjà dense, et le gros du coût est le **travail de terrain** (relevés GPS des parcelles), qui n'est pas du logiciel.

## Synthèse

| Problème | Intensité concurrentielle | Fenêtre |
|---|---|---|
| P2 | Faible dans la zone | Ouverte, tant que les grands n'y sont pas |
| P12 | Moyenne | Ouverte ; on se différencie par l'outillage et la qualité |
| P13 | Faible à moyenne | Ouverte, en synergie avec P2 |
| P5 | Forte | Fermée en direct |
| P3 | Forte | Se referme : échéance au 30 décembre 2026 |
