# Portfolio — Ngono Ngono Cécile Stéphane / HubTech

Site statique (HTML/CSS/JS pur, aucune installation ni build nécessaire).
Bilingue FR/EN, thème clair/sombre, timeline animée, CV téléchargeable.

## Structure

```
index.html              → la page unique du portfolio
assets/css/style.css    → tous les styles (thème clair + sombre)
assets/js/i18n.js       → dictionnaire de traduction FR/EN
assets/js/main.js       → logique (langue, thème, animations au défilement, menu mobile)
assets/img/             → photos, logo HubTech, captures des projets
assets/cv/              → CV téléchargeable (PDF)
```

## Déployer sur Vercel via GitHub

1. Crée un nouveau dépôt sur GitHub (public ou privé).
2. Dans ce dossier, en local :
   ```
   git init
   git add .
   git commit -m "Portfolio v2"
   git branch -M main
   git remote add origin https://github.com/<ton-compte>/<nom-du-depot>.git
   git push -u origin main
   ```
3. Va sur [vercel.com](https://vercel.com), connecte-toi avec ton compte GitHub.
4. "Add New… → Project", choisis le dépôt.
5. Ne change aucun réglage (site statique détecté automatiquement) — "Deploy".

## Mettre à jour le site plus tard

```
git add .
git commit -m "Description du changement"
git push
```
Vercel redéploie automatiquement à chaque push sur `main`.

## Pour remplacer le CV

Génère un nouveau PDF et remplace le fichier
`assets/cv/CV-Cecile-Stephane-Ngono-Ngono.pdf` en gardant exactement le même nom.
