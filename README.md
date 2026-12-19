# 🌍 ColocDZ

> Application collaborative de gestion et de partage des dépenses entre colocataires ou membres d'un groupe.

ColocDZ est un projet universitaire realise dans le cadre du module **Genie Logiciel**. L'application vise a simplifier le suivi des depenses communes, les remboursements entre membres et la conversion des devises vers le dinar algerien (DZD).

## 📑 Sommaire

- [Objectifs du projet](#objectifs-du-projet)
- [Fonctionnalites prevues](#fonctionnalites-prevues)
- [Architecture et technologies](#architecture-et-technologies)
- [Etat actuel du depot](#etat-actuel-du-depot)
- [Structure du projet](#structure-du-projet)
- [Prerequis](#prerequis)
- [Installation locale](#installation-locale)
- [Configuration des variables](#configuration-des-variables)
- [Qualite, tests et regles financieres](#qualite-tests-et-regles-financieres)
- [Documentation et suivi](#documentation-et-suivi)
- [Organisation Git](#organisation-git)
- [Deploiement](#deploiement)
- [Contribution](#contribution)

## 🎯 Objectifs du projet

- Faciliter l'organisation des depenses dans un groupe.
- Fournir une vue claire des soldes et des dettes de chaque membre.
- Reduire le nombre de remboursements necessaires.
- Garantir des calculs financiers fiables et reproducibles.
- Construire une application complete avec une API REST documentee.
- Respecter les pratiques professionnelles de travail en equipe sur GitHub.

## ✨ Fonctionnalites prevues

### 👤 Gestion des utilisateurs

- Inscription et authentification.
- Gestion de sessions avec JWT.
- Protection des ressources selon les droits de l'utilisateur.

### 👥 Gestion des groupes

- Creation d'un groupe de depenses.
- Ajout et retrait de membres.
- Consultation de l'activite propre a chaque groupe.

### 💸 Depenses et remboursements

- Ajout d'une depense commune.
- Repartition equitable ou personnalisee.
- Verification de la somme des parts avant validation.
- Calcul des soldes de chaque membre.
- Simplification des dettes afin de minimiser les transactions.
- Consultation de l'historique des remboursements.

### 💱 Conversion des devises

- Conversion d'une devise vers le DZD avec l'API publique [Frankfurter](https://frankfurter.dev/).
- Mise en cache des taux de change dans PostgreSQL.
- Identification du taux utilise dans une conversion.
- Tests des comportements en cas de taux absent ou d'API indisponible.

## 🏗️ Architecture et technologies

| Domaine | Technologie retenue |
| --- | --- |
| Interface utilisateur | React |
| Outils frontend | Vite, Axios |
| API | Python, Django REST Framework |
| Authentification | JWT |
| Base de donnees | PostgreSQL |
| Documentation API | Swagger/OpenAPI via `/docs` |
| API externe | Frankfurter |
| Frontend | Vercel ou Cloudflare Pages |
| Backend | Render |

```text
Navigateur
   |
   | HTTP/JSON avec Axios
   v
API Django REST Framework
   |
   +--> PostgreSQL
   |
   +--> API Frankfurter
```

Le frontend ne doit contenir aucune cle backend ou secret. Toutes les operations sensibles sont realisees par l'API.

## 🚧 Etat actuel du depot

Le depot contient actuellement la base professionnelle du projet :

- documentation principale ;
- conventions Git ;
- fichiers de Sprint ;
- emplacements UML ;
- tests prevus ;
- structures frontend et backend ;
- modeles d'Issues et de Pull Request ;
- exemples de variables d'environnement.

Le projet React/Vite et le projet Django ne sont pas encore initialises. Par consequent, `package.json`, `manage.py`, les migrations, les composants React et les endpoints ne sont pas encore disponibles. Les commandes de lancement de ce README doivent etre utilisees apres initialisation des applications.

## 📁 Structure du projet

```text
ColocDZ/
├── .github/
│   ├── ISSUE_TEMPLATE/       # Modeles de signalement
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/
│   ├── apps/                 # Applications Django du domaine metier
│   ├── config/               # Configuration Django et DRF
│   ├── tests/                # Tests backend
│   └── requirements.txt      # Dependances backend
├── frontend/
│   ├── src/                  # Code React/Vite
│   └── tests/                # Tests frontend
├── tests/                    # Tests transverses ou d'integration
├── docs/
│   ├── uml/                  # Diagrammes UML et exports
│   ├── GIT_WORKFLOW.md       # Branches, commits et revues
│   ├── SPRINT_1.md
│   └── SPRINT_2.md
├── .env.example              # Exemple sans secret reel
├── .gitignore
└── README.md
```

## 🧰 Prerequis

- Git.
- Node.js en version LTS.
- npm.
- Python 3, avec `py` disponible sous Windows.
- PostgreSQL.
- Un navigateur moderne.
- Un compte GitHub pour les branches partagees et les Pull Requests.

Les versions exactes de Python, Node.js et des paquets seront figées par l'equipe lorsqu'elles seront officiellement retenues.

## 🚀 Installation locale

### 1️⃣ Recuperer le projet

```powershell
git clone https://github.com/melmela-amel/ColocDZ.git
Set-Location ColocDZ
git switch develop
```

### 2️⃣ Creer la base PostgreSQL

Creer une base locale dediee au projet, par exemple `colocdz`, ainsi qu'un utilisateur PostgreSQL. Ne committer jamais le mot de passe reel.

### 3️⃣ Preparer le backend

```powershell
py -m venv backend\.venv
.\backend\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
```

La commande ci-dessus devient complete lorsque les dependances Django, Django REST Framework, PostgreSQL, JWT et Swagger sont renseignees dans `backend/requirements.txt`.

Après initialisation de Django :

```powershell
python backend\manage.py migrate
python backend\manage.py runserver
```

### 4️⃣ Preparer le frontend

Cette étape nécessite d'avoir initialisé le projet dans `frontend/`.

```powershell
Set-Location frontend
npm install
npm run dev
```

## 🔐 Configuration des variables

Commencer avec [.env.example](.env.example). Ne jamais committer un fichier `.env`, `.env.local` ou un secret reel.

Le frontend ne conserve localement que les variables publiques nécessaires, comme `VITE_API_BASE_URL`. Les identifiants de base, la clé Django, les politiques JWT et les paramètres backend restent exclusivement dans l'environnement backend.

Exemples de données à configurer :

- clé Django ;
- hôtes autorisés ;
- URL PostgreSQL ;
- origines CORS ;
- durée des jetons JWT ;
- URL Frankfurter ;
- durée de validité du cache des taux.

## 🧪 Qualite, tests et regles financieres

L'implementation devra respecter les règles suivantes :

- utiliser `Decimal`, jamais `float`, pour les montants ;
- garder une politique d'arrondi explicite ;
- vérifier que la somme des parts couvre exactement la dépense ;
- conserver les soldes nets après simplification ;
- utiliser un algorithme déterministe de simplification des dettes ;
- demander ou cacher les taux Frankfurter lorsque possible ;
- définir le comportement en cas d'échec de l'API externe ;
- documenter les endpoints sur `/docs`.

Les tests devront couvrir au minimum :

- la validation des montants ;
- les répartitions équitable et personnalisée ;
- les sommes de parts invalides ;
- les soldes ;
- la simplification des dettes ;
- les conversions vers le DZD ;
- la validité et l'expiration du cache ;
- l'authentification, les autorisations et les erreurs API.

Les suites frontend et backend seront documentées avec leurs commandes exactes lors de l'initialisation des outils de test.

## 📚 Documentation et suivi

- [Workflow Git](docs/GIT_WORKFLOW.md)
- [Sprint 1](docs/SPRINT_1.md)
- [Sprint 2](docs/SPRINT_2.md)
- [Emplacement des diagrammes UML](docs/uml/README.md)

Le cahier des charges doit être utilisé comme source de vérité pour la liste exacte des diagrammes UML, les livrables de chaque Sprint et les critères d'acceptation.

GitHub Projects doit utiliser les colonnes suivantes :

1. À faire
2. En cours
3. En revue
4. Terminé

Les tâches doivent être représentées par des Issues reliées aux branches et aux Pull Requests.

## 🌿 Organisation Git

- `main` : version stable.
- `develop` : branche d'intégration.
- `feature/<nom>` : nouvelle fonctionnalité.
- `fix/<nom>` : correction.
- `hotfix/<nom>` : correction urgente.

Exemple :

```powershell
git switch develop
git pull origin develop
git switch -c feature/debt-simplification
```

Les commits suivent le format Conventional Commits :

```text
<type>(<portée>): <description>
```

Exemple : `feat(expenses): verifier la somme des parts`.

Chaque fonctionnalité doit être intégrée par Pull Request vers `develop`, revue par au moins un membre de l'équipe, puis validée par les tests. Une Pull Request vers `main` doit représenter une version stable.

## ☁️ Deploiement

Le déploiement cible utilise :

- **Frontend** : Vercel ou Cloudflare Pages ;
- **Backend** : Render ;
- **Base de donnees** : PostgreSQL hébergé ou un service compatible.

Avant le déploiement :

- renseigner les variables d'environnement sur l'hébergeur ;
- ne jamais mettre de secrets dans le dépôt ;
- autoriser explicitement l'origine du frontend dans le backend ;
- configurer HTTPS ;
- vérifier les migrations ;
- tester les appels `/docs` et les endpoints principaux ;
- vérifier que les environnements frontend et backend utilisent les bonnes URL.

Les paramètres de compte, secrets, fournisseurs PostgreSQL et domaines ne doivent pas être inventés : ils sont choisis et configurés manuellement par l'équipe.

## 🤝 Contribution

1. Lire [les conventions Git](docs/GIT_WORKFLOW.md).
2. Creer une branche depuis `develop`.
3. Faire des commits atomiques.
4. Ajouter les tests directement concernés.
5. Ouvrir une Issue ou lier l'Issue existante.
6. Completer le modèle de Pull Request.
7. Demander une revue sans se valider soi-même.
8. Fusionner uniquement après resolution des commentaires et des controles.
