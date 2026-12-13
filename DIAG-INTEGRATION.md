# Diag IA — intégration chez les réseaux

Le diagnostic vit sur `agsandco.fr/diag` et se diffuse de trois façons, de la plus
simple à la plus intégrée. Aucune des trois ne demande d'accès au site du réseau
au-delà d'un copier-coller.

## 1. Lien direct (RNR, RBA, newsletter, LinkedIn)

```
https://www.agsandco.fr/diag?src=rnr   ← Rouen Normandie Rugby
https://www.agsandco.fr/diag?src=rba   ← Rouen Business & Audace
```

Le paramètre `src` sert au suivi GA4 (`diag_result`) et active le co-branding
(logo du réseau sur l'en-tête, mention « Proposé par AGS & Co, membre du réseau… »).
Un `src` inconnu retombe sur le diag sans co-branding.

## 2. Iframe intégrée (site ou portail membre du réseau)

```html
<iframe
  src="https://www.agsandco.fr/diag?embed=1&src=rba"
  title="Diag IA — diagnostic de maturité, AGS & Co"
  width="100%" height="820" style="border:0;border-radius:1.25rem"
  loading="lazy"></iframe>
```

`embed=1` retire les marges d'en-tête ; la page reste complète (quiz, score,
rapport, prise de rendez-vous).

## 3. Widget bouton flottant (une ligne chez le réseau)

```html
<script src="https://www.agsandco.fr/diag/widget.js" data-src="rnr" defer></script>
```

Le widget affiche un bouton « Diag IA · 3 min » et ouvre le diagnostic en
plein écran (fenêtre sur ordinateur), sans quitter le site du réseau.

## Ce qu'il faut côté AGS

- **Suivi** : GA4 reçoit `diag_result` (paramètre `src`) à l'affichage du score
  et `generate_lead` (form `diag`) à l'envoi du formulaire de rapport.
- **Rapports envoyés** : le formulaire passe par le même endpoint Formspree que
  le calculateur (réponses complètes dans l'email, PDF à renvoyer sous 24 h).
- **Synthèse IA** : la route `/api/diag` appelle Mistral quand la variable
  d'environnement `MISTRAL_API_KEY` est configurée sur Vercel ; sinon elle répond
  avec la synthèse déterministe de repli. Rien ne bloque le visiteur dans les
  deux cas.
- **Nouveau réseau** : ajouter une entrée dans `diag.networks`
  (`src/data/diag.ts`), le logo officiel dans `public/ecosysteme/`, et le slug
  dans la liste blanche de `src/app/(diag)/diag/page.tsx`.

## À valider avant diffusion

- La mention de co-branding (« Proposé par AGS & Co, membre du réseau… ») par
  chaque réseau : ils restent des adhésions, jamais des partenaires, et rien ne
  doit laisser croire qu'ils recommandent AGS.
- Le logo du réseau est affiché tel quel, jamais recoloré.
