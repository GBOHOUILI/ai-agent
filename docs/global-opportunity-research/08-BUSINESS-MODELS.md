# 08 — Modèles économiques du top 5

> **Tous les chiffres de ce document sont des hypothèses [Hypothèse]**, sauf ceux qui portent une mention contraire. Ils servent à comparer les modèles entre eux, pas à prévoir l'avenir. Revenus mensuels récurrents (MRR) au **mois 12** après le lancement commercial. 1 € = 655,957 FCFA (parité fixe).

## M1 — P2 : API « facture normalisée » multi-pays (Afrique francophone)

- **Offre :** une API et des connecteurs (Odoo, WooCommerce, caisses) pour émettre, confirmer et annuler des factures normalisées dans plusieurs pays, avec file d'attente en cas de panne et journal d'audit.
- **Prix :** 10 000–50 000 FCFA par mois et par entreprise connectée, facturés à l'éditeur ; 200–1 000 $ par mois, par pays et par entité pour un groupe.
- **Coûts principaux :** maintenance réglementaire par pays, hébergement, support, procédure d'agrément.

| Scénario | Hypothèses | MRR au mois 12 |
|---|---|---|
| Prudent | 3 éditeurs, 50 entreprises à 20 000 FCFA, 0 groupe | 1 M FCFA (≈ 1 500 €) |
| Réaliste | 10 éditeurs, 200 entreprises à 20 000 FCFA, 2 groupes à 500 $ | ≈ 4,6 M FCFA (≈ 7 000 €) |
| Ambitieux | 25 éditeurs, 800 entreprises, 8 groupes, 3 pays | ≈ 18 M FCFA (≈ 27 000 €) |

Cohérent avec la 1re étude (réaliste ≈ 6 M FCFA, qui ajoutait des revenus de mise en place).

## M2 — P12 : production comptable outillée pour cabinets français

- **Offre :** une équipe comptable au Bénin, francophone et au même fuseau horaire que la France (UTC+1, une heure de décalage en été), outillée par l'IA (lecture des pièces, pré-imputation, contrôles). Elle est facturée au dossier ou à l'équivalent temps plein.
- **Prix :** 1 800 € par mois et par équivalent temps plein, ou un forfait par dossier.
- **Coûts :** salaire chargé et encadrement d'environ 700 €/mois par comptable ; recrutement, formation, logiciels du client, conformité RGPD (clauses contractuelles types pour les transferts hors UE).

| Scénario | Hypothèses | MRR au mois 12 | Marge brute |
|---|---|---|---|
| Prudent | 2 cabinets, 2 ETP | 3 600 € | ≈ 60 % |
| Réaliste | 6 cabinets, 8 ETP | 14 400 € | ≈ 60 % |
| Ambitieux | 15 cabinets, 25 ETP | 45 000 € | ≈ 60–65 % avec l'outillage |

C'est une activité de service : les revenus arrivent vite et en euros, mais il n'y a pas de fossé défensif. La croissance est linéaire, au rythme des recrutements.

## M3 — P13 : capture des pièces pour cabinets OHADA

- **Offre :** collecte des pièces (photo, WhatsApp, PDF, relevés mobile money), proposition d'écritures SYSCOHADA, validation par le comptable, export vers le logiciel du cabinet.
- **Prix :** 50 000 FCFA par mois et par cabinet, plus un supplément au volume.
- **Coûts :** inférence LLM (réduite par le module multi-fournisseurs d'ai-agent), support.

| Scénario | Hypothèses | MRR au mois 12 |
|---|---|---|
| Prudent | 10 cabinets | 0,5 M FCFA (≈ 760 €) |
| Réaliste | 40 cabinets, 2 pays | 2 M FCFA (≈ 3 000 €) |
| Ambitieux | 120 cabinets, 3 pays | 6 M FCFA (≈ 9 100 €) |

En synergie avec M1 : les factures normalisées alimentent directement la comptabilité.

## M4 — P5 : back-office de conventionnement en marque blanche (États-Unis)

- **Offre :** des analystes au Bénin pour les sociétés américaines de credentialing (saisie CAQH, suivi des dossiers auprès des assureurs), qui gardent la relation client.
- **Prix :** 8–12 $ de l'heure par analyste, face à l'Inde et aux Philippines.
- **Coûts :** anglais professionnel, accord HIPAA (BAA), sécurité, fuseau horaire décalé.

| Scénario | Hypothèses | MRR au mois 12 |
|---|---|---|
| Prudent | 0 client (cycle de vente trop long) | 0 |
| Réaliste | 1 client, 3 analystes × 160 h × 10 $ | 4 800 $ |
| Ambitieux | 3 clients, 15 analystes | 24 000 $ |

Concurrence directe avec des BPO établis, sans avantage autre que le prix (critère exclu par le cahier des charges).

## M5 — P3 : traçabilité EUDR pour coopératives et exportateurs

- **Offre :** cartographie des parcelles, rattachement des lots aux parcelles, export vers le système d'information de l'UE (TRACES).
- **Prix :** 2 € par producteur et par an, plus la mise en place.
- **Coûts :** **terrain** (relevés GPS), formation des collecteurs, données satellite.

| Scénario | Hypothèses | Revenu annuel au mois 12 |
|---|---|---|
| Prudent | 1 coopérative de 2 000 producteurs | 4 000 €/an |
| Réaliste | 5 clients | ≈ 30 000 €/an (≈ 2 500 €/mois) |
| Ambitieux | 20 clients, dont un exportateur | ≈ 150 000 €/an |

Revenu saisonnier, prix tirés vers le bas, forte concurrence.

## Comparaison

| Modèle | MRR réaliste au mois 12 | Délai avant le 1er euro | Fossé défensif | Récurrent | Capital nécessaire |
|---|---|---|---|---|---|
| M1 (P2) | ≈ 7 000 € | 3–6 mois (agrément, intégration) | Moyen à fort (agréments, couverture) | Oui | Faible |
| M2 (P12) | ≈ 14 400 € | 1–2 mois | Faible | Oui (contrats) | Faible (salaires) |
| M3 (P13) | ≈ 3 000 € | 3 mois | Moyen | Oui | Faible |
| M4 (P5) | ≈ 4 800 $ | 6 mois ou plus | Faible | Oui | Moyen (conformité) |
| M5 (P3) | ≈ 2 500 € | 2–6 mois | Faible | Saisonnier | Moyen (terrain) |

**Lecture :** M2 rapporte le plus vite, M1 construit la meilleure position à 3 ans, M3 prolonge M1. M2 peut **financer** M1 et M3 pendant leur validation. Ce n'est pas une obligation, à décider après validation.
