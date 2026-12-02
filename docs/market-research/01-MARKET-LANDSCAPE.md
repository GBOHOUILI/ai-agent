# 01 — Paysage des marchés

> Légende des niveaux de preuve (repris dans tout le dossier) :
> **N1** problème reconnu · **N2** besoin exprimé · **N3** intention d'achat · **N4** preuve d'achat (on paie déjà) · **N5** opportunité (on paierait pour mieux).
> **[Fait]** = sourcé · **[Hypothèse]** = déduction de notre part · **[Non vérifié]** = source unique ou intéressée.

## 1. Comparaison géographique

| Critère | États-Unis / Canada | Europe de l'Ouest | Afrique francophone | Asie du Sud-Est / Moyen-Orient |
|---|---|---|---|---|
| Pouvoir d'achat B2B | Très élevé | Élevé | Faible à moyen, très hétérogène | Moyen à élevé |
| Disposition à payer pour un logiciel | Forte, habituée au SaaS | Forte | Faible pour du « confort », **forte quand c'est une obligation légale** ou quand la perte d'argent est visible | Variable |
| Concurrence | Saturée sur les créneaux d'IA visibles : des dizaines de réceptionnistes IA, d'outils de vérification d'assurance, d'outils de gestion des refus | Forte. Ex. Belgique : des dizaines d'outils Peppol gratuits ou bon marché [Fait] | **Faible sur la conformité multi-pays** ; forte sur le logiciel de gestion sur mesure local | Forte sur la conformité (acteurs locaux) |
| Accès depuis le Bénin | Difficile : confiance, paiement, fuseau horaire, coût d'acquisition élevé | Moyen : la langue française aide pour la France et la Belgique | **Direct** : langue, réseau, connaissance des DGI | Difficile |
| Contraintes réglementaires | HIPAA (santé), conformité FTC | RGPD, certification des plateformes (PA en France) | Agrément DGI par pays, à vérifier | Locales |
| Coût d'acquisition client | Élevé (publicité, vente) | Moyen à élevé | Faible à moyen (réseau, intégrateurs, cabinets) | Élevé |

**Lecture.** Un produit à 10 000 $ par mois aux États-Unis serait plus rentable qu'un produit pour des milliers de PME africaines, mais seulement si on peut y gagner. Sur les créneaux d'IA américains, notre seul avantage serait le prix. Le cahier des charges l'exclut, et ces marchés sont saturés (voir [03](03-COMPETITIVE-ANALYSIS.md)). L'Afrique francophone n'est donc pas retenue parce qu'elle est proche, mais parce qu'on y trouve **un problème rendu obligatoire par la loi, peu couvert par les acteurs mondiaux, et que nous pouvons atteindre**.

## 2. Secteurs étudiés

| # | Secteur | Problème dominant identifié | Niveau de preuve |
|---|---|---|---|
| 1 | PME africaines (tous secteurs) | Obligation de facture normalisée électronique ; peu d'outillage (Sénégal : environ 6 % des entreprises utiliseraient un logiciel de gestion, d'après un chiffre attribué à la Banque mondiale) [Non vérifié] | N4 (conformité) |
| 2 | Commerçants et distributeurs | Factures normalisées en caisse ; rapprochement des paiements mobile money (frais, doublons, versements décalés) | N4 (FNE en caisse), N2 (rapprochement) |
| 3 | Écoles et centres de formation | Impayés de scolarité, relances, paiement mobile money | N4 : offres sur mesure de 4 à 20 millions de FCFA annoncées par un éditeur [Non vérifié] |
| 4 | Transport et logistique | Documents (connaissement, déclarations, GUCE) ; en Afrique, processus de dédouanement inefficaces selon la CNUCED (2025) | N1–N2 |
| 5 | Restauration et hôtellerie | Factures normalisées et reçus en caisse (la FNE couvre aussi les reçus) | N4 via les logiciels de caisse |
| 6 | Cabinets et prestataires | Collecte des pièces, saisie SYSCOHADA, relances clients | N4 (Dext, Sage en Europe ; offres sur mesure locales) |
| 7 | Industrie et production | Conformité fiscale (TVA justifiée par une facture normalisée), traçabilité | N4 (Sage, Edicom, partenaires SAP) |
| 8 | Administrations | Le B2G impose déjà la facture normalisée au Bénin [Fait] ; appels d'offres | N2 |
| 9 | Indépendants et travailleurs du numérique | Facturation conforme, outils pas chers | N2 ; faible disposition à payer |
| 10 | Entreprises internationales | Filiales en Afrique de l'Ouest et centrale qui doivent se conformer pays par pays ; plateformes de facturation mondiales sans pré-intégration locale | N4 (Edicom, partenaires SAP payés) |

## 3. La vague réglementaire : un marché créé par la loi

| Pays | Système | Statut | Source |
|---|---|---|---|
| Bénin | e-MECeF / SyGMEF (API JSON, jeton JWT) | Obligatoire depuis 2020-2021 pour les assujettis à la TVA ; ouvert à tous ; prévu pour s'étendre | Edicom ; VATupdate (août 2026) |
| Côte d'Ivoire | FNE (validation préalable de chaque facture par la DGI) | RNI au 1er juin 2025, RSI au 1er juillet, RME au 1er août, TEE/TCE au 1er septembre 2025 ; depuis décembre 2025, seule une FNE ouvre droit à la déduction de TVA | Edicom ; LookupTax ; arrêté n°0337 du 9 mai 2025 |
| Sénégal | FNE / e-facture DGID | Loi n°2025-02 (LF 2025) ; calendrier contradictoire selon les sources | Sage ; Kolonell [Non vérifié] |
| Burkina Faso | MECeF | Phase 1 au 1er juillet 2026 | Thomson Reuters ; VATcalc |
| Niger | SECeF | En place (détails non vérifiés) | banqup ; Edicom |
| RDC | Facture normalisée (DEF) | Obligatoire, moratoire terminé en 2026, amende ×5 sur la TVA | Edicom ; mediacongo ; Thomson Reuters (oct. 2026) |
| Togo | Facture électronique certifiée | LF 2026 ; modalités non publiées | Edicom ; allAfrica (sept. 2026) |
| Cameroun | Facture électronique | LF 2026, B2B soumis à TVA d'abord ; dates floues | Edicom |

Le contexte mondial va dans le même sens. Sovos recense plus de 60 pays avec facture électronique, dont 33 en modèle de dédouanement (clearance, comme la FNE) (sept. 2026). En Europe : Pologne KSeF en 2026-2027, France en septembre 2026 (réception) puis septembre 2027 (émission), Belgique en janvier 2026, Allemagne en 2027-2028, Espagne en 2027-2028 [Fait]. Le savoir-faire « connecteur de conformité » se transpose d'un pays à l'autre, mais les marchés européens sont déjà encombrés d'acteurs locaux.

## 4. Ce qu'on ne sait pas

- Le **nombre exact d'entreprises concernées** par pays : ni le nombre d'assujettis TVA ni le nombre d'utilisateurs e-MECeF n'ont été trouvés. Il faut le demander aux DGI ou lire leurs rapports annuels.
- La **procédure d'agrément** des solutions tierces au Bénin (SFE) et en Côte d'Ivoire (solution certifiée) : non trouvée publiquement.
- Le niveau réel de **non-conformité** et de contrôles (risque concret de sanction).
