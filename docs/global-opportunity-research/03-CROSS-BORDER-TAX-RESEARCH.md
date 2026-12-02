# 03 — Fiscalité des opérations internationales

> **Avertissement.** Ce document est une recherche de marché, pas un avis fiscal. Chaque règle est marquée :
> **[Fait]** = sourcé (source officielle ou cabinet), **[Non vérifié]** = source unique ou intéressée, **[À confirmer]** = point qui demande un fiscaliste ou le texte de loi. Recherche du 2 décembre 2026. Sources dans [11-SOURCES.md](11-SOURCES.md).

## 1. Les grandes règles en 2026

| Sujet | Règle générale | Source / statut |
|---|---|---|
| Services numériques vendus à des particuliers (B2C) | La taxe se paie **là où vit le client**. Le vendeur étranger doit souvent s'enregistrer dans chaque pays | UE (OSS non-Union), Canada, Afrique : [Fait] |
| UE, vendeur hors UE, B2C numérique | Guichet « OSS non-Union » : un seul enregistrement pour toute l'UE. Seuil : **dès la 1re vente selon Sovos et Quaderno** ; Sage parle d'un seuil de 10 000 € → **contradiction** | [À confirmer] |
| UE, services B2B | Le client professionnel autoliquide la TVA (règle générale du lieu du preneur) | [À confirmer] : la directive n'a pas été lue dans cette recherche |
| UE, biens ≤ 150 € importés | IOSS ; la **marketplace** est réputée être le vendeur ; fin de l'exonération de droits sous 150 € annoncée à partir du 1er juillet 2026 | [Fait], détails contradictoires selon les sources françaises |
| Canada, numérique B2C | Enregistrement simplifié TPS/TVH au-delà de **30 000 $ CA sur 12 mois** ; B2C seulement | [Fait] (ARC) |
| États-Unis | Pas de TVA fédérale ; taxe de vente **État par État** selon un seuil de « nexus économique » (jurisprudence Wayfair, 2018) ; le SaaS est taxable dans certains États | Principe connu ; **seuils non vérifiés** dans cette recherche |
| Bénin, numérique B2C | Opérateurs étrangers soumis à la TVA (circulaire DGI du 14 avril 2023) ; **immatriculation à distance simplifiée** ; les marketplaces résidentes portent l'obligation pour les vendeurs non-résidents ; taux de 18 % (une source cite aussi 9 %) | [Non vérifié] : sources secondaires, à recouper avec la DGI |
| Bénin, retenue à la source sur les services payés à l'étranger | Un taux de 12 % est cité pour les paiements aux sociétés étrangères ; la convention France–Bénin date de 1975 ; selon CMS, les litiges sur cette retenue sont fréquents et les remboursements difficiles à obtenir | [Non vérifié] |
| Sénégal, numérique B2C | TVA de 18 % depuis juillet 2024, **sans seuil**, **représentant fiscal obligatoire** | [Non vérifié] (VATCalc) |
| Côte d'Ivoire | TVA + **taxe de 30 % sur la présence économique significative** pour les plateformes qui réalisent ≥ 50 M FCFA avec des consommateurs ivoiriens (LF 2026) | [Fait] (KPMG, fév. 2026) |
| Nigeria | Tous les non-résidents qui font des opérations taxables doivent s'enregistrer ; plus de 120 M $ collectés auprès de fournisseurs non-résidents | [Fait] (ATAF) |
| Togo / RDC / Rwanda / Mauritanie | Régimes TVA numérique en 2026 (Togo au 19 février 2026, RDC au 1er juillet 2026, Rwanda confirmé en avril 2026, Mauritanie à 16 %) | [Fait] (VATCalc) |

## 2. Les 7 scénarios

### S1 — Une société américaine vend un abonnement SaaS à un particulier béninois

| Partie | Obligations |
|---|---|
| Vendeur (États-Unis) | **TVA béninoise à collecter et reverser** (B2C, lieu du preneur), via l'immatriculation simplifiée à distance [Non vérifié] ; pas de taxe de vente américaine sur un export [À confirmer] ; pas d'établissement stable au Bénin sans présence |
| Client | Aucune démarche (B2C) |
| Intermédiaires | Si une marketplace **résidente** au Bénin facilite la vente, elle porte l'obligation [Non vérifié] |
| Outils | **Stripe Tax calcule** le Bénin pour les produits numériques, **mais ne déclare ni ne reverse** : « vous êtes responsable de la déclaration » [Fait]. Un MoR (Paddle) prend tout en charge, si le vendeur l'utilise |
| **Ce qui reste compliqué** | **Qui déclare et paie concrètement à la DGI du Bénin ?** Aucun outil grand public ne le fait |

### S2 — Une société marocaine vend des vêtements à un particulier béninois

| Partie | Obligations |
|---|---|
| Vendeur (Maroc) | Déclaration d'export (souvent faite par le transporteur, ex. DHL) ; exonération de TVA à l'export [À confirmer] |
| Client (Bénin) | Droits de douane (Maroc hors CEDEAO → tarif extérieur commun sans préférence [À confirmer]) + **TVA à l'import** sur la valeur CIF ; attestation AVD si la valeur FOB ≥ 500 000 FCFA [Fait] (douane du Bénin) |
| **Ce qui reste compliqué** | Le **coût total à l'arrivée** est inconnu de l'acheteur au moment de la commande (pas de franchise trouvée pour les petits colis au Bénin). Il n'y a pas de mécanisme de marketplace pour les biens comme l'IOSS européen |

### S3 — Une société française facture une prestation à une société américaine

| Partie | Obligations |
|---|---|
| Vendeur (France) | Service B2B à un client établi hors UE : **hors champ de la TVA française** (lieu du preneur), avec la mention adéquate sur la facture [À confirmer] ; à partir de septembre 2027, la facture électronique française concerne les opérations domestiques, les opérations internationales relèvent de l'e-reporting [À confirmer] |
| Client (États-Unis) | Pas de TVA ; selon l'État, éventuelle « use tax » sur certains services [À confirmer] ; formulaire W-8BEN-E pour éviter une retenue (un service rendu hors des États-Unis n'est en principe pas de source américaine) [À confirmer] |
| Risque | Établissement stable si des personnes travaillent aux États-Unis |
| **Ce qui reste compliqué** | Peu de choses pour un cas simple. **Pas d'opportunité ici** |

### S4 — Une marketplace internationale met en relation un vendeur chinois et un acheteur africain

| Partie | Obligations |
|---|---|
| Marketplace | Services numériques : plusieurs pays africains font peser l'obligation sur la plateforme (Bénin pour les marketplaces résidentes, Nigeria, Kenya…) [Non vérifié selon le pays]. **Biens** : aucun régime africain de « vendeur présumé » pour les petits colis n'a été trouvé, contrairement à l'UE, au Royaume-Uni, à l'Australie, à la Norvège et à la Suisse [Fait pour ces derniers] |
| Vendeur (Chine) | Selon le pays ; souvent rien n'est déclaré en pratique |
| Acheteur | Droits et TVA à l'import, payés à la livraison |
| **Ce qui reste compliqué** | Des règles très différentes d'un pays africain à l'autre, et une application inégale |

### S5 — Une entreprise vend sur son propre site dans 20 pays

| Point | Constat |
|---|---|
| Obligations | Seuils et formalités différents dans chaque pays : UE (OSS/IOSS), Royaume-Uni, Canada (30 000 $ CA), Australie, Norvège, Suisse, États-Unis (nexus par État), Afrique (souvent sans seuil, parfois avec représentant fiscal) |
| Solutions | (a) **MoR** (Paddle, FastSpring…) qui devient le vendeur légal ; (b) **moteur de calcul** (Avalara, Vertex, Stripe Tax, Anrok, Numeral, Quaderno) + **déclarations déléguées** |
| Prix observés pour les déclarations déléguées | Marosa (Taxdoo) : **1 100 à 1 600 € par pays et par an** ; hellotax : **49 à 119 € par pays et par mois** + 300 € d'enregistrement ; EAS : 9,90 à 699 €/mois (OSS, IOSS, Royaume-Uni) [Fait, tarifs publics] |
| **Ce qui reste compliqué** | La couverture est **dense en Europe et en Amérique du Nord**, et **quasi inexistante pour déclarer en Afrique** |

### S6 — Une boutique Shopify vend à l'international

| Point | Constat |
|---|---|
| Shopify Tax | Calcule automatiquement aux **États-Unis, dans l'UE, au Royaume-Uni et au Canada** ; « Basic Tax » dans quelques pays ; **ne fait pas l'enregistrement, ni la validation des numéros, ni les déclarations multi-États** [Fait, doc Shopify] |
| Plaintes de marchands (forums) | TVA facturée par défaut aux clients B2B de l'UE ; factures impossibles à personnaliser avec les mentions légales françaises ; Irlande du Nord mal traitée depuis des années [Non vérifié, forums] |
| **Ce qui reste compliqué** | Le marchand doit ajouter un outil (Avalara, Quaderno, Marosa…). C'est un marché encombré en Europe |

### S7 — Une entreprise vend des formations en ligne dans plusieurs pays

| Point | Constat |
|---|---|
| Règle | Formation **préenregistrée** = service électronique taxé là où vit l'élève ; formation **avec interaction humaine** = autre régime [Fait, Quaderno] |
| Plateformes | Teachable calcule, collecte et (selon la passerelle de paiement) déclare pour l'UE, le Royaume-Uni et les États-Unis ; **hors de ces zones, le créateur est responsable** [Fait, Teachable] ; Thinkific : couverture partielle |
| **Ce qui reste compliqué** | Un créateur qui vend à des élèves au Nigeria, au Sénégal, au Bénin, au Kenya… est en théorie redevable, et **aucun outil ne le prend en charge** |

## 3. Les fournisseurs

| Fournisseur | Positionnement | Prix | Limites relevées |
|---|---|---|---|
| Avalara | Moteur fiscal mondial + déclarations | Sur devis | Jugé cher, hausses annuelles (18 avis G2 cités) ; mise en œuvre exigeante [Non vérifié, sources concurrentes] ; pas de pré-intégration Bénin, CI, Sénégal (Zuora) |
| Sovos | Conformité mondiale, 60+ pays de facture électronique | Sur devis | Grands comptes |
| Vertex | Moteur fiscal pour grands comptes + service TVA | Sur devis | Mises en œuvre lourdes [Non vérifié] |
| Fonoa | API pour plateformes (Uber, Zoom) | À l'usage, sur devis | Couverture de l'Afrique francophone non confirmée |
| Stripe Tax | Calcul intégré à Stripe | % des transactions | Afrique : produits numériques seulement, **pas de déclaration** ; Stripe peu disponible pour les marchands africains (Bénin non trouvé) |
| Quaderno | PME, créateurs | 149 $/mois pour 2 500 transactions | Déclarations gérées : tarifs non publics |
| Anrok | SaaS, taxe de vente américaine + international | À partir de 100 $/mois | TVA internationale sous-traitée selon un concurrent [Non vérifié] |
| Numeral | Taxe de vente américaine, déclarations | Forfait ; 150 $ par enregistrement d'État | Le coût par déclaration pénalise au-delà de 15–20 États [Non vérifié] |
| EDICOM | Facture électronique mondiale | 10 000 € de mise en place (Amérique latine) | Grands comptes |
| Paddle / MoR | Vendeur légal | % des ventes | Vendeurs de produits numériques uniquement ; Lemon Squeezy fermerait en mars 2027 selon Paddle [Non vérifié] |
| Solutions des États | OSS de l'UE, portails DGI, ARC | Gratuit | Un enregistrement par juridiction (hors guichet UE) |

## 4. Conclusion : ce qui reste compliqué, et qui paie

1. **Déclarer et payer la TVA numérique en Afrique pour les vendeurs étrangers.** Les règles se multiplient : Bénin, Sénégal, Togo, RDC, Nigeria, Kenya, Rwanda, Côte d'Ivoire avec une taxe de 30 % sur la présence numérique. Mais **aucun outil grand public ne déclare**, et certains pays exigent un représentant fiscal. Les clients potentiels sont les SaaS, l'edtech, le streaming et les jeux de taille moyenne qui n'utilisent pas de MoR. **Le risque est que l'application de ces règles soit faible**, et donc la disposition à payer aussi, sauf au Nigeria et au Kenya.
2. **La facture normalisée de chaque pays africain**, pour les éditeurs et les multinationales : voir l'étude précédente `docs/market-research/`.
3. **Le coût total à l'arrivée pour l'e-commerce de biens vers l'Afrique**, qui reste peu prévisible. Mais la disposition à payer n'est pas prouvée, et des calculateurs existent déjà (Zonos, Easyship couvrent le Bénin).
4. **Europe et Amérique du Nord : marché très encombré.** Aucune opportunité accessible pour Zero To One.

À confirmer par un fiscaliste avant toute offre : les taux, les seuils et l'obligation de représentant fiscal par pays africain, la retenue à la source au Bénin, et le traitement des opérations B2B.
