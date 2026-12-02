# 00 — Synthèse exécutive

> Recherche menée le 2 décembre 2026 (recherche web documentaire, sans entretien client).
> Niveau de preuve : sources secondaires, souvent éditeurs ou blogs spécialisés. Aucun chiffre n'a été inventé ; les estimations sont marquées **[Hypothèse]**. Les sources sont dans [09-SOURCES.md](09-SOURCES.md).

## La question

> Quel problème réel, mal résolu, pouvons-nous résoudre avec l'IA et notre expertise technique, avec des revenus récurrents et un potentiel d'échelle, quel que soit le pays ?

## Ce que la recherche a montré

1. **Le meilleur problème trouvé n'est pas un problème d'IA, c'est un problème d'obligation légale.** La facturation électronique certifiée par l'administration fiscale devient obligatoire, pays par pays, en Afrique francophone :
   - Bénin : e-MECeF depuis 2020-2021 ;
   - Côte d'Ivoire : FNE, obligatoire depuis juin 2025 pour tous les régimes, micro-entreprises comprises ;
   - Sénégal : loi de finances 2025 ;
   - Burkina Faso : phase 1 au 1er juillet 2026 ;
   - RDC : fin du moratoire en 2026 ;
   - Togo et Cameroun : lois de finances 2026 ;
   - Niger : SECeF.

   Chaque pays a son propre système, son API, ses règles d'authentification et ses sanctions. En RDC, l'amende vaut 5 fois la TVA non facturée, avec un minimum de 10 millions de francs congolais par facture.
2. **Des gens paient déjà pour résoudre ce problème.** C'est le niveau 4 de l'échelle de preuve : un achat effectif.
   - Des modules Odoo e-MECeF pour le Bénin se vendent entre 138 $ et 379 $, et un module de caisse FNE pour la Côte d'Ivoire à 217 $.
   - Sage a lancé une offre FNE, et un partenaire SAP vend la conformité FNE.
   - Edicom facture ce type de projet à des tarifs de grande entreprise : exemple en Amérique latine, 10 000 € de mise en place et contrat d'un an minimum.
   - Au moins 4 bibliothèques open source e-MECeF existent (npm, Packagist). Des développeurs ont donc dû faire l'intégration eux-mêmes, et chacun la refait de son côté.
3. **Les leaders mondiaux couvrent mal cette zone.** Selon la documentation Zuora, le Bénin, la Côte d'Ivoire et le Sénégal ne sont pas pré-intégrés chez Avalara ni chez Sovos. Il faut y créer des modèles de facture sur mesure. La couverture africaine de Fonoa n'est pas confirmée. Aucun acteur ne propose **une seule API** pour toute l'Afrique francophone aux éditeurs de logiciels, aux logiciels de caisse et aux intégrateurs locaux.
4. **Le modèle économique existe déjà ailleurs.** fiskaly (Europe) et Fonoa (mondial) vendent une couche de conformité fiscale aux logiciels de caisse, ERP et plateformes, et sont payés à l'usage. En Pologne, la plupart des éditeurs de caisse et d'ERP choisissent un partenaire de conformité plutôt que de développer l'intégration eux-mêmes.
5. **Mon hypothèse précédente (assistant WhatsApp IA pour PME) est rejetée.** Meta déploie mondialement, depuis juin 2026, son propre agent IA dans WhatsApp Business, d'abord gratuitement puis dans un abonnement payant. Lutter contre le propriétaire de la plateforme sur sa propre plateforme est une mauvaise position.
6. **Les meilleures niches internationales ont une bonne disposition à payer, mais sont saturées et difficiles à atteindre depuis le Bénin.** Il s'agit de la réception d'appels par IA pour les artisans américains, de la vérification d'assurance dentaire et de la gestion des refus de remboursement médicaux. Ces marchés comptent des dizaines d'acteurs financés, et la santé impose la conformité HIPAA et des clients qui exigent la confiance. Notre avantage y serait seulement le prix, ce que le cahier des charges exclut.
7. **ai-agent n'est pas le produit.** C'est un actif de crédibilité (open source, publié sur npm) et une brique technique réutilisable : un client LLM multi-fournisseurs avec rotation des clés. Il peut servir à lire des factures et des pièces pour les convertir au format normalisé, et à automatiser le support. Il ne justifie pas à lui seul une entreprise.

## Recommandation

| Rang | Opportunité | Score pondéré /10 |
|---|---|---|
| **1 (principale)** | **Couche de conformité « facture normalisée » multi-pays pour l'Afrique francophone.** Une API et des connecteurs vendus aux éditeurs de logiciels, aux caisses, aux intégrateurs Odoo et Sage et à l'e-commerce, puis aux multinationales et aux plateformes mondiales en partenariat | **8,0** |
| 2 (alternative) | Distribution de cette conformité par les plateformes mondiales et les multinationales (connecteurs en marque blanche, revenus en USD ou EUR). C'est le canal international de l'opportunité 1 | 6,75 |
| 3 (alternative) | Automatisation de la collecte et de la saisie des pièces pour les cabinets comptables SYSCOHADA. C'est le prolongement naturel, puisque les factures normalisées alimentent la comptabilité | 6,55 |

Le classement des 16 pistes étudiées est dans [05-OPPORTUNITY-SCORING.md](05-OPPORTUNITY-SCORING.md).

## Décision : **VALIDATE**

Ne pas développer de produit avant d'avoir obtenu, en 6 à 8 semaines, les preuves suivantes (détail dans [08-VALIDATION-PLAN.md](08-VALIDATION-PLAN.md)) :

1. **Au moins 3 éditeurs de logiciels ou intégrateurs** (Odoo, Sage, logiciels de caisse, e-commerce) au Bénin, en Côte d'Ivoire ou au Sénégal qui **signent un pilote payant ou versent un acompte** pour une API e-MECeF + FNE. Une lettre d'intérêt sans paiement ne compte pas.
2. **La procédure d'agrément ou de certification confirmée par écrit** auprès de la DGI du Bénin et de la DGI de Côte d'Ivoire (SFE, solution certifiée) : délais, coûts, conditions. Si l'agrément est impossible pour un tiers, l'opportunité change de nature.
3. **Une conversation qualifiée** avec au moins une plateforme mondiale (Edicom, Fonoa, Avalara, Sovos, Zuora ou un partenaire SAP) ou une multinationale implantée dans 2 pays de la zone ou plus, sur un connecteur sous-traité.
4. **Un coût unitaire vérifié** sur l'API sandbox e-MECeF : temps d'intégration, stabilité, volume.

Si aucune de ces preuves n'est obtenue au bout de 8 semaines, on abandonne cette piste et on teste l'alternative n°3, celle des cabinets comptables.

## Décision finale : les 12 questions sur l'opportunité principale

1. **Quel problème résolvons-nous ?** Émettre des factures et reçus validés par l'administration fiscale de chaque pays (e-MECeF, FNE, MECeF, SECeF…) depuis n'importe quel logiciel de caisse, ERP ou e-commerce, et rester conforme quand les règles changent. Un seul branchement remplace un branchement par pays.
2. **Qui rencontre ce problème ?** Les entreprises soumises à la facture normalisée, aujourd'hui les assujetties à la TVA, de plus en plus petites au fil des phases. Mais surtout **les éditeurs de logiciels et intégrateurs** qui doivent les rendre conformes, et les groupes présents dans plusieurs pays.
3. **Qui décide d'acheter ?** Le dirigeant ou le directeur technique de l'éditeur ou de l'intégrateur. Pour les groupes, la direction financière et fiscale.
4. **Pourquoi les solutions actuelles sont-elles insuffisantes ?** Les portails des DGI sont gratuits mais manuels. Les modules Odoo couvrent un seul pays et une seule plateforme, sans engagement de maintenance. Edicom et SAP ne servent que les grands comptes. Avalara et Sovos ne sont pas pré-intégrés dans la zone.
5. **Qu'est-ce qui prouve que des clients peuvent payer ?** L'obligation légale avec sanctions, des modules vendus (138 à 379 $), des offres payantes de Sage, d'un partenaire SAP et d'Edicom, et au moins 4 bibliothèques open source qui montrent que les développeurs ont dû faire l'intégration eux-mêmes. Ce qui **n'est pas prouvé** : le paiement d'un abonnement récurrent pour une API multi-pays.
6. **Combien pourraient-ils payer ?** [Hypothèse] 10 000 à 50 000 FCFA par mois et par entreprise connectée via un éditeur, ou 5 à 20 FCFA par facture. Pour les multinationales et plateformes : 200 à 1 000 $ par mois, par pays et par entité.
7. **Comment trouver les 10 premiers clients ?** Par les auteurs des modules Odoo et des bibliothèques e-MECeF et FNE, les partenaires Odoo et Sage des 3 pays, les éditeurs de caisse, les cabinets comptables prescripteurs et le réseau AGOOJIYÉ (voir [08](08-VALIDATION-PLAN.md)).
8. **Quel est le MVP minimal ?** Une API REST avec **un seul pays** (le Bénin) : émettre, confirmer et annuler une facture, gérer les avoirs, avec une file d'attente en cas de panne de la DGI et un journal d'audit. Plus **un** connecteur de démonstration (Odoo ou WooCommerce). Rien d'autre tant que 3 pilotes ne sont pas payés.
9. **Que faut-il absolument éviter de construire ?** Une appli de facturation pour TPE (concurrencée par le portail gratuit de la DGI), un assistant WhatsApp, de l'IA dans l'émission des factures (qui doit rester déterministe), un tableau de bord avant les clients, plusieurs pays avant d'avoir des pilotes.
10. **Comment ai-agent nous donne-t-il un avantage ?** Indirectement. Son module LLM multi-fournisseurs à faible coût sert à lire les factures papier ou PDF pour les convertir au format normalisé, et à alimenter le support. Le projet reste aussi une vitrine open source. Ce n'est pas le cœur du produit.
11. **Quel avantage concurrentiel dans trois ans ?** La couverture de 6 à 8 pays avec les agréments obtenus, la maintenance des changements réglementaires, et un réseau d'éditeurs et d'intégrateurs qui distribuent l'API. S'y ajoute la position de partenaire local des plateformes mondiales, qui permettrait de vendre les données de facturation vers la comptabilité (alternative O8) et l'analyse de TVA.
12. **Quel objectif commercial à 12 mois ?** [Hypothèse] Scénario réaliste : 10 éditeurs ou intégrateurs, environ 200 entreprises connectées et 2 multinationales, soit **environ 6 M FCFA (environ 10 000 $) de revenu mensuel récurrent au mois 12**. Scénario prudent : environ 1 M FCFA. Voir [06](06-BUSINESS-MODELS.md).

**Décision : VALIDATE.** Les preuves à obtenir avant de développer sont listées plus haut et détaillées dans [08-VALIDATION-PLAN.md](08-VALIDATION-PLAN.md).

## Limites de cette étude

- Recherche uniquement documentaire, menée en une journée. **Aucun entretien client.** La plupart des sources sont des éditeurs ou des blogs spécialisés : les tarifs et volumes sont des ordres de grandeur.
- Certaines pages n'ont été lues qu'à travers des extraits de résultats de recherche (voir [09](09-SOURCES.md)).
- Les notes de la matrice relèvent du jugement. Le classement de tête résiste à un changement des poids (voir [05](05-OPPORTUNITY-SCORING.md)).
