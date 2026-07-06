# Cannes Adventure 2026

Statisk mobilvenlig PWA til GitHub Pages.

## GitHub Pages

1. Opret et GitHub-repo, og læg denne mappe i repoet.
2. Commit filerne.
3. Gå til `Settings -> Pages`.
4. Vælg `Deploy from a branch`.
5. Vælg branch `main` og folder `/docs`.
6. Send den offentlige GitHub Pages-URL til de fire iPhones.

Telefonerne behøver ikke Tailscale. De skal bare åbne den offentlige HTTPS-URL fra GitHub Pages og kan derefter føje appen til hjemmeskærmen.

## Lokal data

Afkrydsninger gemmes i browserens `localStorage` pr. valgt iPhone-profil. Der er ingen backend og ingen sync i v1.
