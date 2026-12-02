# 07 — Orientations stratégiques pour ai-agent

## État réel du projet (examen du dépôt, version 1.0.3)

- CLI Node.js d'environ 4 000 lignes : `agent.js` (1 373 lignes, interface et répartition des commandes), `modules/llm` (client multi-fournisseurs, pool de clés, rotation, 3 nouvelles tentatives), `modules/roadmap`, `organizer`, `scanner`, `tools` (fichiers, diff, shell), `memory`.
- Publié sur npm (`zero-to-one-ai`) ; 13 téléchargements hebdomadaires constatés le 2 décembre 2026.
- Constat du test du 2 décembre 2026 : fonctionne en terminal interactif, **mais pas quand on lui envoie des commandes par un tube**. Il n'a pas de mode sans interface (API) : il est donc inutilisable comme moteur derrière un autre produit sans travail supplémentaire.
- Ce qui a de la valeur : **le client LLM multi-fournisseurs** (Gemini, Groq, Mistral, OpenRouter, Cohere, Claude, Ollama), qui fait tourner les clés et utilise les offres gratuites. Cela réduit le coût d'inférence, un vrai levier de marge pour un produit qui lit des documents.

## Les options, évaluées sans favoritisme

| Option | Pour | Contre | Verdict |
|---|---|---|---|
| Produit grand public ou développeur | Déjà publié | Saturé (Claude Code, Codex, Gemini CLI gratuit) ; utilisateurs non payants | **Non** |
| Moteur technique pour plusieurs produits | Le module LLM est réutilisable | Le reste de la CLI (roadmap, organizer) ne sert pas aux produits retenus | **Oui, pour le seul module LLM**, extrait en bibliothèque interne |
| Infrastructure vendue aux entreprises | — | Aucune preuve de demande ; concurrence d'OpenRouter, LiteLLM | Non |
| Agent spécialisé par secteur | Possible plus tard (agent comptable SYSCOHADA) | Il faut d'abord un secteur et des clients | Plus tard, via O8 |
| API commerciale | — | Pas de demande pour une « API d'agent » générique | Non |
| SaaS | — | Pas de problème client attaché | Non |
| **Outil interne pour réduire nos coûts de prestation** | Accélère les intégrations, les tests, la documentation, le support | Valeur indirecte | **Oui** |
| Marque blanche | — | Personne ne demande un agent CLI en marque blanche | Non |

## Recommandation

1. **ai-agent reste open source**, comme vitrine de crédibilité de Zero To One. On le maintient au minimum : la 1.0.3 est stable, la 1.1.0 corrige la sécurité. **On gèle les nouvelles fonctionnalités grand public**, et on reporte le mode cerveau et l'intégration à Kaya.
2. **On extrait `modules/llm` en bibliothèque interne** (multi-fournisseurs, rotation, coût minimal), réutilisée par :
   - O1 : pour lire une facture fournie en image ou en PDF et la convertir au format normalisé, et pour un assistant de support capable d'expliquer un refus de la DGI ;
   - O8 : pour lire les pièces et proposer les écritures SYSCOHADA.
3. **Avantage réel** : un coût d'inférence bas grâce à la rotation entre fournisseurs et aux offres gratuites. Ce n'est un avantage que si le produit traite beaucoup de documents. Ce n'est pas un fossé défensif à lui seul.

## Ce qu'il faut éviter

- Transformer ai-agent en « plateforme d'agents » avant d'avoir un client qui paie.
- Mettre l'IA au cœur de O1. **La conformité fiscale exige d'être déterministe**, sans aucune hallucination dans une facture certifiée. L'IA n'intervient qu'en amont (lecture de documents) et dans le support, jamais dans l'émission de la facture.
