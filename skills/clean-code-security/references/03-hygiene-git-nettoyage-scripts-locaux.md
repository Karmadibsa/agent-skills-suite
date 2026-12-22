# 03 — Hygiène Git, Nettoyage des Fichiers Morts & Scripts de Lancement Local

## 1. Zéro Fichier Mort & Nettoyage Systématique du Dépôt [N4]

### Le problème courant des IA

Une IA qui refait un module a tendance à garder `app_old.js`, `component_backup.tsx` ou 200 lignes commentées « au cas où ». Vite, on lit ou modifie le mauvais fichier.

### À faire

- Git est l'archive : supprimer un fichier remplacé (`git rm`) au lieu de le renommer en `*_old`, `*_backup`, `*_copy` ou `*_v2`. Ne pas supprimer un fichier non suivi par Git sans accord : rien ne permettrait de le retrouver.

- Pas de code commenté dans les fichiers versionnés : une fonctionnalité retirée est supprimée.

- Nettoyage sécurisé du dépôt (Sécurité Git) : Ne pas lancer `git clean -fdx` à l'aveugle : il efface définitivement les fichiers ignorés, dont `.env` et une base SQLite locale. Privilégier des commandes ciblées de suppression d'artefacts (ex. rimraf ou scripts de nettoyage explicites dans package.json / Makefile).

- Suppression des imports et fichiers orphelins : Vérifier après chaque refactorisation qu'aucun composant, utilitaire, type ou feuille de style inutilisé ne persiste dans l'arborescence src/.

- .gitignore complet dès l'initialisation : Configurer une exclusion stricte dès le premier commit pour éviter la pollution du dépôt.

### Modèle de .gitignore standardisé

```
# Dépendances
node_modules/
.pnpm-store/
vendor/
# Builds et artefacts
dist/
build/
out/
target/
*.exe
*.dll
*.so
# Variables d'environnement & Secrets
.env
.env.*
!.env.example
*.pem
*.key
*.p12
*.pfx
# Bases locales (données réelles) ; réautoriser une base de démonstration avec !chemin
*.sqlite
*.sqlite3
*.db
# Logs & Caches
*.log
npm-debug.log*
yarn-debug.log*
.eslintcache
.vite/
.next/
__pycache__/
*.pyc
# Fichiers système & Éditeurs
.DS_Store
Thumbs.db
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
.idea/
# Captures & Rapports de test
coverage/
cypress/videos/
cypress/screenshots/
.playwright/
```

### Modèle de .gitattributes minimal (Normalisation multi-OS)

Si le dépôt contient des scripts utilisés sur plusieurs systèmes, ajouter un `.gitattributes` à la racine pour qu'un `start.sh` modifié sous Windows reste exécutable sous Linux et macOS (fins de ligne `\r\n`) :

```
# Normalisation automatique des fins de ligne
* text=auto eol=lf
# Scripts Shell POSIX (forcing LF strict)
*.sh text eol=lf
# Batch Windows (forcing CRLF strict)
*.bat text eol=crlf
*.cmd text eol=crlf
```

## 2. Scripts de Lancement Local Propres à la Racine (1-Command Start) [N4]

### Principe d'accessibilité

Qui clone le projet doit pouvoir le lancer avec une commande ou un double-clic.

### Scripts à la racine (application à lancer en local)

Les exemples ci-dessous visent un projet Node.js avec Vite (port 5173) ; adapter la commande et le port. Une bibliothèque ou un site sans serveur n'en a pas besoin.

#### 1. Environnement Windows (start.bat)

Vérifie les prérequis, installe les dépendances et démarre :

```
@echo off
SETLOCAL EnableDelayedExpansion
echo =========================================
echo   Verification de l'environnement local
echo =========================================
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Node.js n'est pas installe. Veuillez l'installer avant de continuer.
    if "%CI%"=="" pause
    exit /b 1
)
for /f "tokens=*" %%v in ('node -v') do set NODE_VER=%%v
for /f "tokens=*" %%v in ('npm -v') do set NPM_VER=%%v
echo [INFO] Node.js: %NODE_VER% ^| npm: %NPM_VER%
if not exist "node_modules\" (
    echo [INFO] Premier lancement detecte.
    if exist "package-lock.json" (
        echo [INFO] Installation deterministe via npm ci...
        call npm ci
        if errorlevel 1 exit /b 1
    ) else (
        echo [INFO] Installation des dependances via npm install...
        call npm install
        if errorlevel 1 exit /b 1
    )
)
echo.
echo =========================================
echo   Demarrage de l'application (Dev)
echo =========================================
echo   URL Locale : http://localhost:5173
echo =========================================
echo.
call npm run dev
exit /b %ERRORLEVEL%
```

#### 2. Environnement Linux / macOS (start.sh)

Exécutable (`chmod +x start.sh`), avec `set -euo pipefail` :

```
#!/usr/bin/env bash
set -euo pipefail
echo "========================================="
echo "  Vérification de l'environnement local"
echo "========================================="
if ! command -v node &> /dev/null; then
    echo "[ERREUR] Node.js n'est pas installé." >&2
    exit 1
fi
echo "[INFO] Node.js: $(node -v) | npm: $(npm -v)"
if [ ! -d "node_modules" ]; then
    echo "[INFO] Premier lancement détecté."
    if [ -f "package-lock.json" ]; then
        echo "[INFO] Installation déterministe via npm ci..."
        npm ci
    else
        echo "[INFO] Installation des dépendances via npm install..."
        npm install
    fi
fi
echo ""
echo "========================================="
echo "  Démarrage de l'application (Dev)"
echo "========================================="
echo "  URL Locale : http://localhost:5173"
echo "========================================="
echo ""
exec npm run dev
```

#### 3. Commandes standardisées (package.json / Makefile)

Proposer ces quatre commandes quand elles ont un sens :

| Commande | Rôle & Action | Exécuté en arrière-plan |
| --- | --- | --- |
| dev | Démarrer l'environnement local de développement avec rechargement à chaud (HMR). | Serveur de dev (ex. Vite, Next, Express) |
| test | Lancer l'ensemble de la suite de tests automatisés (unitaires et intégration). | Test runner (ex. Vitest, Jest, PyTest) |
| build | Compiler la version de production, vérifier le typage et générer les bundles. | Compilateur (ex. tsc, build scripts) |
| clean | Purger intégralement les caches, dossiers de build temporaires et artefacts générés. | Scripts de nettoyage système |

Exemple d'implémentation dans package.json :

```
{
  "scripts": {
    "dev": "vite",
    "test": "vitest run",
    "build": "tsc -b && vite build",
    "clean": "rimraf dist build .vite .eslintcache node_modules/.cache"
  }
}
```

## 3. Discipline Git : Commits Atomiques & Versioning SemVer [N4]

### Commits atomiques

Un commit porte une seule modification logique ; ne pas mélanger refactoring, fonctionnalité et correction.

### Convention de messages (Conventional Commits 1.0.0)

Structure `<type>(<périmètre>): <description>`. La [spécification 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) définit `feat` et `fix` et autorise d'autres types, comme ceux de la convention Angular (`build`, `chore`, `ci`, `docs`, `style`, `refactor`, `perf`, `test`) :

- feat(budget): ajout de l'import CSV avec prévisualisation

- fix(auth): vérification du propriétaire avant lecture du dossier

- refactor(core): extraction du calcul de TVA dans le domaine

- docs(readme): ajout de la commande de démarrage start.bat

- chore(clean): suppression des fichiers obsolètes post-migration

- perf(db): indexation des requêtes de recherche utilisateur

- test(auth): ajout des tests d'intégration du flux OAuth2

- ci(github): ajout du workflow de vérification automatisée des PRs

### Protection de la branche principale

À plusieurs, ou quand `main` part en production automatiquement :

- pas de commit direct sur `main` ;

- branches nommées `feat/nom` ou `fix/nom` ;

- tests et linter au vert avant de fusionner.

Seul sur un petit projet, commiter sur `main` peut suffire ; suivre l'usage du dépôt.

## 4. Grille de Validation QA Propreté & Lancement

Avant une livraison, pour les points qui ont un objet :

| # | Point de contrôle | Critère d'acceptation | Validé |
| --- | --- | --- | --- |
| 1 | Absence de fichiers morts | Aucun fichier comportant les suffixes _old, _backup, _copy ou _v2 dans le dépôt. | [ ] |
| 2 | Nettoyage du code | Absences de blocs de code commenté et d'imports inutilisés dans l'arborescence src/. | [ ] |
| 3 | Étanchéité du .gitignore | Aucun artefact (node_modules/, dist/, .env, .DS_Store) n'est suivi par Git. | [ ] |
| 4 | Script Windows (start.bat) | Lancement à froid fonctionnel sur environnement Windows sans intervention manuelle. | [ ] |
| 5 | Script POSIX (start.sh) | Exécutable (+x), configuré avec set -euo pipefail et fonctionnel sous Linux / macOS. | [ ] |
| 6 | Interface à 4 commandes | Présence et fonctionnement effectif des scripts dev, test, build et clean. | [ ] |
| 7 | Discipline des Commits | Historique conforme à la spécification Conventional Commits 1.0.0 avec commits atomiques. | [ ] |
