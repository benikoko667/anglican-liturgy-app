# Guide de personnalisation — Polices, couleurs et logo

Ce document est la **recette visuelle complète** de l’application. Il regroupe tout ce qui peut être modifié et indique le fichier exact à changer.

> **Règle d’or** : pour un changement global, modifier uniquement `css/design-system.css` (variables `:root` et `[data-theme="dark"]`). Les tailles propres à un composant sont dans `css/components.css`. Les rares valeurs en dur dans le JavaScript sont listées en § 3.5.

---

## 1. Où modifier — résumé rapide

| Ce que vous voulez changer | Fichier à modifier | Repère |
| --- | --- | --- |
| Familles de polices (Inter / Merriweather / Playfair) | `index.html` + `css/design-system.css` | Balise Google Fonts, puis `--font-sans`, `--font-serif`, `--font-heading` |
| Taillette de lecture (16 / 18 / 20 px, projecteur 24 px) | `css/design-system.css`, `css/responsive.css` | `body.font-*`, `body.projector-mode` |
| Couleurs principales et thème sombre | `css/design-system.css` | `:root` et `[data-theme="dark"]` |
| Couleurs canoniques des saisons | `css/design-system.css` **et** `js/data/calendar-data.js` | `--color-canonical-*` et champs `hex` |
| Couleurs des rubriques / répons / postures | `css/design-system.css` | `--rubric-*`, `--response-*`, `--posture-*` |
| Tailles par composant (boutons, cartes, titres…) | `css/components.css` | Sélecteurs listés en § 2.3 |
| Bandeau de mise à jour PWA | `js/app.js` | `showUpdateBanner()` |
| Couleurs des pastilles du simulateur | `js/ui-renderer.js` | `renderCalendar()` |
| Impression (carnets) | `css/responsive.css` | `@media print` |
| Favicon / icône installable / logo d’en-tête | `assets/icons/` + `index.html` + `manifest.json` | Voir § 4 |
| Couleur de la barre du navigateur mobile | `index.html` + `manifest.json` | `theme-color` / `theme_color` |

---

## 2. Polices

### 2.1 Chargement des polices

`index.html` (balise `<link>` Google Fonts) :

| Famille | Variantes chargées | Usage |
| --- | --- | --- |
| **Inter** | 400, 500, 600, 700, 800 | Interface, boutons, étiquettes |
| **Merriweather** | 300, 400, 700 + italiques | Textes sacrés, versets, lectures |
| **Playfair Display** | 600, 800 + italiques | Titres `h1`–`h4` |

> Pour utiliser des polices locales ou débloquer le hors-ligne total, remplacer ce `<link>` par des fichiers `.woff2` servis depuis `assets/fonts/`.

### 2.2 Variables de familles (`css/design-system.css`)

| Variable | Valeur actuelle | Appliquée à |
| --- | --- | --- |
| `--font-sans` | `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | `body`, `button`, contrôles |
| `--font-serif` | `"Merriweather", Georgia, "Times New Roman", serif` | `.sacred-text`, `.sacred-content`, `.banner-verse` |
| `--font-heading` | `"Playfair Display", Georgia, serif` | `h1, h2, h3, h4` |

### 2.3 Échelle de tailles

**Global (`css/design-system.css`)**

| Variable / sélecteur | Valeur | Remarque |
| --- | --- | --- |
| `--text-base-size` — `body.font-normal` | 16 px | Par défaut |
| `--text-base-size` — `body.font-large` | 18 px | Réglage utilisateur |
| `--text-base-size` — `body.font-xlarge` | 20 px | Réglage utilisateur |
| `--text-base-size` — `body.projector-mode` | 24 px | `css/responsive.css`, écran ≥ 1400 px |
| `body` `line-height` | 1.6 | Corps courant |
| `--line-height-sacred` | 1.75 | Textes liturgiques |
| `--line-height-sacred` projecteur | 2 | `css/responsive.css` |
| `.sacred-content` | `calc(var(--text-base-size) * 1.05)` | Suit automatiquement le réglage utilisateur |
| `.sacred-text` `letter-spacing` | 0.01 em | — |
| `h1`–`h4` | 700, `line-height: 1.3` | Police `--font-heading` |

**Composants (`css/components.css`)**

| Zone | Sélecteurs et tailles |
| --- | --- |
| En-tête | `.header-emblem` 44 × 44 px avec `padding: 6px` → logo ~30 × 28 px (ancienne icône : 22 px), `.header-diocese` 11 px / 700, `.header-parish` 15 px / 800, `.lang-btn` 13 px / 700, `.icon-btn` 15 px, `.role-option` 13 px / 700 |
| Bannière | `.banner-date-badge` 13 px / 700, `.color-indicator-pill` 12 px / 800, `.banner-season-title` 18 px / 800, `.banner-verse` 14 px |
| Cartes d’accueil | `.section-title` 17 px / 800, `.card-icon` 24 px, `.card-badge` 11 px / 700, `.card-title` 20 px / 800, `.card-subtitle` 13 px, `.pill-tag` 11 px / 600, `.quick-action-pill` 14 px / 700 |
| Vue culte | `.back-to-home-btn` 14 px / 700, `.viewer-mode-btn` 12 px / 700, `.stepper-step-btn` 12 px / 700, `.dialogue-header-badge` 12 px / 800, `.rubric-box` 13 px, `.nav-step-btn` 14 px / 700 |
| Mariage | `.marriage-section-title` 16 px / 800, `.form-label-marriage` 14 px / 700, `.marriage-input` 14 px, `.compile-marriage-btn` 15 px / 800 |
| Navigation basse | `.bottom-nav-item` 11 px / 700, `.bottom-nav-icon` 20 px |

**Responsive (`css/responsive.css`)** : ≤ 640 px → emblème 36 × 36 px (logo ~22 × 20 px), diocèse 9 px, paroisse 13 px, langues 11 px, rôles 12 px, saison 16 px, navigation 10 px / icônes 18 px. Projecteur → `.sacred-content` 32 px, `.rubric-box` 18 px.

**Styles en ligne (`js/ui-renderer.js`, `js/app.js`)** : les titres et libellés générés utilisent des tailles comprises entre 11 et 24 px (`font-size: 11px` … `24px`). Ils sont volontairement en ligne pour éviter de casser le rendu dynamique ; Chercher `font-size:` dans ces deux fichiers pour les ajuster.

---

## 3. Couleurs

### 3.1 Couleurs canoniques des saisons

| Variable | Valeur | Usage | Doublon à synchroniser |
| --- | --- | --- | --- |
| `--color-canonical-green` | `#2E7D32` | Temps ordinaire | `calendar-data.js` → `hex` |
| `--color-canonical-purple` | `#6A1B9A` | Carême / Avent | `calendar-data.js` → `hex` |
| `--color-canonical-red` | `#C62828` | Passion / Pentecôte / martyrs | `calendar-data.js` → `hex` |
| `--color-canonical-gold` | `#D4AF37` | Fêtes solennelles, or, accents | `calendar-data.js` → `hex` |
| `--color-canonical-gold-hover` | `#b89528` | Survol des boutons dorés | — |
| `--color-gold-text` | `#8A6D1F` (sombre : `#E8C766`) | Or lisible comme texte (WCAG AA) | — |

La couleur active est injectée dans `--current-canonical-color` par `UIRenderer.renderHome()` et sert de bordure à la bannière mode prêtre.

### 3.2 Interface claire (`:root`)

| Variable | Valeur | Rôle |
| --- | --- | --- |
| `--bg-primary` | `#F8FAFC` | Fond général |
| `--bg-surface` | `#FFFFFF` | Surface des contrôles, en-tête |
| `--bg-card` | `#FFFFFF` | Cartes, bannière |
| `--bg-secondary` | `#EDF2F7` | Fonds secondaires, pastilles |
| `--border-color` | `#E2E8F0` | Bordures |
| `--border-light` | `#F1F5F9` | Bordures claires |
| `--text-main` | `#0F172A` | Texte principal |
| `--text-muted` | `#64748B` | Texte secondaire |
| `--text-light` | `#64748B` | Texte tertiaire |
| `--accent-navy` | `#1E293B` | Boutons principaux, barre d’update |
| `--accent-blue` | `#0284C7` | Focus clavier |
| `--accent-gold` | `#D4AF37` | Accent doré |

### 3.3 Thème sombre — « Sanctuaire nocturne » (`[data-theme="dark"]`)

| Variable | Valeur |
| --- | --- |
| `--bg-primary` | `#090D16` |
| `--bg-surface` | `#111827` |
| `--bg-card` | `#162032` |
| `--bg-secondary` | `#1F293D` |
| `--border-color` | `#2D3748` |
| `--border-light` | `#1E293B` |
| `--text-main` | `#F8FAFC` |
| `--text-muted` / `--text-light` | `#94A3B8` |
| `--color-gold-text` | `#E8C766` |
| `--accent-navy` | `#334155` |
| `--accent-blue` | `#38BDF8` |

### 3.4 Couleurs sémantiques

| Famille | Clair | Sombre |
| --- | --- | --- |
| Rubriques d’autel | `--rubric-color` `#B91C1C`, `--rubric-bg` `#FEF2F2`, `--rubric-border` `#FECACA` | `#F87171`, `rgba(185,28,28,.15)`, `rgba(248,113,113,.3)` |
| Répons de l’assemblée | `--response-color` `#0369A1`, `--response-bg` `#F0F9FF`, `--response-border` `#BAE6FD` | `#7DD3FC`, `rgba(2,132,199,.15)`, `rgba(56,189,248,.3)` |
| Posture — debout | `--posture-stand-bg` `#FEF3C7`, `--posture-stand-text` `#92400E` | `rgba(217,119,6,.2)`, `#FDE68A` |
| Posture — à genoux | `--posture-kneel-bg` `#EDE9FE`, `--posture-kneel-text` `#5B21B6` | `rgba(124,58,237,.2)`, `#DDD6FE` |
| Posture — assis | `--posture-sit-bg` `#E0F2FE`, `--posture-sit-text` `#075985` | `rgba(14,165,233,.2)`, `#BAE6FD` |

**Ombres et rayons** (toujours dans `:root`) : `--shadow-sm` `0 1px 3px rgba(0,0,0,.06)`, `--shadow-md` `0 4px 12px rgba(0,0,0,.08)`, `--shadow-lg` `0 10px 25px rgba(0,0,0,.12)` ; `--radius-sm` 8 px, `--radius-md` 12 px, `--radius-lg` 18 px, `--radius-full` 9999 px.

### 3.5 Valeurs en dur à connaître

Ces valeurs ne sont **pas** encore des variables. Si vous les modifiez, pensez à incrémenter `APP_VERSION` dans `sw.js`.

| Fichier | Valeur | Emploi |
| --- | --- | --- |
| `css/components.css` | `#B91C1C` | Prêtre actif, commémorations africaines |
| `css/components.css` | `rgba(198,40,40,.08)` / `.25` | Fond et bordure d’alerte de commémoration |
| `css/components.css` | `#FFFFFF`, `#111827` | Texte sur boutons navy / boutons dorés |
| `css/components.css` | `#64748B` | Bordure gauche des cartes officiant |
| `css/components.css` | `#475569` | Badge d’intervenant |
| `css/components.css` | `#B8860B` | Dégradé du bouton « Compiler le rite » |
| `css/components.css` | `rgba(0,0,0,.05)` | Ombre de la navigation basse |
| `css/components.css` | `#2E7D32` | Repli de `--current-canonical-color` |
| `css/responsive.css` | `#FFFFFF`, `#000000`, `#B91C1C` | Impression carnets |
| `js/app.js` | `#1E293B`, `#fff`, `rgba(0,0,0,.3)`, `#D4AF37`, `#111827` | Bandeau de mise à jour PWA |
| `js/ui-renderer.js` | `#111827` / `#FFFFFF` | `contrastText()` (texte sur fond clair / sombre) |
| `js/ui-renderer.js` | `#16A34A`, `#7E22CE`, `#D4AF37`, `#C62828` | Pastilles du simulateur de saison |
| `js/data/calendar-data.js` | `#2E7D32`, `#6A1B9A`, `#C62828`, `#D4AF37` | Couleurs canoniques (voir § 3.1) |
| `index.html`, `manifest.json` | `#1E293B` / `#0F172A` | `theme-color` / `theme_color` / `background_color` |

---

## 4. Logo, favicon et icône installable

| Fichier | Taille | Rôle |
| --- | --- | --- |
| `assets/icons/logo EAC Goma.png` | 1191 × 1096, fond transparent | **Source officielle** ; affichée dans l’en-tête |
| `assets/icons/favicon.png` | 64 × 64 | Favicon du site (`index.html`) |
| `assets/icons/icon-192.png` | 192 × 192 | Icône installable + Apple Touch Icon |
| `assets/icons/icon-512.png` | 512 × 512 | Icône installable haute résolution (`manifest.json`) |

Les trois versions carrées sont générées à partir de la source avec 18 % de marge transparente, sans rognage. Pour régénérer après avoir remplacé le logo : `powershell -File scripts/generate-icons.ps1` depuis la racine du projet.

> Les icônes d’interface (flèches, croix, calice…) sont, elles, des icônes **Font Awesome 6** chargées via CDN dans `index.html` ; elles ne dépendent pas de ces fichiers PNG.

---

## 5. Procédure pour un changement de couleur

1. Modifier la variable dans `css/design-system.css` (`:root` et, si besoin, `[data-theme="dark"]`).
2. Si c’est une couleur canonique, modifier aussi le `hex` correspondant dans `js/data/calendar-data.js`.
3. Si c’est la couleur de la barre mobile, modifier `theme-color` dans `index.html` **et** `theme_color` / `background_color` dans `manifest.json`.
4. Vérifier le contraste (objectif WCAG AA) avec `npm test` — le test des pastilles contrôle déjà les couleurs canoniques.
5. Incrémenter `APP_VERSION` dans `sw.js` pour que le changement soit visible sur les appareils déjà installés.
