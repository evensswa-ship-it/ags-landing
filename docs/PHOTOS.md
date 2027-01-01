# Photographies

Originaux intacts dans `brand/photos/evenements/`, versions du site dans `public/photos/`. Seuls recadrage, réduction et compression sont permis.

| Photo | Emplacement | À confirmer avant publication |
|---|---|---|
| Evens et Naomie, événement professionnel | Hero de l’accueil (`hero.photo`, `src/data/home.ts`) | Accord de Johann Boulanger pour un usage sur un site commercial, recadrage compris. Accord des autres personnes reconnaissables. |
| Evens, rencontre du Rouen Normandie Rugby | `/a-propos` (`ecosystem.photo`, `src/data/home.ts`) | Auteur de la photo. Le logo du club est visible : ne pas parler de partenariat. |

- La signature du photographe, en bas à droite de la première photo, n’est jamais coupée. Le crédit est aussi écrit sous l’image.
- Les portraits professionnels d’Evens et Naomie (`public/team/`) ne sont pas remplacés.

## Mettre la photo de l’atelier

1. Obtenir l’accord du photographe et des personnes visibles. Pas de photo de networking présentée comme un atelier, aucun nom de client ou de partenaire sans validation.
2. Ranger l’original dans `brand/photos/evenements/`, puis une version WebP (1 200 px de large) dans `public/photos/`.
3. Dans `src/data/ateliers-config.ts`, remplacer `null` :

```ts
export const workshopPhoto: PhotoData | null = {
  src: '/photos/atelier.webp',
  width: 1200,
  height: 800,
  alt: '<ce que montre la photo>',
  credit: 'Photo : <nom>',
}
```

Elle apparaît sur l’accueil et sur `/ateliers-ia`. Avec `null`, rien ne s’affiche et aucun vide n’est visible.
