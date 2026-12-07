# Neapol 11–16.12.2026 – aplikacja na iPhone (PWA) – wersja 3

## Aktualizacja repozytorium na GitHubie
1. Repozytorium → **Add file → Upload files**.
2. Przeciągnij WSZYSTKIE pliki i foldery z tego folderu (`index.html`, `app.js`, `data.js`, `style.css`, `sw.js`, `manifest.json`, `README.md`, foldery `icons` i **`vendor`** – nowy!) → **Commit changes**.
3. Po 1–2 min na iPhonie zamknij aplikację i otwórz ponownie (czasem 2×).
   Jeśli nadal widzisz starą wersję: Ustawienia → Safari → Zaawansowane → Dane witryn → usuń github.io, potem dodaj aplikację ponownie do ekranu początkowego.

## Co nowego w v3
- Zakładka 🌾 **Bez glutenu** – sprawdzone miejsca dla celiaka (z mapą, źródłami, godzinami, telefonami, „byliśmy”).
- **📖 Przewodnik dnia** na każdym dniu planu (kroki, ubiór, historia, na co uważać, opcje dla celiaka).
- Przy posiłkach w planie: linijka „🌾 Dla celiaka”.
- Naprawione mapy (biblioteka map lokalnie, kafelki zapasowe, przycisk „⟳ Odśwież”).

## Zmiany danych
Edytuj `data.js`, w `sw.js` podnieś `VERSION` (napoli-v3 → napoli-v4) i wgraj oba pliki.
