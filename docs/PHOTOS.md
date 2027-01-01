# Photographies

Originaux intacts dans `brand/photos/evenements/`, versions du site dans `public/photos/`. Seuls recadrage, réduction et compression sont permis.

| Photo | Emplacement | À confirmer avant publication |
|---|---|---|
| Evens, événement professionnel (cadré sur lui seul) | Hero de l’accueil (`hero.photo`, `src/data/home.ts`) | Rien. Utilisation libre confirmée par Yohann Boulanger par e-mail, à condition de mentionner « by-photographe » sur chaque support. |
| Evens, rencontre du Rouen Normandie Rugby | `/a-propos` (`ecosystem.photo`, `src/data/home.ts`) | Rien. Photo prise par Naomie. Le logo du club est visible : ne pas parler de partenariat. |

- La photo d’origine montre aussi Naomie et d’autres personnes : ne pas la publier en entier (demande d’Evens, 1er janvier 2027). Le crédit du photographe reste écrit sous l’image.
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
