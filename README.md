# DEMO — DO NOT PROMOTE TO PRODUCTION

> **Ten katalog jest jednorazowy.** Służy wyłącznie do oceny edytora przez Maję.
> Po decyzji (ADR 0001) ten katalog zostanie usunięty.
> Scaffold produkcyjny startuje od zera w Phase 2 (scaffold).

---

## Co to jest

Minimalne demo Astro 6 + Sanity Studio z polskim interfejsem. Maja testuje tu edytor CMS przed podjęciem decyzji Decap vs Sanity. To **nie jest** docelowa strona — to narzędzie do oceny UX edytora.

**Kluczowa różnica vs Decap:** Treści w Sanity żyją w chmurze Sanity (nie w git). Edytor jest znacznie bogatszy (real-time preview, współpraca), ale wiąże się z zależnością od zewnętrznego serwisu.

---

## Jak uruchomić lokalnie

Wymagania: Node 22+ (`.nvmrc: 22`), pnpm lub npm.

1. **Utwórz projekt Sanity** (jeśli jeszcze nie masz):
   ```bash
   npx sanity@latest init
   ```
   Skopiuj wygenerowany `projectId`.

2. **Skonfiguruj zmienne środowiskowe:**
   ```bash
   cp .env.example .env
   # Otwórz .env i wklej swój Sanity projectId:
   # PUBLIC_SANITY_PROJECT_ID=twoj-project-id
   ```

3. **Instalacja zależności i uruchomienie:**
   ```bash
   pnpm install
   pnpm dev
   # albo: npm install && npm run dev
   ```

Strona dostępna na `http://localhost:4321`.
Sanity Studio na `http://localhost:4321/admin/` — zaloguj się przez email (magic link) lub Google.

---

## Deploy na Cloudflare Pages (PW wykonuje ręcznie)

1. **Utwórz projekt Sanity** na [sanity.io/manage](https://sanity.io/manage) (free tier — do 10k dokumentów).

2. **Skopiuj Project ID** ze strony projektu na sanity.io.

3. **Podmień placeholder w `astro.config.mjs`:**
   Znajdź linię `projectId: 'PLACEHOLDER_PROJECT_ID'` i podmień na realny ID.

4. **Utwórz repozytorium GitHub** (np. `pawelw/maja-cranio-demo-sanity`), wypchnij kod.

5. **Połącz z Cloudflare Pages:**
   - Wejdź na [pages.cloudflare.com](https://pages.cloudflare.com)
   - Nowy projekt → Połącz z GitHub → wybierz repo
   - Build command: `npm run build` (albo `pnpm build`)
   - Build output directory: `dist`
   - Environment variables:
     - `NODE_VERSION = 22`
     - `PUBLIC_SANITY_PROJECT_ID = twoj-project-id`
   - Kliknij Deploy

6. **Zezwól Cloudflare Pages na CORS w Sanity:**
   - Wejdź na [sanity.io/manage](https://sanity.io/manage) → Twój projekt → API → CORS Origins
   - Dodaj `https://<twoj-project>.pages.dev`

7. **Dodaj przykładowy post (WAŻNE — krok ręczny):**
   Po deploy zaloguj się do Studio na `https://<project>.pages.dev/admin/`, dodaj jeden post:
   - Tytuł: `Witaj na demo Sanity`
   - Opis: krótkie neutralne zdanie PL (bez 'leczy', 'uzdrowienie', 'diagnozuje')
   - Treść: 2-3 akapity w spokojnym tonie (wzorzec: "Ciało pamięta. Praca jest delikatna.")
   - Kliknij Publish

8. **Zweryfikuj:**
   - `https://<project>.pages.dev/` — strona główna z listą wpisów
   - `https://<project>.pages.dev/admin/` — Sanity Studio po polsku

9. **Zapisz URL deploy** — przyda się do emaila do Maji i do ADR 0001.

---

## Sanity vs Decap — co Maja porównuje

| | Decap CMS | Sanity Studio |
|---|---|---|
| Logowanie | GitHub OAuth | Email magic link lub Google SSO |
| Treści w... | Git repo (plik .md) | Chmura Sanity |
| Interfejs | Prostszy, bardziej "formularzowy" | Bogatszy, bardziej "desktopowy" |
| Real-time preview | Nie (rebuild po publish) | Tak (Presentation tool) |
| Historia wersji | Git history | Sanity document history |
| Zależność od vendora | Brak (open source, treści w git) | Tak (Sanity jako SaaS) |
| Koszt | 0 PLN | 0 PLN na free tier (do 10k docs) |

---

## Struktura plików

```
demos/sanity/
├── schemas/
│   ├── index.ts         # eksport wszystkich schema types
│   └── post.ts          # schemat dokumentu Post z voice hintem
├── src/
│   └── pages/
│       ├── admin/
│       │   └── [...params].astro  # Sanity Studio mounting page
│       └── index.astro  # strona główna (GROQ query → lista wpisów)
├── sanity.config.ts     # konfiguracja Studio (polishLocale, structure, vision)
├── astro.config.mjs     # Astro 6, output: static, @sanity/astro integration
├── tsconfig.json        # extends astro/tsconfigs/strict + react jsx
├── package.json         # astro@^6.3.3, @sanity/astro@^3, sanity@^3, react@^18
├── .env.example         # PUBLIC_SANITY_PROJECT_ID=
├── .nvmrc               # Node 22
└── .gitignore
```

---

## Uwagi dla Maji

- Interfejs Sanity Studio ma **polskie tłumaczenie** (`@sanity/locale-pl-pl`).
- Edytując treści: **bez słów** "leczy", "wyleczy", "uzdrowienie", "diagnozuje" — masz podpowiedź w schemacie.
- Sanity ma **bogatszy edytor** niż Decap — bloki, drag&drop, podgląd na żywo.
- Jeśli coś nie zadziała — to demo, **nic prawdziwego nie zepsujesz**. Napisz do PW.

---

_Po zakończeniu oceny (call z PW), ten katalog zostanie usunięty. Scaffold produkcyjny rusza od zera._
