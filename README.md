# ColocDZ

ColocDZ est un projet universitaire de Génie Logiciel : une application de gestion et de partage des dépenses entre colocataires ou membres d'un groupe.

## Objectifs

- Gérer les comptes, les groupes et leurs membres.
- Enregistrer des dépenses communes et répartir leur coût équitablement ou selon des parts personnalisées.
- Consulter les soldes et les dettes entre membres, puis simplifier les remboursements.
- Convertir les devises étrangères en DZD avec Frankfurter et mettre les taux en cache en base de données.

## Technologies retenues

| Domaine | Technologie |
| --- | --- |
| Frontend | React, Vite, Axios |
| Backend | Python, Django REST Framework |
| Base de données | PostgreSQL |
| Authentification | JWT |
| API externe | Frankfurter |
| Hébergement frontend | Vercel ou Cloudflare Pages |
| Hébergement backend | Render |
| Documentation API | `/docs` |

Cette structure prépare le dépôt ; elle ne contient pas encore d'application exécutable. Les dépendances et commandes de lancement seront précisées lorsque les applications frontend et backend seront initialisées.

## Organisation du dépôt

- `frontend/` : application React/Vite et ses tests.
- `backend/` : API Django REST Framework, configuration et tests backend.
- `tests/` : tests transverses ou d'intégration entre les deux applications.
- `docs/uml/` : diagrammes UML et leurs sources.
- `docs/SPRINT_1.md` et `docs/SPRINT_2.md` : propositions de périmètre et critères d'acceptation.
- `docs/GIT_WORKFLOW.md` : conventions de branches, commits et Pull Requests.
- `.github/` : modèles d'Issues et de Pull Requests.
- `.env.example` : inventaire des variables d'environnement, sans secret réel.

## Précision financière et exigences fonctionnelles

- Utiliser `Decimal` pour tous les montants et calculs financiers ; ne jamais utiliser `float`.
- Vérifier que la somme des parts correspond au montant de la dépense avant de l'enregistrer.
- Implémenter et tester l'algorithme de simplification des dettes afin de réduire le nombre de transactions.
- Convertir les devises vers le DZD à partir des taux Frankfurter et mettre en cache ces taux dans PostgreSQL.
- Documenter l'API sur `/docs`, couvrir les règles métier par des tests et livrer les diagrammes UML demandés par le cahier des charges du module.

## Préparer l'environnement local

Prérequis à installer sur votre poste : Git, Node.js (version LTS), Python (version retenue par l'équipe), et PostgreSQL.

Ce dépôt de cadrage ne contient pas encore `package.json` ni `manage.py` : il n'est donc pas encore exécutable. Après l'initialisation des deux applications :

1. Créer une base PostgreSQL locale et renseigner les paramètres dans `backend/.env`.
2. Utiliser `.env.example` comme inventaire, mais ne copier dans `frontend/.env.local` que `VITE_API_BASE_URL`. Les clés et paramètres backend ne doivent jamais être placés dans le frontend.
3. Dans PowerShell, installer et démarrer le backend :

   ```powershell
   py -m venv backend\.venv
   .\backend\.venv\Scripts\Activate.ps1
   python -m pip install -r backend\requirements.txt
   python backend\manage.py migrate
   python backend\manage.py runserver
   ```

4. Dans un autre terminal PowerShell, installer et démarrer le frontend :

   ```powershell
   Set-Location frontend
   npm install
   npm run dev
   ```

Ces commandes supposent que le projet Django et le projet Vite, leurs fichiers de dépendances et la configuration PostgreSQL ont déjà été créés. Ils seront ajoutés par l'équipe au début du développement ; aucun squelette d'application ni choix de dépendances supplémentaires n'est imposé ici.

## Travail d'équipe

La branche `main` est réservée aux versions stables ; `develop` rassemble le développement intégré. Chaque changement se fait sur une branche dédiée et est proposé à `develop` par Pull Request. Consultez [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) pour les conventions et la procédure.

## Suivi du projet

Créer manuellement un GitHub Project de type Kanban avec les colonnes `À faire`, `En cours`, `En revue` et `Terminé`. Les fichiers de Sprint fournissent une base de découpage ; l'équipe pourra créer les Issues correspondantes et les affecter après accord sur les tâches.

## Déploiement

Le déploiement cible est un frontend sur Vercel ou Cloudflare Pages et un backend sur Render. Les comptes, variables/secrets de déploiement, services et protections de branches doivent être configurés manuellement dans GitHub et chez les hébergeurs. Aucune clé ni aucun secret de déploiement ne doit être ajouté au dépôt.
