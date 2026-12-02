# 03 — Analyse concurrentielle

## A. Opportunité principale : conformité « facture normalisée » en Afrique francophone

### Concurrents et substituts

| Acteur | Type | Couverture zone | Prix | Forces | Faiblesses / segment négligé |
|---|---|---|---|---|---|
| **Portails gratuits des DGI** (e-MECeF, plateforme FNE) | Substitut direct | Un pays chacun | Gratuit (+ vignette FNE de 15 à 25 FCFA) | Officiels, gratuits | Saisie manuelle facture par facture ; ne se branchent ni à la caisse, ni à l'ERP, ni à l'e-commerce. **Ils détruisent le marché « petite appli de facturation », mais pas celui de l'intégration.** |
| **Edicom** | Plateforme mondiale de conformité | Bénin, Côte d'Ivoire, Niger, RDC, Togo, Cameroun… (pages par pays) | Sur devis ; ex. Amérique latine : 10 000 € de mise en place, contrat d'un an [Fait] | Couverture large, crédibilité | Cible les grands comptes ; tarifs opaques ; projets d'au moins 2 mois |
| **Sage** (FNE CI, « Sage Dématérialisation ») | Éditeur | Côte d'Ivoire, avec des contenus sur Sénégal et Bénin | Non public | Base installée de Sage 100 dans la zone | Réservé à ses propres clients |
| **Avalara / Sovos** | Moteurs fiscaux mondiaux | Bénin, Côte d'Ivoire et Sénégal **sans pré-intégration** selon la doc Zuora ; l'ebook Avalara mentionne Bénin et Burkina | Sur devis | Clients mondiaux | **Couverture faible en Afrique francophone → besoin de partenaires locaux** [Hypothèse] |
| **Fonoa** | API mondiale (clients : Uber, Zoom, Booking) | Couverture africaine francophone **non confirmée** ; publie sur Kenya, Ghana, Nigeria, Zimbabwe | À l'usage, sur devis | API moderne, plateformes | Afrique anglophone d'abord |
| **Partenaires SAP** (ex. Crimson Technology : FNE CI) | Intégrateurs | Pays par pays | Projet | Grands comptes SAP | Grands comptes seulement |
| **Modules Odoo** (ADELABS e-MECeF 138 $, grev MCF 379 $, Pokutsoft FNE + caisse 217 $) | Modules achetés une fois | Un pays par module | Achat unique | Prix bas, installation simple | Un pays par module ; maintenance incertaine quand l'API change ; Odoo seulement |
| **Bibliothèques open source** (@ikarha/emecef, lara-sygmef, emecef-core-php, freemecef) | Code libre | Bénin | Gratuit | Gratuit | Pas de support, pas de multi-pays, pas d'agrément ; **preuve que chaque développeur refait le travail** |
| **Éditeurs et intégrateurs locaux** (DEVAX, Dexy « certifié DGI », Kolonell…) | Services et logiciels | Un pays | Projet | Proximité | Sur mesure, peu réutilisable |

### Équivalents ailleurs (preuve que le modèle fonctionne)

- **fiskaly** (Allemagne, Autriche, Espagne, Italie, Pologne…) : API de conformité fiscale pour logiciels de caisse et ERP. Constat publié : *« beaucoup d'éditeurs de caisse, d'ERP et de comptabilité choisissent un partenaire de conformité »* (Pologne, KSeF).
- **Fonoa** : API mondiale à l'usage pour les plateformes numériques.

### Pourquoi un client choisirait Zero To One

« Moins cher » ne suffit pas. Ce qui peut constituer un avantage défendable [Hypothèse, à valider] :

1. **Spécialisation régionale.** Une seule API et un seul format JSON pour l'Afrique francophone (Bénin, Côte d'Ivoire, Sénégal, Burkina Faso, Niger, Togo, Cameroun, RDC). Aucun acteur ne vise ce périmètre pour les **éditeurs de taille moyenne et les intégrateurs**.
2. **Agréments et relation avec les DGI.** Chaque agrément obtenu est une barrière à l'entrée, à condition qu'un tiers puisse être agréé (à vérifier, cf. [08](08-VALIDATION-PLAN.md)).
3. **Maintenance des changements de règles.** C'est le vrai service récurrent : les DGI changent leurs dates, leurs formats et leurs tolérances (Côte d'Ivoire : deux prolongations ; RDC : plusieurs reports).
4. **Distribution par les intégrateurs.** Un intégrateur Odoo ou Sage qui adopte l'API l'installe chez tous ses clients.
5. **Proximité.** Support en français, aux heures locales, paiement en FCFA et par mobile money.

### Risques concurrentiels

- **Edicom descend en gamme** ou une plateforme mondiale construit directement la zone. On peut s'en protéger en devenant **son partenaire** (opportunité n°2).
- **Les DGI publient elles-mêmes des SDK** ou imposent un nombre restreint de prestataires agréés.
- **Odoo intègre e-MECeF et FNE nativement** dans ses localisations officielles, ce qui affaiblirait le canal Odoo.

## B. Autres opportunités (résumé)

| Opportunité | Concurrence | Verdict concurrentiel |
|---|---|---|
| Réceptionniste IA pour artisans (États-Unis) | Rosie 49–149 $, Goodcall 59–199 $, Smith.ai 95–300 $, Avoca 1 000–3 000 $, Allo 45 $/utilisateur… | **Saturé**, guerre des prix |
| Vérification d'assurance dentaire | Outils IA à 150–250 $/mois ; externalisation à 0,75–3 $ par vérification ; Overjet, RevenueWell… | **Saturé**, HIPAA |
| Gestion des refus médicaux | Éditeurs RCM, CareCloud, Innovaccer… | **Saturé**, HIPAA, ventes longues |
| Documents de fret (États-Unis) | Transflo, Vektor, Alvys (dès 514 $/mois), intégré aux TMS | Fonctionnalité de TMS, pas un produit |
| Assistant WhatsApp pour PME | **Meta Business AI (mondial depuis juin 2026)**, ChatCash, Sukhiba… | **Écrasé par la plateforme** |
| Outils de code IA (ai-agent) | Claude Code, Codex, Gemini CLI, Aider | Aucun avantage |
| Rapprochement mobile money | Agrégateurs de paiement, développements sur mesure | Ouvert, mais faible disposition à payer en tant que produit autonome |
| Collecte des pièces pour cabinets comptables | Dext (Europe), Sage, sur mesure local | Ouvert en Afrique (SYSCOHADA + mobile money) |
| Veille d'appels d'offres | BidTender (Maroc, Afrique), Tender Navigator, BidPal… | Moyennement occupé |
| Logiciel de gestion d'écoles | Nombreux éditeurs locaux | Encombré, saisonnier |
