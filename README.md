# Portfolio — Ngono Ngono Cécile Stéphane / HubTech

Site statique (HTML/CSS/JS pur, aucune installation ni build nécessaire).
Bilingue FR/EN, timeline animée, CV téléchargeable.

## Structure

```
index.html              → la page unique du portfolio
assets/css/style.css    → tous les styles
assets/js/i18n.js       → dictionnaire de traduction FR/EN
assets/js/main.js       → logique (langue, animation timeline, menu mobile)
assets/img/             → photo, logo HubTech, captures des projets
assets/cv/              → CV téléchargeable (PDF)
```

## Déployer sur Vercel via GitHub

1. Crée un nouveau dépôt sur GitHub (public ou privé), par exemple `portfolio`.
2. Dans ce dossier, en local :
   ```
   git init
   git add .
   git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/<ton-compte>/portfolio.git
   git push -u origin main
   ```
3. Va sur [vercel.com](https://vercel.com), connecte-toi avec ton compte GitHub.
4. Clique "Add New… → Project", choisis le dépôt `portfolio`.
5. Vercel détecte un site statique automatiquement — **ne change aucun réglage**
   (pas de build command, pas de framework à choisir). Clique "Deploy".
6. En moins d'une minute, ton site est en ligne sur une adresse `*.vercel.app`.
   Tu peux ensuite y relier un nom de domaine personnalisé si tu en as un.

## Mettre à jour le site plus tard

Modifie les fichiers, puis :
```
git add .
git commit -m "Description du changement"
git push
```
Vercel redéploie automatiquement à chaque push sur `main`.

## Pour remplacer le CV

Génère un nouveau PDF et remplace le fichier
`assets/cv/CV-Cecile-Stephane-Ngono-Ngono.pdf` en gardant exactement le même nom
(ou mets à jour le lien dans `index.html`, section `#cv`).
