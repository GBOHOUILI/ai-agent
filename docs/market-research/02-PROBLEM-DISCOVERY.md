# 02 — Inventaire des problèmes

> Niveaux de preuve : voir [01](01-MARKET-LANDSCAPE.md). Un problème intéressant n'est pas forcément un problème commercialement important. Pour trier, on s'appuie sur la colonne « Dépense déjà engagée ».

| # | Problème | Qui le subit | Fréquence | Coût du problème | Dépense déjà engagée pour le contourner | Niveau |
|---|---|---|---|---|---|---|
| P1 | **Émettre des factures et reçus validés par la DGI** (e-MECeF, FNE, MECeF…), relier caisse, ERP ou e-commerce à l'API de chaque pays, gérer les avoirs, l'authentification et les pannes | Entreprises soumises à la TVA, puis plus petites au fil des phases ; **éditeurs de logiciels** et intégrateurs | **Chaque vente** | Côte d'Ivoire : sans FNE, plus de déduction de TVA (depuis déc. 2025). RDC : amende = 5 × la TVA, minimum 10 M CDF par facture. Vignette FNE de 15 à 25 FCFA par facture [Fait] | Modules Odoo à 138–379 $ (Bénin), 217 $ (caisse CI) ; Sage, Edicom, partenaires SAP ; intégrations maison (au moins 4 bibliothèques open source) | **N4** |
| P2 | **Le même travail refait pays par pays.** Un éditeur ou une multinationale présent dans 3 pays intègre 3 systèmes différents, chacun avec ses changements de règles | Éditeurs régionaux, multinationales, plateformes mondiales | À chaque nouveau pays ou changement de règles | Edicom (Amérique latine) : 10 000 € de mise en place + contrat d'un an ; Nigeria : au moins 2 mois de projet [Fait] | Edicom, partenaires SAP | **N4** |
| P3 | **Rapprocher les paiements mobile money** avec les factures et la comptabilité : frais de 1 à 1,5 %, versements décalés, doublons, paiements sans référence | Commerçants, e-commerce, écoles | Quotidienne | 2 à 8 % du chiffre d'affaires mobile money mal rapproché, selon un seul éditeur [Non vérifié] | Tableurs, développements sur mesure (250 à 500 k FCFA annoncés) [Non vérifié] | N2–N3 |
| P4 | **Retards de paiement entre entreprises** : trésorerie, salaires, impôts | PME (98 % des entreprises formelles en CI) | Continue | Étude ivoirienne d'octobre 2026 : objectif de ramener les délais à 60 jours au plus ; le patronat demande des plafonds de 15 à 30 jours [Fait] | Affacturage (priorité de la BCEAO), recouvrement | N1–N2 (peu de dépense logicielle visible) |
| P5 | **Collecte des pièces et saisie SYSCOHADA** dans les cabinets comptables | Cabinets, services comptables | Mensuelle | 6 à 9 h par semaine passées à collecter les pièces selon un éditeur [Non vérifié] | Logiciels sur mesure de 7 à 20 M FCFA (éditeur local) [Non vérifié] ; Sage 100 OHADA à 50–150 €/mois | N4 |
| P6 | **Impayés de scolarité** et relances | Écoles privées | Saisonnière | Baisse de 30 % des impayés avec relances SMS et mobile money, selon un éditeur [Non vérifié] | Offres sur mesure de 4 à 20 M FCFA [Non vérifié] | N4 |
| P7 | **Appels manqués** chez les artisans américains | Plombiers, chauffagistes | Quotidienne | Jusqu'à 27 % d'appels manqués (Nextiva) ; environ 1 200 $ par appel manqué (Invoca) [Non vérifié] | Réceptionnistes IA à 25–450 $/mois, centres d'appels | N4 (saturé) |
| P8 | **Vérification d'assurance** en cabinet dentaire (États-Unis) | Cabinets dentaires | Chaque patient | 10 à 11 $ et 11 min par vérification manuelle (CAQH 2023) [Fait, cité par un éditeur] | Externalisation à 0,75–3 $ par vérification ; logiciels à 150–250 $/mois par cabinet | N4 (saturé, HIPAA) |
| P9 | **Refus de remboursement** (facturation médicale aux États-Unis) | Cabinets médicaux | Continue | 25 $ par dossier repris (MGMA) ; taux de refus de 10 à 15 % ; jusqu'à 65 % des refus jamais repris [Fait, cité] | Prestataires de facturation, logiciels RCM | N4 (saturé, HIPAA) |
| P10 | **Documents de fret** (confirmations de tarif, connaissements, factures) pour les courtiers américains | Courtiers, transporteurs | Chaque chargement | Passer de 15–20 min à 2 min par chargement selon un éditeur [Non vérifié] | Logiciels de transport (TMS) de 109 à 514 $/mois, Transflo | N4 (fonctionnalité intégrée aux TMS) |
| P11 | **Documents de dédouanement** chez les transitaires d'Afrique de l'Ouest | Transitaires, importateurs | Chaque dossier | Délais de 2,9 jours (douane béninoise) à 3–7 jours [Non vérifié] | Commissionnaires agréés, GUCE | N1–N2 |
| P12 | **Veille et réponse aux appels d'offres** | PME prestataires, ONG | Hebdomadaire | Non chiffré | Outils de 59 à 313 (devise non précisée)/mois ; consultants | N3 |
| P13 | **Répondre aux clients sur WhatsApp** | PME | Quotidienne | Non chiffré | **Meta propose désormais un agent IA natif** | N2, mais pris par la plateforme |
| P14 | **Outils de code IA** pour développeurs | Développeurs | Quotidienne | Faible | Claude Code, Codex, Gemini CLI (gratuit), Aider | N4, mais saturé et sans avantage pour nous |

## Problèmes spécifiques à l'Afrique que les logiciels internationaux ignorent

- **La facture normalisée par pays.** Avalara et Sovos n'ont pas de pré-intégration pour le Bénin, la Côte d'Ivoire et le Sénégal (selon Zuora). Les logiciels importés n'intègrent pas e-MECeF ou FNE d'origine, d'où des modules tiers vendus séparément.
- **Les paiements par plusieurs portefeuilles mobile money** (Wave, Orange, MTN, Moov), chacun avec ses frais et ses délais de versement.
- **Le plan SYSCOHADA**, que les logiciels importés gèrent mal (argument d'un éditeur local) [Non vérifié].

## Recoupements et contradictions

- **Dates de la FNE ivoirienne** : 1er juin 2025 selon la plupart des sources, 1er septembre 2025 selon Sage pour le déploiement par régime, avec une tolérance prolongée pour le papier. On retient que **l'obligation est en vigueur en 2026**.
- **Sénégal** : un auteur se contredit d'un article à l'autre (« pas d'obligation généralisée » puis « paliers en 2026 »). Il faut vérifier auprès de la DGID.
- **Bénin** : une source limite l'obligation aux assujettis à la TVA, une autre l'étend à l'IS, au BIC et à la TPS. Il faut vérifier auprès de la DGI.
