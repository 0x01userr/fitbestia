# FITBESTIA — Aplikacja mobilna PWA (iPhone & Android)

Aplikacja fitness na iPhone (iOS Safari) oraz Android (Chrome) z logo **FITBESTIA**, do obliczania kalorii, liczenia dokładnego makro, skanowania kodów kreskowych/QR, gotowych posiłków z przepisami i śledzenia postępów.

## Funkcje
- **Dziennik kalorii i makro**: pierścień kalorii, Białko / Węglowodany / Tłuszcze, Błonnik / Cukry / Sól, ostatnio dodane produkty, kopiowanie dnia, edycja gramatury.
- **Skaner kodów kreskowych i QR**: obsługa aparatu w telefonie (EAN/UPC z Open Food Facts + kody QR posiłków FitBestia) oraz generator kodów QR dla dań.
- **Gotowe posiłki (16 przepisów) + Własne przepisy**: skalowanie porcji `0.5x–2x`, lista składników, instrukcja krok po kroku, wbudowany **timer kuchenny**, **ulubione ❤️**, **Auto-Jadłospis pod cel**, **Lista zakupów 🛒**.
- **Kalkulatory**: BMR / TDEE (Mifflin-St Jeor), makro pod cel, **1RM (siłownia)**, **BMI & % tkanki tłuszczowej (US Navy)**.
- **Postępy**: nawodnienie, waga, wykresy SVG (7/14/30 dni) oraz **eksport/import kopii zapasowej JSON**.

---

## Jak postawić aplikację na GitHub i GitHub Pages (za darmo z HTTPS)

> **Ważne:** GitHub Pages hostuje pliki statyczne (`index.html`, CSS, JS) przez **HTTPS**, dzięki czemu od razu działa **instalacja na iPhone i Android**, **skaner kodów kamerą**, **Open Food Facts API** oraz wszystkie funkcje aplikacji (dane zapisują się w pamięci telefonu z możliwością eksportu JSON). Pliki `.php` w folderze `api/` działają dodatkowo, jeśli wrzucisz projekt na hosting z PHP + MySQL.

### Krok 1: Utwórz repozytorium na GitHub
1. Wejdź na [github.com](https://github.com) i zaloguj się.
2. Kliknij **New repository** (zielony przycisk **New**).
3. Nazwij je np. `fitbestia`, ustaw **Public** i kliknij **Create repository** (nie zaznaczaj dodawania README).

### Krok 2: Wypchnij projekt z komputera na GitHub
Otwórz terminal (PowerShell) w folderze `c:\Users\pepcoxd\Desktop\fitbestia` i wpisz po kolei (podmień `TWOJ_NICK` na swoją nazwę użytkownika GitHub):

```powershell
git init
git add .
git commit -m "FitBestia PWA"
git branch -M main
git remote add origin https://github.com/0x01userr/fitbestia.git
git push -u origin main
```

### Krok 3: Włącz GitHub Pages
1. Na stronie swojego repozytorium na GitHub wejdź w **Settings** → w menu po lewej kliknij **Pages**.
2. W sekcji **Build and deployment** → **Source** wybierz **Deploy from a branch**.
3. W **Branch** wybierz `main` i folder `/ (root)`, a następnie kliknij **Save**.
4. Po ok. 1–2 minutach na górze pojawi się Twój adres HTTPS:
   `https://0x01userr.github.io/fitbestia/`

### Krok 4: Zainstaluj na telefonie jako aplikację
- **iPhone (Safari):** Wejdź na link `github.io`, kliknij **Udostępnij** → **Do ekranu początkowego**.
- **Android (Chrome):** Wejdź na link `github.io` i kliknij **Instaluj** (lub menu **⋮ → Zainstaluj aplikację**).

---

## Opcjonalnie: Backend PHP + MySQL (logowanie i synchronizacja między urządzeniami)
Jeśli przeniesiesz te same pliki na serwer z PHP 8+ i MySQL/MariaDB:
1. Zaimportuj `database/schema.sql`.
2. Uzupełnij dane połączenia w `config/config.php`.
3. Otwieraj aplikację przez HTTPS — frontend automatycznie wykryje aktywne PHP/MySQL i odblokuje logowanie/rejestrację w chmurze.
