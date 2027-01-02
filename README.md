# Lepto IO — Site vitrine

Site statique de présentation des projets du groupe **Lepto IO** : alternatives
européennes open source aux produits américains, axées sécurité,
confidentialité et souveraineté numérique.

## Structure

```
.
├── index.html          # Page principale (valeurs, projets, manifeste, contact)
├── confidentialite.html # Politique de confidentialité
├── conditions.html     # Conditions d'utilisation
├── css/
│   └── style.css       # Thème cybersécurité × Europe (fond nuit, bleu, accents rouges)
├── js/
│   ├── script.js       # Réseau animé (canvas), machine à écrire, compteurs, reveals
│   └── i18n.js         # Traductions EN / DE (le français est dans index.html)
├── assets/
│   └── favicon.svg
└── .github/workflows/deploy.yml  # Déploiement automatique GitHub Pages
```

Aucun build, aucune dépendance : HTML/CSS/JS pur, compatible GitHub Pages.

## Personnalisation rapide

- **Nom du groupe** : remplacer `Lepto IO` dans `index.html` (logo, footer, titre).
- **Liens GitHub / contact** : chercher `https://github.com/Lepto-io` et
  `lepto@frapp42.fr` dans `index.html`.
- **Avancement du projet Mail** : lu en direct sur `track.janus.ovh` (projet
  LeptoMail, voir `loadMailProgress()` dans `js/script.js`). Les valeurs `78`
  de `index.html` ne servent que de secours si le service est injoignable.
- **Phrases du hero** (effet machine à écrire) : tableau `phrases` en haut de
  `initTyping()` dans `js/script.js` (EN / DE : `hero.phrases` dans `js/i18n.js`).
- **Traductions** : le français se modifie dans `index.html`, l'anglais et
  l'allemand dans `js/i18n.js` (même clé que l'attribut `data-i18n`).

## Publication sur GitHub Pages

1. Créer un dépôt (ex. `lepto-io.github.io` pour un site d'organisation, ou
   `letpo-site` pour un site projet).
2. Pousser ces fichiers sur la branche principale :

   ```bash
   git init
   git add .
   git commit -m "Site vitrine Lepto IO"
   git branch -M main
   git remote add origin https://github.com/<organisation>/<depot>.git
   git push -u origin main
   ```

3. Sur GitHub : **Settings → Pages → Source : `GitHub Actions`** → Save.
   Le workflow `.github/workflows/deploy.yml` publie alors le site
   automatiquement à chaque push sur `main`.
4. Le site est en ligne sous `https://<organisation>.github.io/<depot>/`
   (ou `https://<organisation>.github.io` pour un dépôt `.github.io`).

> Astuce : pour un site d'organisation, créez le dépôt nommé exactement
> `<organisation>.github.io` — il sera servi à la racine du domaine Pages.

## Avant la mise en production

Avant toute mise en production : compléter les placeholders `[NOM DE L'ÉDITEUR]`,
`[ADRESSE POSTALE OU PAYS]` et `[ADRESSE DE CONTACT]` dans `confidentialite.html`
et `conditions.html` (obligatoire pour le RGPD et les API Google).

## Prévisualisation en local

Aucun serveur n'est requis : ouvrez `index.html` directement dans un
navigateur. Pour un serveur local :

```bash
python -m http.server 8080
# puis http://localhost:8080
```