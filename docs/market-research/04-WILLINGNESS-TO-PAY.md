# 04 — Disposition à payer

> Échelle de preuve : **N1** problème reconnu · **N2** besoin exprimé · **N3** intention d'achat · **N4** preuve d'achat · **N5** opportunité de payer pour mieux.
> Une déclaration d'intérêt n'est jamais présentée comme une preuve d'achat.

## Tableau de synthèse

| Opportunité | Meilleure preuve trouvée | Niveau | Source |
|---|---|---|---|
| Conformité facture normalisée (Afrique francophone) | Modules Odoo **vendus** (138 $ et 379 $ au Bénin, 217 $ pour la caisse en CI) ; offres FNE de Sage et d'un partenaire SAP ; Edicom facturé sur devis (10 000 € de mise en place en Amérique latine) ; obligation légale avec sanctions | **N4** | apps.odoo.com ; Financial Afrik (déc. 2025) ; SAP Store ; SAP Store Edicom |
| Même chose, via des multinationales ou plateformes mondiales | Les clients d'Edicom et de Sovos paient pour la conformité multi-pays ; Zuora renvoie la zone à des modèles sur mesure | **N4** (pour la catégorie), N3 pour notre zone | rfp.wiki ; docs Zuora |
| Collecte et saisie pour cabinets comptables | Dext et Sage vendus en Europe ; sur mesure local de 7 à 20 M FCFA annoncé | N4 (Europe) / N3 (Afrique, non vérifié) | dext.com ; Kolonell |
| Rapprochement mobile money | Connecteurs sur mesure à 250–500 k FCFA (un seul éditeur) | N3 [Non vérifié] | Kolonell |
| Recouvrement B2B | Le patronat ivoirien réclame des plafonds ; la BCEAO pousse l'affacturage | N1–N2 | Koaci (oct. 2026) ; allAfrica (2023) |
| Gestion scolaire | Projets de 4 à 20 M FCFA + 180 à 450 k FCFA/mois (Bamako) | N4 [Non vérifié, source unique] | Kolonell |
| Réceptionniste IA (États-Unis) | Marché à 25–450 $/mois avec des dizaines d'éditeurs payés | N4 | Guides éditeurs |
| Vérification d'assurance dentaire | 0,75–3 $ par vérification ; 150–250 $/mois par cabinet | N4 | dentalbilling.com, RaftLabs |
| Refus médicaux | 25 $ par dossier repris ; logiciels RCM payés | N4 | MGMA cité |
| Agence d'automatisation (n8n) | Demande d'IA sur Upwork +109 % sur un an ; budgets IA +52 % | N4 (service) | Upwork (2026) |
| Assistant WhatsApp pour PME | ChatCash revendique 1 000 entreprises payantes [Non vérifié] ; Meta l'inclut dans un abonnement | N4, mais pris par Meta | TechCabal (2025) ; TechCrunch (juin 2026) |
| ai-agent (outil développeur) | Aucune | N1 | — |

## Analyse de l'opportunité principale

**Ce qui est prouvé (N4) :**
- Des entreprises et des intégrateurs **achètent** des connecteurs e-MECeF et FNE (Odoo App Store).
- Des grands comptes **paient** Edicom, Sage et des partenaires SAP pour la conformité dans la zone.
- L'obligation est **légale et sanctionnée** : perte de la déduction de TVA en Côte d'Ivoire, amende ×5 en RDC. C'est la forme la plus forte de disposition à payer, car le client n'a pas le choix de se conformer. Il choisit seulement comment.

**Ce qui n'est pas prouvé :**
- Qu'un éditeur paiera **un abonnement récurrent** (et pas un module acheté une fois) pour une API multi-pays. Les modules Odoo actuels sont des achats uniques : le modèle récurrent doit se justifier par la maintenance et les nouveaux pays.
- Le **volume** : on ignore le nombre d'entreprises concernées par pays.
- Que les plateformes mondiales **sous-traiteraient** plutôt que de construire elles-mêmes.

**Repère de prix** [Hypothèse, à tester] :
- Côté éditeur ou intégrateur : **10 000 à 50 000 FCFA par mois et par entreprise cliente connectée**, ou **5 à 20 FCFA par facture** au-delà d'un forfait. Pour comparer, la vignette FNE officielle coûte déjà 15 à 25 FCFA par facture : le client est habitué à un coût à la facture.
- Côté multinationale ou plateforme : **200 à 1 000 $ par mois, par pays et par entité**, plus des frais de mise en place. Repère : Edicom facture 10 000 € de mise en place en Amérique latine.

## Ce qui n'a pas pu être vérifié

- Le prix du connecteur FNE principal sur Odoo (seul le module caisse a un prix visible).
- Les ventes réelles des modules Odoo : l'App Store n'affiche pas les volumes.
- Les tarifs d'Edicom, Sage, Fonoa et Sovos pour la zone.
