# E-portfolio — Théo Vanroy

Site en ligne : https://theovanroy.github.io/e-portfolio/

E-portfolio réalisé pour le cours de Soft Skills (EPHEC, 2026-2027). Site statique de 5 pages :

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Ma vidéo | `video.html` |
| À propos de moi | `a-propos.html` |
| Ce qui me caractérise (forces, motivations, Ikigaï, DISC & AT, SWOT, axes) | `caracterise.html` |
| Mes expériences & compétences | `experiences.html` |

Styles communs dans `style.css`, interactions (onglets, cartes à ouvrir, Ikigaï cliquable, étapes) dans `script.js`.

## Mettre à jour

- **Photo** : ajouter une photo carrée nommée `photo.jpg` dans `assets/`. Tant qu'elle n'existe pas, l'avatar « TV » s'affiche.
- **Vidéo** : dans `video.html`, remplir `data-youtube-id=""` avec l'identifiant YouTube
  (pour `https://youtu.be/AbCdEf12345`, c'est `AbCdEf12345`).
- Ensuite : `git add -A`, `git commit -m "..."` et `git push`. GitHub Pages met le site à jour en une minute environ.
