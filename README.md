# assetin design kit

Zdieľané brand tokeny, CSS primitívy a logá pre appky AssetinSpace.
Zdroj brandu: ArchiveApp (`frontend/src/styles.css`) · rozhodnutie **D-070**
v `AIMviewer/DECISIONS.md` · inšpirácia architektúrou: [That Open Company](https://github.com/ThatOpen/engine_ui-components) (tokens-first, CSS custom properties).

**Showcase:** otvor [`index.html`](index.html) v prehliadači — živé ukážky farieb,
typografie, tlačidiel, inputov, kariet a badges v light aj dark režime.

## Štruktúra

| Súbor | Vrstva | Načo |
|---|---|---|
| `css/tokens.css` | 0 — tokeny | CSS custom properties (`--ds-*`): farby, typografia, radius, spacing, touch targets. Light (`:root`) + dark (`.dark` / `[data-theme="dark"]`). **Zdroj pravdy.** |
| `tokens.json` | 0 — tokeny | Strojovo čitateľná kópia tokenov (skripty, generátory, ETL). Drž v sync s `tokens.css`. |
| `css/archive.css` | 1a — plain CSS | Primitívy pre appky bez frameworku (`.btn-*`, `.card`, `.badge-*`, `.fab`, modaly, formy, layout) + aliasy legacy premenných `--color-*` ArchiveAppu. Vyžaduje `tokens.css`. |
| `css/graphics.css` | 1c — brand grafika | Grafické doplnky (`.brand-banner`, `.brand-wedge`, `.blob*`, `.brand-stat`, `.brand-callout`, `.brand-hl`, textové logo `.brand-logo`, animované logo s hranatou bodkou `.logo-dot`). Vyžaduje `tokens.css` (najmä `--ds-brand-green-grad`, `--ds-text-3xl`). |
| `css/shadcn.css` | 1b — shadcn/Tailwind | Mapovanie brandu na shadcn premenné v oklch (light + dark). Samostatný súbor — `tokens.css` netreba. |
| `js/logo-typewriter.js` | 1c — brand grafika | Typewriter animácia loga (assetin. → assetinsight. → assetinformation. → assetintelligence.). Plain script, definuje `window.assetinLogoTypewriter(el, { words, speed, hold })`, vracia `stop()`. Vyžaduje `graphics.css`. |
| `assets/` | — | Logá (`assetin-logo.png` + `assetin-logo-inverse.png`, `assetin-mark.png` + `assetin-mark-inverse.png`), favicony (32/64/180 px). Inverzné varianty sú **zelené** — biely favicon cez `filter: grayscale(1) brightness(3)`. |

## Inštalácia

```bash
npm install github:AssetinSpace/design-kit
```

(Neskôr sa dá pripnúť na tag: `github:AssetinSpace/design-kit#v0.1.0`.)

## Použitie

### Next.js + Tailwind v4 + shadcn (AIMviewer)

V `app/globals.css` importuj adaptér **po** shadcn základe a zmaž/nechaj prebiť
defaultné `:root`/`.dark` bloky:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@assetinspace/design-kit/css/shadcn.css";
```

Font Inter si appka načíta sama (napr. `next/font/google`) — adaptér nastavuje
len `--font-sans` fallback reťazec. Logá/favicony kopíruj z `assets/` do `public/`
(alebo importuj priamo z balíka).

### Plain CSS appka (ArchiveApp)

```css
@import "@assetinspace/design-kit/css/tokens.css";
@import "@assetinspace/design-kit/css/archive.css";
/* ...appkovo špecifické štýly (data-table, box-folder, ...) */
```

`archive.css` definuje aj pôvodné premenné `--color-*` a triedy
(`.btn-primary`, `.card`, `.create-modal-*`, …), takže markup ArchiveAppu
sa meniť nemusí — z `styles.css` sa len odstráni duplicitný základ.

### Dark mode

Prepínaš triedou na `<html>`: `class="dark"` (alebo `data-theme="dark"`).
Tokeny aj oba adaptéry na to reagujú automaticky.

## Pravidlá

1. **Farby, radius, spacing nikdy nehardcoduj v appke** — použi `--ds-*` token
   (plain CSS) alebo shadcn premennú / Tailwind triedu (shadcn appky).
2. **Zmena brandu = zmena tu** (`tokens.css` + `tokens.json` + prepočet oklch
   v `shadcn.css`), potom bump verzie a update v appkách.
3. Nové generické primitívy (použiteľné vo ≥2 appkách) patria do kitu;
   appkovo špecifické štýly ostávajú v appke.

## Roadmap

- [ ] SVG prekreslenie loga (zdroj je zatiaľ len PNG)
- [x] Biela/inverzná varianta loga pre tmavé pozadia (`*-inverse.png` + textový wordmark `.brand-logo`)
- [ ] GitHub Pages deploy showcase stránky
- [ ] Vrstva 2: zdieľané React komponenty (keď bude ≥3. React konzument)
