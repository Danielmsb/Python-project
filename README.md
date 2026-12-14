# Python 30 jours — Apprendre en pratiquant

Parcours progressif de 30 jours pour débuter en Python, avec leçons structurées, QCM corrigés, exercices vérifiés dans le navigateur (Pyodide), laboratoire multi-fichiers et système de gamification (XP, rangs, séries et badges).

## Contenu

- **30 journées de cours** : des bases jusqu'aux premières notions de programmation orientée objet.
- **Pratique intégrée** : éditeur Python et terminal interactif directement dans le navigateur grâce à Pyodide.
- **QCM & Exercices** : QCM avec explications, exercices avec vérification automatique, et défi quotidien.
- **Gamification** : points d'expérience (XP), rangs, séries de jours consécutifs, bonus matin/soir et badges.
- **Laboratoire multi-fichiers** : créer, renommer, supprimer, importer et exporter des fichiers `.py`.
- **Sauvegarde locale** : progression enregistrée dans `localStorage` avec export/import JSON.

## Déploiement sur GitHub Pages

1. Pousser le contenu de ce dossier à la racine (ou dans `/docs`) d'un dépôt GitHub.
2. Dans **Settings → Pages**, choisir la branche (`main`) et le dossier cible, puis enregistrer.
3. Le fichier `coi-serviceworker.js` active automatiquement l'isolation cross-origin (`COOP`/`COEP`) sur GitHub Pages afin que `input()` fonctionne dans le terminal intégré.
4. Le fichier `.nojekyll` évite tout traitement Jekyll inutile sur les fichiers statiques.

*(Note : le fichier `_headers` est conservé pour la compatibilité avec Netlify / Cloudflare Pages.)*

## Utilisation locale

Ouvrir `index.html` dans un navigateur moderne (ou via un serveur local HTTPS/localhost). Une connexion Internet est nécessaire lors de la première exécution pour charger Pyodide.
