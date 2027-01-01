# Vidéos YouTube

Rien n’est importé de la chaîne : chaque vidéo est choisie par Evens, puis ajoutée à la main dans `src/data/videos.ts`.

## Ajouter une vidéo

1. Evens donne le lien YouTube. Le titre, la date et la durée sont repris tels quels sur YouTube.
2. Enregistrer la vraie miniature (`https://i.ytimg.com/vi/<identifiant>/maxresdefault.jpg`) en WebP, 1280 × 720, dans `public/videos/<identifiant>.webp`.
3. Ajouter une fiche dans la liste `all` :

```ts
{
  id: '<11 caractères après v=>',
  url: 'https://www.youtube.com/watch?v=<identifiant>',
  title: '<titre exact>',
  description: '<une phrase>',
  date: 'AAAA-MM-JJ',
  duration: '4:32',
  category: 'decouvrir', // usages, agents, strategie, demonstrations, veille
  thumbnail: { src: '/videos/<identifiant>.webp', width: 1280, height: 720 },
  featured: true,
  order: 1,
  published: true,
}
```

4. Lancer `node scripts/tester.mjs`, livrer un aperçu, attendre l’accord d’Evens.

## Où elle s’affiche

- `published: false` : nulle part.
- `featured: true` : section « L’IA, parlons-en. » de l’accueil. Une seule vidéo à la fois.
- `/ressources` : la rubrique apparaît à partir de trois vidéos publiées, par catégorie, sans catégorie vide.
- Article de blog : bloc `{ type: 'video', id: '<identifiant>' }`. Autre page : composant `VideoPlayer` avec `findVideo('<identifiant>')`.

## Confidentialité et mesure

- Aucun appel à YouTube avant la lecture. Le visiteur accepte au moment de lire, ou par le service `youtube` s’il est ajouté un jour dans Axeptio. Lecteur `youtube-nocookie.com`.
- Événements GA4 : `video_open` (clic sur lecture), `video_play` (lecteur chargé), `video_youtube` (ouverture sur YouTube).
- À la publication de la première vidéo : ajouter YouTube à la page Cookies.
