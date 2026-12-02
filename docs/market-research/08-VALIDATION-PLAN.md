# 08 — Plan de validation (6 à 8 semaines, avant tout développement produit)

## Hypothèses à tester, par ordre de risque

| # | Hypothèse | Si elle est fausse… |
|---|---|---|
| H1 | Un tiers (Zero To One) **peut être agréé ou certifié** par les DGI pour émettre ou relayer des factures normalisées pour ses clients (Bénin SFE, solution certifiée en CI) | L'opportunité devient « connecteurs vendus à des entreprises qui gardent leurs propres identifiants », plus faible |
| H2 | Des **éditeurs et intégrateurs paient un abonnement récurrent** (et pas un module acheté une fois) pour une API multi-pays | On revient à des modules vendus une fois : petite activité de services |
| H3 | Il existe **au moins 30 à 50 éditeurs ou intégrateurs** concernés dans 3 pays | Marché trop petit par le canal éditeurs ; il faut viser directement les entreprises |
| H4 | Les **plateformes mondiales et multinationales** sous-traiteraient la zone | O3 tombe ; O1 reste local |
| H5 | L'API e-MECeF (puis la FNE) est **assez stable et documentée** pour une intégration industrialisée | Les coûts de maintenance explosent |

## Semaines 1–2 : sources primaires et recensement

- Demander à la **DGI du Bénin** (sandbox `developer.impots.bj`, guide de facturation normalisée, manuel e-MECeF) et à la **DGI de Côte d'Ivoire** (fne.dgi.gouv.ci, Centre des Téléservices) : procédure d'agrément d'un SFE ou d'une solution certifiée, coût, délai. **Réponses écrites exigées.** → H1
- Ouvrir un compte sandbox e-MECeF et faire une **intégration de test** (une facture, un avoir, une annulation) pour mesurer le temps passé et les erreurs. Il s'agit d'un prototype jetable, pas d'un produit. → H5
- Recenser les éditeurs et intégrateurs : partenaires Odoo et Sage par pays (annuaires officiels), éditeurs de caisse, agences e-commerce, auteurs des modules et bibliothèques e-MECeF et FNE. **Objectif : une liste de 60 noms.** → H3

## Semaines 2–5 : entretiens et préventes

- **15 entretiens d'éditeurs et intégrateurs** (Bénin, CI, Sénégal). Questions sur le passé, pas sur le futur hypothétique :
  - Comment avez-vous intégré e-MECeF ou FNE ? Combien de temps et combien d'argent cela vous a-t-il coûté ?
  - Combien de vos clients sont concernés ? Que facturez-vous pour la conformité ?
  - Qu'est-ce qui a cassé lors du dernier changement de la DGI ?
  - Avez-vous des clients dans un autre pays de la zone ?
- **5 entretiens de directions financières** de multinationales ou groupes régionaux présents dans 2 pays de la zone ou plus. → H4
- **3 contacts « partenaires »** : Edicom, Fonoa, un partenaire SAP ou Zuora (programmes partenaires). → H4
- **5 cabinets comptables** pour qualifier O8 et leur rôle de prescripteurs.
- **Prévente** : proposer un **pilote payant** (par exemple 150 000 FCFA de mise en place, puis l'abonnement) à ceux qui décrivent la douleur la plus forte. → H2

## Semaines 6–8 : décision

### Critères pour passer en BUILD (tous requis)

1. **Au moins 3 pilotes payants signés** (acompte versé) par des éditeurs ou intégrateurs.
2. **Agrément réalisable** pour un tiers dans au moins 1 pays, confirmé par écrit (ou bien un modèle viable sans agrément, validé avec les DGI).
3. **Au moins 30 éditeurs ou intégrateurs** identifiés dans la zone.
4. Intégration sandbox e-MECeF réussie, avec un coût de maintenance estimé.

### Critères d'abandon (un seul suffit)

- Aucun acompte après 15 entretiens.
- Les DGI réservent l'accès aux seuls contribuables, sans tiers possible, **et** les éditeurs ne paient pas d'abonnement.
- Annonce d'une intégration native e-MECeF + FNE par Odoo ou Sage pour tous leurs clients.

Dans ce cas, on passe à l'**alternative O8** (cabinets comptables) avec le même protocole : 10 entretiens et 3 pilotes payants.

## Ce qu'il ne faut pas construire pendant la validation

- Pas de tableau de bord, d'appli mobile ou de couche IA.
- Pas plus d'un pays avant les pilotes signés.
- Pas d'assistant WhatsApp ni de fonctionnalité Kaya.

## Les 10 premiers clients : par où passer

1. Les **auteurs des modules Odoo** e-MECeF et FNE (ADELABS, grev, Pokutsoft) : ils connaissent la douleur. Ce sont des partenaires ou des clients potentiels.
2. Les **auteurs des bibliothèques open source** e-MECeF (npm, Packagist) et leurs entreprises.
3. Les **partenaires Odoo et Sage** au Bénin, en Côte d'Ivoire et au Sénégal (annuaires officiels).
4. Les **éditeurs de caisse** utilisés par la restauration et la grande distribution.
5. Les **cabinets comptables** du réseau de Zero To One, comme prescripteurs.
6. Les clients et partenaires d'**AGOOJIYÉ** (plateforme de gestion déjà construite), comme premiers intégrateurs internes.
