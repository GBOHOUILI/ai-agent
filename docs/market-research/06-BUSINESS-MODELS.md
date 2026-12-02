# 06 — Modèles économiques (5 meilleures pistes)

> **Tous les chiffres de ce document sont des hypothèses de travail**, pas des données. Ils servent à fixer des ordres de grandeur, à vérifier lors de la validation ([08](08-VALIDATION-PLAN.md)).
> Conversion : 1 € = 655,957 FCFA (parité fixe). Pour le dollar, on prend un ordre de grandeur de 1 $ ≈ 600 FCFA [Hypothèse].

## O1 — API + connecteurs « facture normalisée » multi-pays (piste principale)

| Élément | Hypothèse |
|---|---|
| Client cible | Éditeurs de logiciels de gestion et de caisse, intégrateurs Odoo, Sage et Dolibarr, e-commerce (WooCommerce, Shopify, plateformes locales), agrégateurs de paiement |
| Décideur qui paie | Dirigeant ou directeur technique de l'éditeur ; il refacture la conformité à ses clients |
| Problème résolu | Une seule intégration au lieu d'une par pays ; maintenance des changements de règles ; avoirs, pannes, mises en file d'attente, archives |
| Proposition de valeur | « Branchez-vous une fois, vous êtes conformes au Bénin, en Côte d'Ivoire et au Sénégal, puis partout où les DGI suivent » |
| Distribution | Vente directe aux 20 à 50 premiers éditeurs et intégrateurs ; connecteurs Odoo et WooCommerce comme vitrine ; partenariats avec des cabinets comptables |
| Mise en place | 150 000 à 500 000 FCFA par éditeur (accompagnement, recette en sandbox) |
| Prix récurrent | 10 000 à 50 000 FCFA par mois **et par entreprise connectée**, ou forfait éditeur + 5 à 20 FCFA par facture au-delà |
| Coûts techniques | Hébergement + base de données : 50 à 150 € par mois au début ; surveillance ; archivage légal |
| Coût d'acquisition | Faible à moyen : vente directe, démonstrations, réseau. Le temps du fondateur est le principal coût |
| Marge brute | Élevée (> 80 %) une fois l'intégration construite ; le coût réel est la **maintenance réglementaire** |
| Montée en gamme | Nouveaux pays ; archivage ; tableaux de bord TVA ; lecture IA de documents pour les éditeurs (conversion de factures papier) ; données agrégées (anonymisées, sous réserve juridique) |

**Scénarios à 12 mois**

| Scénario | Hypothèses | Revenu mensuel récurrent au mois 12 |
|---|---|---|
| Prudent | 5 éditeurs ou intégrateurs, 50 entreprises connectées × 20 000 FCFA | ≈ 1,0 M FCFA (≈ 1 700 $) |
| Réaliste | 10 éditeurs, 200 entreprises × 25 000 FCFA + 2 multinationales (3 entités × 300 $) | ≈ 5 M + 1,1 M ≈ **6 M FCFA (≈ 10 000 $)** |
| Ambitieux | 25 éditeurs, 800 entreprises × 25 000 FCFA + 1 contrat de plateforme mondiale (2 000 $/mois) | ≈ 20 M + 1,2 M ≈ 21 M FCFA (≈ 35 000 $) |

## O3 — Connecteurs en marque blanche pour plateformes mondiales et multinationales

| Élément | Hypothèse |
|---|---|
| Client | Edicom, Fonoa, Avalara, Sovos, Zuora, partenaires SAP ; directions financières de multinationales présentes dans plusieurs pays de la zone |
| Décideur | Responsable des partenariats pays ; directeur fiscal ou financier du groupe |
| Modèle | Frais de construction du connecteur (5 000 à 20 000 $ par pays) + maintenance mensuelle (500 à 2 000 $ par pays) ou partage de revenus |
| Avantage | Revenus en dollars ou en euros, peu de clients, contrats plus longs |
| Risque | Cycles de vente longs, dépendance à un partenaire, exigences de sécurité (SOC 2, ISO 27001) |
| Scénarios à 12 mois | Prudent : 0 contrat (cycle trop long) · Réaliste : 1 contrat ≈ 1 000–2 000 $/mois · Ambitieux : 2 contrats + 2 multinationales ≈ 6 000 $/mois |

C'est le **canal international** de O1 : la même technologie, vendue en devises fortes.

## O8 — Collecte des pièces et saisie IA SYSCOHADA pour cabinets comptables

| Élément | Hypothèse |
|---|---|
| Client | Cabinets d'expertise comptable et comptables indépendants (Bénin, Côte d'Ivoire, Sénégal) |
| Décideur | Associé du cabinet |
| Valeur | Les clients envoient leurs pièces (photo, WhatsApp, e-mail). L'IA les lit et propose les écritures SYSCOHADA, rapprochées avec les factures normalisées et le mobile money |
| Prix | 30 000 à 150 000 FCFA par mois et par cabinet, selon le nombre de dossiers |
| Coût technique | Appels aux modèles d'IA (ai-agent : rotation de fournisseurs, offres gratuites) ; stockage |
| Scénarios à 12 mois | Prudent : 5 cabinets ≈ 0,3 M FCFA · Réaliste : 20 ≈ 1,5 M FCFA · Ambitieux : 60 ≈ 5 M FCFA |
| Synergie | Les factures normalisées de O1 alimentent directement la comptabilité. Les cabinets sont aussi **prescripteurs** de O1 |

## O4 — Rapprochement mobile money ↔ factures et comptabilité

| Élément | Hypothèse |
|---|---|
| Client | E-commerce, écoles, distributeurs qui encaissent sur plusieurs portefeuilles |
| Décideur | Gérant ou responsable financier |
| Prix | 15 000 à 75 000 FCFA par mois |
| Scénarios à 12 mois | Prudent : 10 clients ≈ 0,3 M FCFA · Réaliste : 40 ≈ 1,5 M FCFA · Ambitieux : 120 ≈ 5 M FCFA |
| Remarque | Plus fort comme **fonctionnalité de O1 ou de O8** que comme produit autonome : la disposition à payer n'est attestée que par une source intéressée |

## O10 — Réceptionniste IA pour artisans aux États-Unis (pour comparaison)

| Élément | Hypothèse |
|---|---|
| Client | Plombiers et chauffagistes, 1 à 20 techniciens |
| Prix du marché | 49 à 449 $/mois [Fait] |
| Coût d'acquisition | Élevé : publicité payante, essais gratuits, concurrence de dizaines d'acteurs financés |
| Coûts techniques | Voix (téléphonie + synthèse vocale + modèle d'IA) : significatifs à la minute |
| Scénarios à 12 mois | Prudent : 10 clients × 99 $ ≈ 1 000 $ · Réaliste : 40 × 149 $ ≈ 6 000 $ · Ambitieux : 150 × 149 $ ≈ 22 000 $ |
| Pourquoi pas | Le scénario réaliste suppose d'acquérir 40 clients américains depuis le Bénin, sans avantage particulier, face à des concurrents qui dépensent davantage en publicité. Le **risque d'exécution** est bien plus élevé que pour O1 pour un revenu comparable |

## Lecture croisée

- **O1 et O10 ont des revenus comparables dans le scénario réaliste (≈ 10 000 $ contre 6 000 $)**, mais O1 a un client **obligé** de se conformer, une acquisition par le réseau et un avantage défendable (spécialisation régionale, agréments). O10 n'a rien de tout cela.
- **O1 + O3 + O8 forment un ensemble cohérent** autour de la donnée de facturation et de comptabilité en Afrique francophone. Ce n'est pas une collection de produits sans lien.
