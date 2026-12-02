# 09 — Adéquation avec Zero To One

## Ce que Zero To One a réellement (constaté)

| Actif | Constat |
|---|---|
| Compétence full-stack (NestJS, Next.js, intégrations d'API) | Démontrée : AGOOJIYÉ, ai-agent |
| ai-agent (npm `zero-to-one-ai` 1.0.3) | CLI fonctionnelle en mode interactif, mais pas en mode tube ni en mode sans interface. Module LLM multi-fournisseurs avec rotation des clés |
| Localisation : Bénin, francophone, UTC+1 | Accès direct aux DGI et aux cabinets d'Afrique de l'Ouest ; même fuseau horaire que la France |
| Réseau | Local (AGOOJIYÉ, cabinets). **Pas de réseau constaté aux États-Unis ni en Europe** |
| Capital | Non évalué ici. On suppose une petite équipe autofinancée [Hypothèse] |

## Adéquation par opportunité

| # | Compétences | Accès au marché | ai-agent utile ? | Adéquation |
|---|---|---|---|---|
| P2 | Fortes (API, intégrations) | Fort (local) | Accessoire : lecture de factures papier, support | **Forte** |
| P12 | Moyennes : il faut recruter des comptables et les encadrer | Moyen : vente à distance en France | **Oui** : lecture des pièces, pré-imputation, à bas coût d'inférence | **Bonne**, si un associé ou un responsable de production a le profil comptable |
| P13 | Fortes | Fort | **Oui**, au cœur du produit | **Forte** |
| P5 | Faibles (santé US, HIPAA) | Faible | Faible | **Faible** |
| P3 | Moyennes (carto, mobile) | Moyen (terrain) | Faible | **Moyenne à faible** |

## ai-agent : rester indépendant

L'étude ne justifie pas de faire d'ai-agent le produit, et confirme l'orientation de la 1re étude ([07](../market-research/07-AI-AGENT-STRATEGY.md)) :

1. ai-agent reste un **projet open source indépendant**, vitrine de crédibilité, maintenu au minimum (1.1.0 : correctifs).
2. Son **module LLM** est la seule brique réutilisée, comme bibliothèque interne, par P12 et P13. Il réduit le coût de lecture des pièces.
3. L'IA n'intervient **jamais** dans l'émission d'une facture normalisée (P2), qui doit rester déterministe.

## Ce qui manque à Zero To One pour les 3 recommandations

| Besoin | Pour | Comment le combler |
|---|---|---|
| Compétence comptable (expert-comptable ou responsable de production) | P12, P13 | Associé, ou conseiller rémunéré |
| Procédure d'agrément auprès des DGI | P2 | Démarche écrite (plan de validation) |
| Contrats de traitement de données conformes au RGPD | P12 | Modèle de contrat, avec clauses contractuelles types |
| Premiers clients en France | P12 | Prospection directe (voir [10](10-VALIDATION-PLAN.md)) |

## Risque de dispersion

Mener trois validations en parallèle est risqué pour une petite équipe. Ordre recommandé :
- **P2** d'abord, déjà préparé par la 1re étude ;
- **P12** en parallèle, parce qu'il demande surtout de la prospection et peu de développement ;
- **P13** seulement après les premiers pilotes de P2.
