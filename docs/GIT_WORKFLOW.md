# Conventions Git et collaboration

## Branches

- `main` : versions stables et livrables. Ne pas y pousser directement.
- `develop` : branche d'intégration des fonctionnalités terminées.
- `feature/<sujet>` : nouvelle fonctionnalité, créée à partir de `develop`.
- `fix/<sujet>` : correction non urgente, créée à partir de `develop`.
- `hotfix/<sujet>` : correction urgente préparée à partir de `main`, puis reportée dans `develop`.

Utiliser des noms courts, minuscules, sans espaces ni accents, avec des mots séparés par des tirets. Exemple : `feature/debt-simplification`.

## Messages de commit

Suivre le format Conventional Commits :

```text
<type>(<portee>): <description a l'imperatif>
```

Types usuels : `feat`, `fix`, `docs`, `test`, `refactor`, `chore`. Exemple : `docs(readme): documenter la configuration locale`.

Un commit doit représenter un changement cohérent. Ne pas inclure de secrets, fichiers d'environnement locaux, dépendances générées ou changements sans rapport.

## Pull Requests

1. Mettre à jour sa branche de travail depuis `develop` et pousser sa branche.
2. Ouvrir une Pull Request vers `develop`, en expliquant le besoin, le changement et les tests effectués.
3. Lier l'Issue correspondante quand elle existe et compléter la checklist du modèle.
4. Demander la revue d'au moins un autre membre de l'équipe ; l'auteur ne valide pas sa propre PR.
5. Répondre aux commentaires et vérifier les contrôles automatisés disponibles.
6. Fusionner seulement après approbation et contrôles réussis, avec l'historique de commits conservé ou une fusion standard convenue par l'équipe.
7. Promouvoir une version validée de `develop` vers `main` par Pull Request dédiée, après validation de l'équipe.

Ne pas fusionner une PR avec des tests échoués, des conflits non résolus ou une revue en attente. Protéger `main` et, si possible, `develop` contre les pushes directs dans les paramètres GitHub.

## Mise en place GitHub à faire manuellement

- Créer le dépôt distant et inviter les deux autres membres avec les permissions nécessaires.
- Créer `develop` à partir de `main` après le premier push.
- Configurer les règles de protection de branches et les approbations requises, si disponibles avec le plan GitHub utilisé.
- Créer un GitHub Project Kanban avec les colonnes `À faire`, `En cours`, `En revue`, `Terminé`, puis y ajouter les Issues des Sprints.

Les noms des membres, les dates, les affectations et les décisions de revue sont laissés à l'équipe ; aucune contribution ou activité fictive n'est créée.
