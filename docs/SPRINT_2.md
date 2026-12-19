# Sprint 2 — Dépenses, soldes et devises

Ce découpage est une proposition qui suppose que les contrats de base du Sprint 1 sont validés. Ajouter les tâches comme Issues au GitHub Project et confirmer leur ordre avec l'équipe.

## Objectif

Traiter les dépenses partagées avec des calculs financiers exacts, rendre les soldes compréhensibles et préparer la conversion des devises vers le DZD.

## Tâches proposées

- [ ] Concevoir puis implémenter l'ajout d'une dépense commune et ses parts équitables ou personnalisées.
- [ ] Valider que la somme des parts est égale au montant de la dépense avant enregistrement.
- [ ] Utiliser `Decimal` de bout en bout pour les montants ; ne jamais convertir les montants en `float`.
- [ ] Calculer les soldes et implémenter l'algorithme de simplification des dettes afin de réduire le nombre de transactions.
- [ ] Intégrer la conversion Frankfurter vers le DZD et mettre les taux de change en cache dans PostgreSQL.
- [ ] Ajouter des tests ciblés pour les arrondis, les parts invalides, les soldes, la simplification des dettes et le cache de taux.
- [ ] Compléter la documentation API et préparer les étapes de déploiement frontend et backend.

## Critères d'acceptation

- Toute opération de partage rejette une somme de parts incorrecte et conserve une précision financière avec `Decimal`.
- Les tests démontrent que la simplification conserve les soldes nets tout en réduisant ou maintenant le nombre de remboursements nécessaires.
- La conversion utilise un taux identifiable et mis en cache ; les indisponibilités de l'API externe sont traitées et documentées.
- Les endpoints sont décrits sur `/docs` et les étapes de déploiement Render et Vercel ou Cloudflare Pages sont documentées.

## Dépendances et décisions à confirmer

Préciser avec l'équipe la politique d'arrondi, les devises autorisées, la durée de validité du cache, le comportement en cas d'échec de Frankfurter et les diagrammes ou livrables exigés à cette étape.
