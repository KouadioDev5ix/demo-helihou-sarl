# HELIHOU SARL — Site vitrine

Next.js 16 · Tailwind CSS 4 · Motion (animations au scroll) · pnpm

## Démarrer

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build && pnpm start
```

## Personnaliser

Tout le contenu (numéro WhatsApp, adresse, e-mail, services, témoignages, étapes) est dans
`src/lib/site.ts`. Les images sont dans `public/images/`.

- Le formulaire de devis ouvre WhatsApp avec un message pré-rempli (`wa.me`).
- Les témoignages fournis sont des exemples : remplacez-les par de vrais avis clients.
