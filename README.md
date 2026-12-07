# Neapol 11–16.12.2026 – aplikacja na iPhone (PWA)

## Uruchomienie na GitHub Pages (ok. 5 minut)
1. Zaloguj się na github.com → **New repository** → nazwa np. `neapol` → **Public** → **Create repository**.
2. Na stronie repozytorium kliknij **uploading an existing file** (lub *Add file → Upload files*).
3. Rozpakuj ZIP na komputerze i **przeciągnij całą zawartość folderu** (index.html, app.js, data.js, style.css, sw.js, manifest.json, README.md oraz folder `icons`) → **Commit changes**.
   Nie kopiuj kodu przez schowek / edytor – wgrywaj pliki, żeby nie zepsuć znaków.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → **Save**.
5. Po 1–2 min strona będzie pod adresem: `https://TWOJ-LOGIN.github.io/neapol/`

## Instalacja na iPhonie
1. Otwórz adres w **Safari**.
2. Przycisk **Udostępnij** → **Do ekranu początkowego** → **Dodaj**.
3. Otwórz aplikację z ikony i **przejrzyj każdy dzień i mapę z Wi-Fi** – wtedy zapisze się do użytku offline.

## Aktualizacja planu
- Zmieniasz dane w `data.js` (godziny, ceny, opisy, współrzędne).
- W `sw.js` podnieś wersję: `napoli-v1` → `napoli-v2`.
- Wgraj zmienione pliki na GitHub. Na iPhonie zamknij i otwórz aplikację (czasem 2 razy).

## Uwagi
- Współrzędne punktów są przybliżone – nawigacja Google/Apple Maps prowadzi do pinezki.
- Mapa w trybie offline pokazuje tylko te fragmenty, które były wcześniej oglądane online.
- Ptaszki na liście „Do zrobienia” zapisują się tylko na tym telefonie.
