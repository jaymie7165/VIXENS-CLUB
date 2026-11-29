# Vixens Cabaret web

Statický web servírovaný malým Node serverem (bez závislostí).

## GitHub
1. Rozbal ZIP, vytvoř nový repozitář a nahraj všechny soubory (včetně složky `public`).

## Railway
1. New Project > Deploy from GitHub repo > vyber repozitář.
2. Railway sám zjistí Node a spustí `npm start`. Pak v Settings > Networking dej Generate Domain.

## Úpravy
- Texty, ceny, program: `public/index.html` a pole `EV` / `M` v `public/script.js`.
- Fotky a logo dej do `public/img/` a odkazuj na `/img/nazev.jpg`.
- Barvy: proměnné na začátku `public/index.html` (sekce `:root`).

## Logo
Nahraj logo jako `public/img/logo.png` (nejlépe průhledné PNG). Zobrazí se v menu, v hero sekci i jako ikona záložky. Bez souboru se zobrazí jen textový nápis.

Galerie: nahraj fotky jako `public/img/g1.jpg` až `g5.jpg`. Bez nich se zobrazí barevné přechody.
