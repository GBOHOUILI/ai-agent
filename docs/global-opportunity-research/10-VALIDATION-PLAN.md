# 10 — Plan de validation (8 semaines, aucun développement produit)

> Principe : on ne valide une opportunité qu'avec de **l'argent versé** (acompte, pilote payant), pas avec de l'intérêt. Les entretiens portent sur le passé (« qu'avez-vous fait, combien avez-vous payé ? »), jamais sur le futur hypothétique (« achèteriez-vous… ? »).

## Opportunité 1 — P2, API de factures normalisées

Reprise du plan de la 1re étude ([08](../market-research/08-VALIDATION-PLAN.md)), sans changement :
- confirmation écrite de la procédure d'agrément par les DGI du Bénin et de Côte d'Ivoire ;
- intégration de test sur la sandbox e-MECeF ;
- 15 entretiens avec des éditeurs et intégrateurs ;
- 3 pilotes payants.

**BUILD si** 3 acomptes sont versés et l'agrément est réalisable. **Abandon si** aucun acompte après 15 entretiens.

## Opportunité 2 — P12, production comptable pour cabinets français

| Semaines | Action | Résultat attendu |
|---|---|---|
| 1 | Lire les sources primaires sur la pénurie (Ordre des experts-comptables, études des syndicats de la profession) ; relever les prix de 5 prestataires offshore (Madagascar, Tunisie, Maroc) par demande de devis | Pénurie chiffrée ; prix de marché connus |
| 1–2 | Établir une liste de 80 cabinets de 5 à 50 personnes (annuaire de l'Ordre, LinkedIn) | Liste |
| 2–5 | 20 entretiens d'associés : volume externalisé aujourd'hui, prix payé, problèmes rencontrés | Douleur et prix réels |
| 3–6 | Proposer un **dossier test payant** (par exemple la tenue d'un mois pour 3 dossiers de TPE, avec un tarif annoncé) | Paiement |
| 6–8 | Mesurer la qualité (taux de corrections demandées) et le temps passé, avec et sans outillage IA | Coût unitaire réel |

**BUILD (lancer l'activité) si :**
- 3 cabinets paient un dossier test ;
- 2 d'entre eux veulent continuer ;
- la marge brute mesurée est d'au moins 50 %.

**Abandon si :**
- aucun cabinet ne paie après 20 entretiens ;
- ou les prix de marché sont inférieurs au coût de revient.

## Opportunité 3 — P13, capture des pièces OHADA

| Semaines | Action |
|---|---|
| 1–2 | Liste de 40 cabinets (Bénin, Côte d'Ivoire), via les Ordres nationaux et le réseau |
| 2–4 | 10 entretiens : volume de pièces, temps de saisie, outils et prix actuels |
| 4–6 | Test manuel : traiter à la main, avec le module LLM, les pièces d'un mois pour 2 cabinets (méthode « Magicien d'Oz ») |
| 6–8 | Proposer un abonnement payant |

**BUILD si** 3 cabinets paient le premier mois. **Abandon si** aucun paiement, ou si le temps gagné est inférieur à 30 %.

## Budget de validation [Hypothèse]

| Poste | Montant estimé |
|---|---|
| Temps du fondateur : 8 semaines, environ mi-temps | Non monétisé |
| Outils de prospection (LinkedIn Premium ou équivalent, 2 mois) | ≈ 100–200 € |
| Déplacements locaux (DGI, cabinets à Cotonou ; Abidjan en option) | ≈ 150–600 € |
| 1 comptable à temps partiel pour les dossiers tests de P12 (2 mois) | ≈ 400–600 € |
| Conseil d'un fiscaliste ou d'un juriste (RGPD, agrément) | ≈ 300–800 € |
| **Total** | **≈ 1 000–2 200 €** |

## Calendrier global

| Semaine | P2 | P12 | P13 |
|---|---|---|---|
| 1–2 | DGI, sandbox, liste | Sources, devis, liste | — |
| 3–5 | Entretiens | Entretiens, dossiers tests | Liste, entretiens |
| 6–8 | Pilotes payants | Mesure, décision | Test manuel |
| **Fin de la semaine 8** | **Décision BUILD ou ABANDON par opportunité** | | |

## Ce qu'il ne faut pas faire pendant la validation

- Développer un produit, un tableau de bord ou une application mobile.
- Lancer plus d'un pays pour P2.
- Recruter avant un dossier test payé pour P12.
