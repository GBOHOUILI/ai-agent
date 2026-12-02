# 02 — Découverte des problèmes (22 problèmes)

> Recherche documentaire du 2 décembre 2026. Aucun entretien client. Légende : **[Fait]** sourcé ; **[Non vérifié]** source unique ou intéressée (éditeur) ; **[Hypothèse]** estimation de l'auteur. Sources : [11-SOURCES.md](11-SOURCES.md).
>
> Les problèmes ont été cherchés dans tous les secteurs et toutes les zones. Ceux qui viennent de la première étude (`docs/market-research/`) sont réévalués ici avec la nouvelle grille, sans être repris tels quels.

## Échelle de preuve de la disposition à payer

| Niveau | Signification | Exemple |
|---|---|---|
| 1. Intérêt | On en parle (articles, forums) | Articles sur l'EAA |
| 2. Besoin | Obligation, sanction ou perte chiffrée | Retards de conventionnement : 69 jours médians |
| 3. Intention | On cherche une solution, on compare | Pages « alternatives à Vanta » |
| 4. Dépense réelle | Des clients paient déjà quelqu'un | Externalisation du conventionnement à 100–300 $ par assureur et par praticien |

Seul le niveau 4 compte comme preuve forte. Le niveau atteint est indiqué pour chaque problème.

## Fiches (9 questions par problème)

Ordre des colonnes : **Qui** · **Fréquence** · **Coût du problème** · **Solution actuelle** · **Dépense actuelle** · **Pourquoi insuffisant** · **Budget** · **Décideur** · **Comment les atteindre**.

### Finance, comptabilité, fiscalité

**P1. Déclarer et reverser la TVA numérique dans les pays africains (vendeurs étrangers)** — preuve : niveau 2
- Qui : SaaS, edtech, streaming, jeux, hors MoR, qui vendent à des particuliers africains.
- Fréquence : mensuelle ou trimestrielle, par pays.
- Coût : pénalités, et un représentant fiscal obligatoire dans certains pays (Sénégal [Non vérifié]).
- Solution actuelle : ignorer le problème, passer par un MoR, ou recourir à un cabinet local.
- Dépense : inconnue.
- Pourquoi insuffisant : Stripe Tax calcule mais ne déclare pas [Fait] ; aucune offre de déclaration multi-pays africains n'a été trouvée.
- Budget : [Hypothèse] 100–500 $/pays/mois, sur le modèle européen (Marosa : 1 100–1 600 €/pays/an [Fait]).
- Décideur : directeur financier ou responsable fiscal.
- Accès : partenaires Avalara/Stripe, cabinets fiscaux.
- **Limite majeure : l'application de ces règles est faible hors Nigeria et Kenya, donc l'urgence l'est aussi.**

**P2. Factures normalisées multi-pays en Afrique francophone (e-MECeF, FNE, MECeF, SECeF…)** — preuve : niveau 4
- Qui : éditeurs de caisse, ERP, e-commerce ; groupes présents dans plusieurs pays.
- Fréquence : à chaque facture.
- Coût : sanctions fiscales (RDC : 5 fois la TVA non facturée, minimum 10 M FC par facture [Fait, 1re étude]).
- Solution : portails DGI manuels, modules Odoo par pays, Edicom/SAP pour les grands comptes.
- Dépense : modules Odoo à 138–379 $, offre FNE de Sage, Edicom à 10 000 € de mise en place (Amérique latine) [Fait].
- Pourquoi insuffisant : un pays et une plateforme à la fois ; pas d'API unique ; Avalara et Sovos non pré-intégrés (Zuora) [Fait].
- Budget : [Hypothèse] 10 000–50 000 FCFA/mois par entreprise via un éditeur ; 200–1 000 $/mois/pays pour un groupe.
- Décideur : CTO de l'éditeur ; direction fiscale du groupe.
- Accès : auteurs de modules Odoo, partenaires Odoo/Sage, réseau local.

**P12. Pénurie de production comptable dans les cabinets d'expertise comptable français** — preuve : niveau 4 pour l'externalisation, niveau 1 pour la pénurie
- Qui : cabinets de 5 à 50 personnes en France et en Belgique.
- Fréquence : continue, avec un pic au moment des bilans.
- Coût : missions refusées, heures supplémentaires. **La pénurie elle-même n'a pas été chiffrée par une source dans cette recherche** [À vérifier : Ordre des experts-comptables].
- Solution : outils de saisie (Dext…) et sous-traitance offshore à Madagascar, en Tunisie ou au Maroc [Fait : Deloitte et Forvis Mazars proposent l'outsourcing depuis le Maghreb ; nombreux comptables malgaches sur Malt].
- Dépense : tarifs non trouvés.
- Pourquoi insuffisant : non démontré. Selon un article d'avril 2026, la qualité du français et la stabilité des équipes posent problème [Non vérifié].
- Budget : [Hypothèse] 1 500–2 500 €/mois par équivalent temps plein.
- Décideur : associé du cabinet.
- Accès : LinkedIn, salons de l'Ordre, réseaux de cabinets, Malt.

**P13. Saisie et collecte des pièces dans les cabinets comptables OHADA (SYSCOHADA)** — preuve : niveau 3
- Qui : cabinets comptables et services comptables de PME au Bénin, en Côte d'Ivoire et au Sénégal.
- Fréquence : quotidienne.
- Coût : temps de saisie, retards de déclaration.
- Solution : saisie manuelle, Excel, logiciels locaux, Dext (pensé pour la France).
- Dépense : abonnements logiciels locaux, souvent du sur-mesure [Non vérifié, blog d'éditeur].
- Pourquoi insuffisant : pièces papier et mobile money, plan SYSCOHADA mal géré par les outils étrangers.
- Budget : [Hypothèse] 25 000–75 000 FCFA/mois par cabinet.
- Décideur : expert-comptable associé.
- Accès : Ordres nationaux, réseau Zero To One.

**P16. Déclarations TVA multi-pays pour vendeurs en ligne européens** — preuve : niveau 4
- Qui : e-commerçants qui ont des stocks dans plusieurs pays de l'UE (Amazon FBA).
- Fréquence : mensuelle.
- Coût : pénalités, blocage des comptes de marketplace.
- Solution et dépense : Marosa 1 100–1 600 €/pays/an ; hellotax 49–119 €/pays/mois ; EAS 9,90–699 €/mois [Fait, tarifs publics].
- Pourquoi insuffisant : **c'est suffisant**, le marché est encombré.
- Budget : connu.
- Décideur : fondateur ou responsable finance.
- Accès : marketplaces, agences.

**P21. Retenues à la source contestées et remboursements difficiles en Afrique de l'Ouest** — preuve : niveau 2
- Qui : prestataires européens qui facturent des clients africains.
- Fréquence : à chaque paiement.
- Coût : 12 % retenus au Bénin selon une source [Non vérifié] ; CMS décrit des difficultés d'application des conventions.
- Solution : cabinets fiscaux.
- Dépense : honoraires de conseil.
- Pourquoi insuffisant : procédures administratives longues ; le produit n'est pas un logiciel.
- Budget : faible.
- Décideur : directeur financier.
- Accès : cabinets.
- **C'est un métier de conseil, pas un produit.**

### Commerce, e-commerce, paiements

**P7. Contestations de paiement (chargebacks) pour les petits marchands** — preuve : niveau 4
- Qui : e-commerçants.
- Fréquence : hebdomadaire.
- Coût : 20–50 $ de frais par litige ; 128 $ de coût moyen selon Mastercard, cité par Chargeflow [Non vérifié].
- Solution et dépense : Chargeflow (25 % des montants récupérés), Justt (sur devis) [Fait].
- Pourquoi insuffisant : peu adapté aux très petits marchands [Non vérifié].
- Budget : commission au succès.
- Décideur : fondateur.
- Accès : boutiques d'applications Shopify.
- **Marché encombré.**

**P14. Vendeurs africains de produits numériques sans accès à Stripe ni à un MoR** — preuve : niveau 2
- Qui : créateurs, SaaS, freelances au Bénin, en Côte d'Ivoire…
- Fréquence : à chaque vente internationale.
- Coût : ventes perdues, frais de contournement.
- Solution : Paystack (local), Payoneer, sociétés aux États-Unis via Atlas, comptes de proches.
- Dépense : frais de transaction, création de société à l'étranger.
- Pourquoi insuffisant : Stripe n'a été trouvé ni pour le Bénin ni pour la Côte d'Ivoire en accès direct [Non vérifié] ; la liste des pays de vendeurs acceptés par Paddle n'a pas été confirmée.
- Budget : faible, ce sont des petits vendeurs.
- Décideur : le fondateur.
- Accès : communautés tech.
- **Exige des licences de paiement : hors de portée.**

**P15. Coût total à l'arrivée (droits + TVA) pour les envois vers l'Afrique** — preuve : niveau 1
- Qui : e-commerçants étrangers ou africains.
- Fréquence : à chaque commande.
- Coût : colis refusés, clients surpris.
- Solution : Zonos, calculateur Easyship (Bénin couvert) [Fait].
- Dépense : inconnue.
- Pourquoi insuffisant : règles appliquées de façon variable.
- Budget : faible.
- Décideur : marchand.
- Accès : transporteurs.

**P17. Lacunes fiscales de Shopify à l'international** — preuve : niveau 3
- Qui : marchands Shopify en UE et en France.
- Fréquence : continue.
- Coût : TVA facturée à tort aux clients B2B, factures non conformes [Non vérifié, forums].
- Solution : applications de facturation et de TVA (nombreuses).
- Dépense : 10–100 $/mois [Hypothèse].
- Pourquoi insuffisant : partiellement résolu par les applications existantes.
- Décideur : marchand.
- Accès : boutique d'applications Shopify.
- **Encombré.**

### Santé

**P5. Conventionnement des praticiens auprès des assureurs aux États-Unis (credentialing)** — preuve : niveau 4
- Qui : cabinets médicaux, groupes, centres de télésanté.
- Fréquence : à chaque recrutement, et recertification tous les 2–3 ans.
- Coût : 69 jours médians d'attente [Fait, Assured 2026] ; jusqu'à 1 900 $ par jour et par praticien de revenus non facturés [Non vérifié, Medallion].
- Solution et dépense : externalisation à 100–300 $ par assureur et par praticien, 2 500–5 000 $ par dossier initial, 100–500 $ par praticien et par mois en maintenance [Fait, ordres de grandeur sectoriels].
- Pourquoi insuffisant : lenteur des assureurs (non résoluble), saisie répétitive.
- Budget : élevé.
- Décideur : responsable du cycle de revenus.
- Accès : très difficile depuis le Bénin (confiance, HIPAA, marché américain). Seule voie réaliste : back-office en marque blanche pour des sociétés américaines de credentialing.

**P19. Vérification des droits d'assurance dentaire aux États-Unis** (1re étude) — preuve : niveau 4
- Qui : cabinets dentaires.
- Fréquence : quotidienne.
- Coût : temps du personnel, refus de prise en charge.
- Solution et dépense : dizaines d'acteurs financés ; offshore aux Philippines et en Inde.
- Pourquoi insuffisant : peu de lacunes restantes.
- Décideur : responsable de cabinet.
- Accès : difficile depuis le Bénin.
- **Saturé.**

### Agriculture, industrie, environnement

**P3. Traçabilité EUDR des coopératives et exportateurs (cacao, café, hévéa…)** — preuve : niveau 4 côté acheteurs, niveau 2 côté coopératives
- Qui : exportateurs et coopératives de Côte d'Ivoire, du Ghana, du Cameroun, du Togo ; PME importatrices européennes.
- Fréquence : à chaque lot et chaque campagne.
- Coût : perte d'accès au marché européen. Application le **30 décembre 2026** pour les grands et moyens opérateurs, le **30 juin 2027** pour les micro et petits [Fait, EY].
- Solution : plateformes (Koltiva, Farmforce, SourceMap, Satelligence…), systèmes nationaux, outils gratuits.
- Dépense : 3–8 $ par producteur et par an, ou 15 000–50 000 €/an par coopérative [Non vérifié, blog d'un éditeur concurrent] ; collecte de données à 0,30 $ par producteur avec un outil open source [Fait, TechnoServe].
- Pourquoi insuffisant : coûts contestés entre exportateurs et acheteurs européens [Fait, euobserver] ; parcelles non cadastrées.
- Budget : tiré vers le bas par les prix du cacao.
- Décideur : directeur d'exportation ; service durabilité de l'acheteur.
- Accès : moyen (francophone, terrain nécessaire).

**P4. Données d'émissions CBAM entre fabricants hors UE et importateurs européens** — preuve : niveau 4
- Qui : importateurs européens d'acier, d'aluminium, de ciment, d'engrais, d'hydrogène ; leurs fournisseurs turcs, indiens, chinois.
- Fréquence : par importation ; déclaration annuelle (1re le 30 septembre 2027 [Non vérifié, Anthesis]).
- Coût : valeurs par défaut majorées (10 % en 2026, 30 % en 2028 [Non vérifié]) ; statut de déclarant obligatoire [Fait, Commission].
- Solution : consultants, vérificateurs accrédités, logiciels.
- Dépense : honoraires des vérificateurs (non chiffrés).
- Pourquoi insuffisant : peu de fournisseurs ont des données vérifiées [Non vérifié, Valpak].
- Budget : élevé chez les importateurs.
- Décideur : direction achats ou conformité.
- Accès : faible depuis le Bénin.

### Logistique

**P9. Conformité des petites flottes de camions américaines (IFTA, dossiers chauffeurs)** — preuve : niveau 4
- Qui : transporteurs de 1 à 20 camions.
- Fréquence : trimestrielle (IFTA), continue (dossiers chauffeurs).
- Coût : amendes, audits du DOT.
- Solution et dépense : 30–80 $ par camion (IFTA, Trucking42) ; à partir de 150 $/mois (O Trucking) ; J.J. Keller [Fait, tarifs publics].
- Pourquoi insuffisant : marché servi et bon marché.
- Décideur : propriétaire.
- Accès : difficile.

### Construction, immobilier, assurance

**P8. Suivi des attestations d'assurance des sous-traitants (COI) dans le BTP** — preuve : niveau 4
- Qui : entreprises générales américaines, gestionnaires immobiliers.
- Fréquence : à chaque chantier et renouvellement (environ 90 attestations pour 30 sous-traitants [Non vérifié, Billy]).
- Coût : sinistres non couverts.
- Solution : myCOI, Billy, TrustLayer, BCS, Jones (vendus en abonnement).
- Dépense : tarifs non publics.
- Pourquoi insuffisant : peu de lacunes visibles.
- Décideur : gestionnaire des risques.
- Accès : difficile.
- **Encombré.**

### RH, juridique, conformité, cybersécurité

**P6. Conformité SOC 2 des petits SaaS** — preuve : niveau 4
- Qui : SaaS B2B qui vendent à des grands comptes.
- Fréquence : annuelle.
- Coût : ventes bloquées.
- Solution et dépense : Vanta (médiane 20 000 $/an selon Vendr [Fait]), Drata, Secureframe ; audit de 7 500–15 000 $ (Type 1) ; ComplyJet à 4 000–8 000 $/an.
- Pourquoi insuffisant : prix, hausses au renouvellement [Non vérifié].
- Décideur : CTO.
- Accès : en ligne, mondial.
- **Très encombré, guerre des prix déjà engagée.**

**P10. Accessibilité numérique (European Accessibility Act) des sites e-commerce** — preuve : niveau 2
- Qui : e-commerçants et services numériques européens.
- Fréquence : continue.
- Coût : plafonds d'amende de 32 000 € (Estonie) à environ 75 000–100 000 € (France) [Non vérifié] ; procès (affaire Auchan à Lille, mai 2026, demande rejetée).
- Solution : agences d'audit, surcouches (« overlays ») critiquées, outils comme AudioEye.
- Pourquoi insuffisant : application surtout pédagogique pour l'instant [Fait, Taylor Wessing].
- Budget : faible tant que les sanctions restent rares.
- Décideur : responsable e-commerce.
- Accès : moyen.

**P11. Transparence salariale (directive UE)** — preuve : niveau 2
- Qui : employeurs européens de 100 salariés ou plus.
- Fréquence : 1er rapport en juin 2027 (150 salariés ou plus), puis tous les 3 ans pour les 100–149 [Fait].
- Solution : modules des logiciels RH (Workday…), avocats.
- Pourquoi insuffisant : transposition en retard (4 États au 7 juin 2026 [Fait]).
- Décideur : DRH.
- Accès : faible.

### Services professionnels, tous secteurs

**P20. Réception d'appels par IA pour les artisans américains** (1re étude) — preuve : niveau 4. Abonnements à des dizaines d'outils. **Saturé.**

**P22. Réforme française de la facturation électronique pour les PME** — preuve : niveau 4
- Réception obligatoire au 1er septembre 2026, émission pour les PME en septembre 2027 [Fait, economie.gouv.fr].
- Des dizaines de plateformes agréées [Non vérifié sur le nombre exact].
- Prix bas, poussés par les éditeurs comptables.
- **Encombré, et l'enjeu de distribution est tenu par les éditeurs existants.**

### Éducation

**P18. Fiscalité des formations en ligne vendues hors États-Unis, UE et Royaume-Uni** — preuve : niveau 1
- Les plateformes laissent le créateur responsable hors de ces zones [Fait, Teachable].
- Mais l'application est faible et les créateurs ont de petits budgets.
- Faible disposition à payer.

## Secteurs explorés sans problème retenu

- **Immobilier, tourisme, assurance, gestion documentaire, gestion des fournisseurs** : recherches trop superficielles ou sans preuve de dépense trouvée. **Lacune de l'étude**, à combler si l'on veut être exhaustif.
- **Pistes de la 1re étude non reprises** : relances de paiement, rapprochement mobile money, transitaires, gestion d'écoles, veille des appels d'offres, automatisation des comptes fournisseurs. Les preuves y étaient faibles, souvent issues d'un seul blog d'éditeur (Kolonell) ou de marchés encombrés (Bill.com, Ramp).

## Contradictions signalées

1. Seuil OSS pour les vendeurs hors UE : 0 € (Sovos, Quaderno) ou 10 000 € (Sage).
2. Taux de TVA numérique au Bénin : 18 % ou 9 % selon les sources.
3. Franchise de 1 250 DH au Maroc : maintenue ou supprimée selon les sources.
4. Amendes EAA déjà infligées à des PME : affirmé par un blog de développeurs, non confirmé par les cabinets d'avocats.
5. Pertes dues aux retards de conventionnement : 1 900 $/jour (Medallion) contre 10 122 $/jour (chiffre de 2019 cité par la MGMA). Ces deux chiffres ne mesurent pas la même chose.
