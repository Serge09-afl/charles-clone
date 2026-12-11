# Clone de charles.co en Next.js

## Lancer en local
    npm install
    npm run dev        # http://localhost:3000

## Déployer sur Vercel
1. Pousser ce dossier sur GitHub.
2. Sur vercel.com : "Add New > Project", choisir le dépôt. Next.js est détecté automatiquement.
3. Cliquer sur Deploy.

## Où modifier quoi
- lib/data.ts : tous les textes (menus, étapes, médecins, avis, articles)
- components/ : une section de la page = un fichier
- app/globals.css : couleurs (variables en haut du fichier) et mise en page
- components/Placeholder.tsx : remplacer par de vraies images (next/image + dossier public/images)
