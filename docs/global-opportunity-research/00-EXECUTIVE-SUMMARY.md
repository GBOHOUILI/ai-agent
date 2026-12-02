# 00 — Synthèse exécutive : recherche mondiale d'opportunités

> Recherche documentaire du 2 décembre 2026, **sans entretien client**. Légende : **[Fait]** sourcé ; **[Non vérifié]** source unique ou intéressée ; **[Hypothèse]** estimation. Sources : [11](11-SOURCES.md). La 1re étude (`docs/market-research/`) reste intacte. Celle-ci l'élargit à tous les secteurs et toutes les zones, avec une grille centrée sur la disposition à payer.

## Ce que dit l'étude, en 6 points

1. **22 problèmes étudiés dans une vingtaine de secteurs** (fiche à 9 questions : [02](02-PROBLEM-DISCOVERY.md)). Les plus payants sont américains : conventionnement des praticiens, assurance dentaire, SOC 2, réception d'appels. Mais ces marchés sont saturés et inaccessibles depuis le Bénin.
2. **La réglementation crée la demande la plus solide.** C'est le cas pour la facture normalisée, l'EUDR, le CBAM et le SOC 2. À l'inverse, une obligation peu appliquée ne fait pas payer : EAA, TVA numérique en Afrique.
3. **La fiscalité internationale est un marché encombré en Europe et en Amérique du Nord.** Avalara, Sovos, Vertex, Stripe Tax, Anrok, Numeral, Quaderno, Marosa et hellotax s'y partagent les clients. Elle est **mal couverte en Afrique**, où aucun outil ne déclare, mais la demande y est faible tant que l'application reste molle ([03](03-CROSS-BORDER-TAX-RESEARCH.md)).
4. **Le meilleur problème reste celui de la 1re étude** : les factures normalisées multi-pays en Afrique francophone (P2, 7,50/10). Il reste premier même quand on retire le critère d'accessibilité ou qu'on augmente le poids de la disposition à payer ([07](07-OPPORTUNITY-SCORING.md)).
5. **Une nouvelle piste ressort** : la production comptable outillée pour les cabinets français (P12, 6,85). La dépense d'externalisation est réelle (Madagascar, Tunisie, Maroc), et le Bénin partage la langue et le fuseau horaire. Mais **ni la pénurie en France ni les prix de marché n'ont été chiffrés** par une source.
6. **ai-agent reste indépendant.** Seul son module LLM sert, comme bibliothèque interne, pour P12 et P13 ([09](09-ZERO-TO-ONE-STRATEGIC-FIT.md)).

## Les 20+ problèmes et le classement

| Rang | # | Problème | Score /10 |
|---|---|---|---|
| 1 | P2 | Factures normalisées multi-pays, Afrique francophone | **7,50** |
| 2 | P12 | Production comptable outillée pour cabinets français | **6,85** |
| 3 | P13 | Saisie des pièces, cabinets OHADA | **6,55** |
| 4 | P5 | Conventionnement des praticiens (États-Unis) | 6,45 |
| 5 | P3 | Traçabilité EUDR | 6,35 |
| 6 | P19 | Vérification d'assurance dentaire (États-Unis) | 6,35 |
| 7 | P1 | Déclarations de TVA numérique en Afrique | 6,10 |
| 8 | P6 | SOC 2 pour petits SaaS | 6,10 |
| 9 | P16 | Déclarations TVA multi-pays UE | 6,10 |
| 10 | P20 | Réception d'appels par IA (artisans, États-Unis) | 6,05 |

Ensuite viennent, dans l'ordre :

| # | Problème | Score /10 |
|---|---|---|
| P4 | CBAM | 6,00 |
| P7 | Contestations de paiement | 5,85 |
| P14 | Vendeurs africains sans Stripe | 5,80 |
| P22 | Facture électronique des PME françaises | 5,60 |
| P8 | Attestations d'assurance des sous-traitants (BTP) | 5,45 |
| P9 | Conformité des petites flottes de camions | 5,30 |
| P17 | Lacunes fiscales de Shopify | 5,30 |
| P10 | EAA | 5,20 |
| P11 | Transparence salariale | 5,00 |
| P15 | Coût total à l'arrivée vers l'Afrique | 4,90 |
| P21 | Retenues à la source | 4,90 |
| P18 | Formations en ligne | 4,65 |

**Top 5 :** P2, P12, P13, P5, P3. Modèles économiques et scénarios : [08](08-BUSINESS-MODELS.md).

## Les 3 opportunités recommandées

### 1. API « facture normalisée » multi-pays (P2) — opportunité principale

- **Problème exact :** émettre des factures validées par l'administration fiscale de chaque pays (e-MECeF, FNE, MECeF, SECeF…) depuis n'importe quel logiciel, avec un seul branchement.
- **Client :** éditeurs de caisse, ERP et e-commerce ; intégrateurs Odoo et Sage ; groupes présents dans plusieurs pays.
- **Décideur :** CTO ou dirigeant de l'éditeur ; DAF du groupe.
- **Preuve de disposition à payer :** modules Odoo à 138–379 $, offre FNE de Sage, Edicom à 10 000 € de mise en place ; sanctions légales [Fait]. **Non prouvé :** le paiement récurrent d'une API.
- **Concurrents :** portails DGI, modules Odoo, Sage, partenaires SAP, Edicom ; Avalara et Sovos non pré-intégrés.
- **Manque :** aucune API multi-pays.
- **Produit :** API REST pour un seul pays (Bénin) : émettre, confirmer, annuler, avoirs, file d'attente en cas de panne, journal d'audit. Plus un connecteur de démonstration.
- **Modèle :** abonnement par entreprise connectée, facturé à l'éditeur. MRR réaliste au mois 12 ≈ 7 000 € [Hypothèse].
- **10 premiers clients ou canaux :**
  1. Les auteurs des modules Odoo e-MECeF et FNE ;
  2. les auteurs des bibliothèques open source ;
  3. les partenaires Odoo au Bénin ;
  4. les partenaires Odoo en Côte d'Ivoire ;
  5. les partenaires Sage ;
  6. les éditeurs de caisse de la restauration ;
  7. les éditeurs de caisse de la distribution ;
  8. les agences e-commerce ;
  9. les cabinets comptables prescripteurs ;
  10. AGOOJIYÉ.
- **Validation :** 8 semaines ; DGI, sandbox, 15 entretiens, 3 pilotes payants.

### 2. Production comptable outillée pour cabinets français (P12) — revenus rapides en euros

- **Problème exact :** des cabinets de 5 à 50 personnes manquent de capacité de production (saisie, rapprochements, révision de premier niveau) et refusent ou retardent des missions.
- **Client :** cabinets d'expertise comptable en France et en Belgique.
- **Décideur :** associé.
- **Preuve de disposition à payer :** un marché offshore existe (Madagascar, Tunisie, Maroc ; Deloitte et Forvis Mazars le proposent) [Fait]. **Non prouvé :** les prix, et la pénurie en France.
- **Concurrents :** prestataires malgaches, tunisiens et marocains ; outils de pré-comptabilité (Dext).
- **Manque supposé :** qualité et stabilité des équipes ; une production outillée par l'IA, facturée au dossier [Hypothèse].
- **Produit :** d'abord un service (une équipe au Bénin). L'outillage interne utilise le module LLM d'ai-agent pour la lecture des pièces et la pré-imputation.
- **Modèle :** prix par équivalent temps plein ou par dossier. MRR réaliste au mois 12 ≈ 14 400 €, marge brute d'environ 60 % [Hypothèse].
- **10 premiers clients ou canaux :**
  1. L'annuaire de l'Ordre des experts-comptables ;
  2. LinkedIn (associés de cabinets de 5 à 50 personnes) ;
  3. les groupements de cabinets ;
  4. le congrès annuel de l'Ordre ;
  5. Malt (dans le sens inverse : cabinets clients) ;
  6. les éditeurs comptables (programmes partenaires) ;
  7. la diaspora béninoise expert-comptable en France ;
  8. les cabinets belges francophones ;
  9. les recommandations des premiers clients ;
  10. les forums et communautés de la profession.
- **Validation :** 8 semaines ; 20 entretiens, 3 dossiers tests payants, marge brute mesurée d'au moins 50 %.

### 3. Capture des pièces pour cabinets OHADA (P13) — prolongement de P2

- **Problème exact :** des pièces papier, WhatsApp et mobile money à saisir à la main dans le plan SYSCOHADA.
- **Client et décideur :** cabinets comptables au Bénin et en Côte d'Ivoire ; l'expert-comptable associé.
- **Preuve de disposition à payer :** niveau 3 seulement (logiciels locaux sur mesure [Non vérifié]). **C'est la plus faible des trois.**
- **Concurrents :** saisie manuelle, logiciels locaux, Dext (pas adapté à l'OHADA).
- **Manque :** capture adaptée au SYSCOHADA et au mobile money, branchée sur les factures normalisées.
- **Produit :** collecte des pièces, proposition d'écritures, validation humaine, export.
- **Modèle :** abonnement par cabinet. MRR réaliste au mois 12 ≈ 2 M FCFA (≈ 3 000 €) [Hypothèse].
- **10 premiers clients ou canaux :**
  1. L'Ordre au Bénin ;
  2. l'Ordre en Côte d'Ivoire ;
  3. le réseau Zero To One ;
  4. les cabinets rencontrés pendant la validation de P2 ;
  5. les écoles de comptabilité (anciens élèves) ;
  6. les éditeurs de logiciels comptables locaux, comme partenaires ;
  7. les associations de PME ;
  8. AGOOJIYÉ ;
  9. les groupes WhatsApp professionnels ;
  10. les formations des Ordres.
- **Validation :** 10 entretiens, test manuel sur 2 cabinets, 3 abonnements payés.

## Pourquoi les autres sont moins intéressants

| Problème | Raison principale |
|---|---|
| P5, P19, P20, P9, P8 (États-Unis) | Très bonne disposition à payer, mais saturés et inaccessibles. Seule voie : la marge de sous-traitance, en concurrence sur le prix avec l'Inde et les Philippines |
| P3 EUDR | Concurrence dense, coûts contestés entre exportateurs et acheteurs, l'essentiel est du travail de terrain, échéance dans 4 semaines |
| P6, P16, P7, P17, P22 | Problème réel et payant, mais des dizaines d'acteurs financés |
| P1 TVA numérique en Afrique | Pas de solution, mais pas d'urgence non plus : application faible. À reconsidérer si les DGI durcissent les contrôles |
| P4 CBAM | Payant, mais clients européens, asiatiques et turcs hors de portée |
| P10, P11 | Obligations encore peu appliquées ou reportées |
| P14 | Exige des licences de paiement |
| P15, P18, P21 | Pas de dépense réelle constatée, ou métier de conseil |

## Risques

**Commerciaux**
- P2 : les éditeurs refusent l'abonnement, ou Odoo et Sage intègrent nativement tous les pays.
- P12 : guerre des prix avec Madagascar ; dépendance à quelques cabinets ; fort roulement du personnel.
- P13 : budgets faibles, adoption lente.
- Dispersion de l'équipe entre trois validations.

**Réglementaires**
- P2 : agrément impossible pour un tiers, ou changements de spécification des DGI sans préavis.
- P12 : RGPD (transferts hors UE, clauses contractuelles types) ; secret professionnel des experts-comptables ; responsabilité en cas d'erreur.
- P13 : protection des données au Bénin et en Côte d'Ivoire.
- Tous : les règles fiscales citées ici doivent être confirmées par un fiscaliste avant toute offre.

## Méthode de validation

Voir [10](10-VALIDATION-PLAN.md). En résumé :
- 8 semaines, sans développement produit ;
- budget d'environ 1 000 à 2 200 € [Hypothèse] ;
- seul de l'argent versé compte (acompte, dossier test payé) ;
- critères de BUILD et d'abandon fixés à l'avance pour chaque opportunité ;
- ordre : P2 et P12 en parallèle, puis P13.

## Décision : **VALIDATE**

Pas de BUILD : aucune des trois opportunités n'a de preuve de **paiement récurrent** à ce stade. Pas d'ABANDON : P2 et P12 ont une dépense réelle prouvée et un marché encore ouvert.

Les critères de décision BUILD ou ABANDON, par opportunité, sont fixés dans [10](10-VALIDATION-PLAN.md) pour la fin de la semaine 8.

## Limites de l'étude

- Recherche documentaire menée en une journée, souvent à travers des extraits de résultats.
- Nombreuses sources d'éditeurs intéressés.
- Immobilier, tourisme et assurance **non approfondis**.
- Textes de loi non lus directement.
- Les notes relèvent du jugement, mais le classement de tête résiste aux tests de sensibilité.
