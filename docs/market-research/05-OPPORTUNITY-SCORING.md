# 05 — Notation des opportunités

## Méthode

Chaque critère est noté de 0 à 10. Le score pondéré est la somme des (note × poids) / 100. La disposition à payer, l'intensité du problème et le potentiel récurrent pèsent le plus. La facilité technique pèse peu, conformément au cahier des charges.

| Critère | Code | Poids |
|---|---|---|
| Disposition à payer | W | **20** |
| Intensité du problème | I | **15** |
| Potentiel de revenus récurrents | R | **15** |
| Coût financier du problème | C | 10 |
| Insuffisance des solutions existantes | G | 10 |
| Facilité d'acquisition (pour nous, depuis le Bénin) | A | 10 |
| Fréquence | F | 5 |
| Faisabilité technique | T | 5 |
| Coût opérationnel (10 = faible) | O | 5 |
| Potentiel international | X | 5 |

Les notes sont **notre jugement**, appuyé sur les preuves de [02](02-PROBLEM-DISCOVERY.md) à [04](04-WILLINGNESS-TO-PAY.md). Ce ne sont pas des mesures.

## Matrice

| # | Opportunité | I | F | C | W | G | A | T | O | R | X | **Score** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| O1 | **API + connecteurs « facture normalisée » multi-pays (Afrique francophone) pour éditeurs, caisses, intégrateurs et e-commerce** | 8 | 10 | 8 | 8 | 8 | 6 | 8 | 8 | 9 | 7 | **8,00** |
| O3 | Connecteurs en marque blanche pour plateformes mondiales et multinationales (Edicom, Fonoa, Avalara, Sovos, Zuora, partenaires SAP) | 6 | 8 | 7 | 7 | 7 | 4 | 7 | 8 | 7 | 9 | **6,75** |
| O8 | Collecte des pièces + saisie IA SYSCOHADA pour cabinets comptables | 7 | 9 | 6 | 6 | 6 | 6 | 6 | 6 | 8 | 5 | **6,55** |
| O10 | Réceptionniste IA pour artisans (États-Unis) | 7 | 9 | 8 | 8 | 2 | 2 | 7 | 5 | 8 | 9 | **6,55** |
| O12 | Gestion des refus de remboursement (cabinets médicaux, États-Unis) | 8 | 9 | 9 | 8 | 3 | 1 | 4 | 5 | 8 | 7 | **6,55** |
| O11 | Vérification d'assurance dentaire (États-Unis) | 7 | 10 | 7 | 8 | 3 | 2 | 5 | 5 | 8 | 8 | **6,45** |
| O4 | Rapprochement mobile money ↔ factures et comptabilité | 7 | 10 | 7 | 5 | 6 | 5 | 7 | 8 | 7 | 5 | **6,40** |
| O2 | Appli de facturation conforme pour TPE (mobile ou WhatsApp) | 8 | 10 | 6 | 5 | 5 | 4 | 8 | 7 | 7 | 4 | **6,20** |
| O5 | Recouvrement B2B des PME (relances, lien vers l'affacturage) | 9 | 8 | 9 | 4 | 6 | 4 | 6 | 6 | 6 | 4 | **6,15** |
| O13 | Documents de fret pour courtiers (États-Unis) | 7 | 10 | 7 | 7 | 3 | 2 | 6 | 6 | 7 | 7 | **6,15** |
| O14 | Documents de dédouanement pour transitaires (Afrique de l'Ouest) | 7 | 8 | 7 | 6 | 5 | 4 | 5 | 6 | 6 | 5 | **5,95** |
| O9 | Agence d'automatisation IA / n8n (international) | 6 | 6 | 6 | 7 | 4 | 5 | 9 | 7 | 4 | 8 | **5,90** |
| O7 | Recouvrement des frais de scolarité (écoles privées) | 7 | 6 | 7 | 6 | 3 | 5 | 8 | 7 | 6 | 3 | **5,85** |
| O15 | Veille et rédaction d'appels d'offres | 6 | 6 | 6 | 5 | 5 | 5 | 7 | 7 | 6 | 7 | **5,75** |
| O6 | Assistant WhatsApp IA pour PME | 5 | 8 | 4 | 3 | 2 | 5 | 8 | 5 | 5 | 5 | **4,50** |
| O16 | ai-agent vendu comme outil développeur | 4 | 7 | 3 | 2 | 1 | 4 | 9 | 6 | 3 | 9 | **3,80** |

## Pistes éliminées et pourquoi

- **O6, l'assistant WhatsApp pour PME** (mon hypothèse initiale) : Meta déploie son propre agent dans WhatsApp Business. La disposition à payer sera captée par l'abonnement de Meta.
- **O16, ai-agent comme produit développeur** : marché saturé par des acteurs bien financés, et notre gratuité attire des utilisateurs qui ne paient pas.
- **O10, O11, O12 et O13 (États-Unis)** : forte disposition à payer, mais **intérêt technologique sans avantage pour nous**. Ce sont des marchés saturés, avec une acquisition difficile et une conformité HIPAA lourde pour la santé. Notre seul argument serait le prix.
- **O2, l'appli de facturation pour TPE** : la DGI offre un portail gratuit (substitut direct) et la disposition à payer des TPE est faible. On ne la garde que comme **produit d'appel** au-dessus de l'API O1, et seulement si la validation le justifie.
- **O7, la gestion scolaire** : marché encombré d'éditeurs locaux et saisonnier.

## Sensibilité

Si l'on donne à « facilité d'acquisition » le même poids qu'à la disposition à payer (20), O1 reste premier, car il est à la fois facile à vendre et bien payé. En revanche, les pistes américaines reculent derrière O4 et O8. **Le classement de tête ne dépend pas du choix des poids.**
