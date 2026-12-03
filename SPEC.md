# SPEC.md — Protocol 0 (V1.0)

## 1. Viziune și Principii Non-Negociabile
**Scop:** O aplicație web (PWA) 100% gratuită, open-source și lipsită de reclame care distilează protocoalele de sănătate și longevitate cu dovezi clinice solide pe oameni — fără biohacking costisitor și fără marketing.

**Principii de arhitectură:**
1. **Local-First & Zero Server:** Toate datele personale (analize, progres, preferințe) rămân exclusiv pe dispozitivul utilizatorului (IndexedDB). Zero conturi, zero tracking, zero analytics invazive, zero costuri de infrastructură la scară.
2. **Offline din prima secundă:** Odată încărcată, aplicația funcționează integral în Modul Avion (în sală, la supermarket, la clinică).
3. **Core agnostic de platformă:** `packages/core` nu conține niciun import specific browserului. Calculele și datele științifice pot fi reutilizate direct într-o viitoare aplicație mobilă (Expo).
4. **Claritate medicală și etică:** Nicio afirmație de diagnostic sau tratament. Fiecare prag și recomandare include sursa științifică și un disclaimer medical vizibil.

### Ce este ÎN Scope (V1)
- 4 module funcționale: Plan (Niveluri 1–3), Analize (Decodor + Istoric), Suplimente (Filtru Hype + Calculatoare Etichete), Protocoale (FMD DIY + Rutină Săptămânală).
- Suport complet bilingv (`ro` și `en`) cu comutare instantanee.
- Export/Import complet al datelor locale în format JSON + ștergere totală dintr-un singur click.
- Instalabil ca PWA pe iOS (Safari) și Android (Chrome).

### Ce este ÎN AFARA Scope-ului (V1)
- Autentificare, bază de date în cloud, sincronizare între dispozitive.
- Integrări Apple Health / Garmin / Oura.
- Chat AI, generare dinamică de diete, rețea socială sau clasamente.
- Notificări push agresive sau gamificare cu penalizări ("streaks").

---

## 2. Stack Tehnic (V1)
- **Monorepo:** `pnpm` workspaces
- **Core (`packages/core`):** TypeScript 5.x, Zod (validare backup JSON), Vitest
- **Web (`apps/web`):** React 19, TypeScript 5.x, Vite 6.x
- **UI & Stilizare:** Tailwind CSS v4, shadcn/ui (Radix primitives), Lucide icons
- **Stocare locală:** Dexie.js 4.x + `dexie-react-hooks`
- **PWA:** `vite-plugin-pwa` (strategie `autoUpdate`, precache complet al bundle-ului)
- **Hosting:** Cloudflare Pages sau Vercel (static build din `apps/web/dist`)

---

## 3. Modelul de Date & Stocare Locală (`Dexie.js`)

Baza de date IndexedDB: `ProtocolZeroDB` (versiunea `1`).

```ts
// packages/core/src/types/storage.ts

export type Locale = 'ro' | 'en';
export type ThemeMode = 'system' | 'light' | 'dark';
export type UnitSystem = 'conventional' | 'si'; // mg/dL (RO/US) vs mmol/L (UK/EU-SI)
export type PlanLevel = 1 | 2 | 3;

export interface UserPreferences {
  id: 'singleton';
  locale: Locale;
  theme: ThemeMode;
  unitSystem: UnitSystem;
  activeLevel: PlanLevel;
  busyWeekMode: boolean;
  disclaimerAcceptedAt: string | null; // ISO timestamp
}

export interface WeeklyAnchorLog {
  id: string;              // format: `${isoWeek}_${anchorId}` ex: "2026-W49_zone2_150"
  isoWeek: string;         // ex: "2026-W49"
  anchorId: string;        // referință în levels.ts
  completedCount: number;  // ex: 2 din 4 sesiuni forță
  targetCount: number;     // ex: 4
  updatedAt: string;
}

export interface LabPanelEntry {
  id: string;              // crypto.randomUUID()
  date: string;            // YYYY-MM-DD (data recoltării)
  notes?: string;          // ex: "Recoltat după 3 luni de rutină"
  values: {
    hsCrp?: number;        // mg/L
    homocysteine?: number; // µmol/L
    ferritin?: number;     // ng/mL
    ggt?: number;          // U/L
    alt?: number;          // U/L (TGP)
    fastingGlucose?: number; // stocat intern mereu în mg/dL
    fastingInsulin?: number; // µU/mL
    hba1c?: number;        // %
    uricAcid?: number;     // mg/dL
    apoB?: number;         // mg/dL
    triglycerides?: number;// stocat intern mereu în mg/dL
    hdl?: number;          // stocat intern mereu în mg/dL
    lpA?: number;          // mg/dL
    vitaminD?: number;     // ng/mL
  };
  createdAt: string;
}

export interface FmdChecklistItem {
  itemId: string;          // Primary key — id-ul itemului din lista de cumpărături FMD
  checked: boolean;
  updatedAt: string;
}

export interface BackupPayloadV1 {
  schemaVersion: 1;
  exportedAt: string;
  appName: 'protocol-0';
  data: {
    preferences: UserPreferences;
    weeklyLogs: WeeklyAnchorLog[];
    labPanels: LabPanelEntry[];
    fmdChecklist: FmdChecklistItem[];
  };
}
```

**Regulă de normalizare a unităților:** În IndexedDB, toate analizele se salvează în unități convenționale (`mg/dL`, `ng/mL`, `mg/L`, `µU/mL`). Dacă utilizatorul alege `unitSystem: 'si'` (`mmol/L`), conversia se face exclusiv la afișare și la introducerea din formular prin `packages/core/src/calculators/metabolic.ts`.

---

## 4. Specificația Funcțională pe Module

### Modulul 1: Plan (`/plan` — Tab implicit)
**Scop:** Elimină paralizia de decizie printr-o progresie clară în 3 niveluri.

- **Selector de nivel (Segmented Control):**
  - **Nivel 1 — Fundația (Zilele 1–30):**
    1. Lumină naturală 10 min dimineața (țintă: 5/7 zile)
    2. Ultima masă cu 3h înainte de somn (țintă: 5/7 zile)
    3. 7–9 ore somn în cameră răcoroasă (țintă: 5/7 zile)
    4. Mers alert 30 min (țintă: 5/7 zile)
  - **Nivel 2 — Structura (Luni 2–3):** Include fundația +
    1. Antrenament forță (țintă: 3–4/săpt.)
    2. Cardio Zona 2 cumulat 150 min (țintă: 3–5 blocuri)
    3. 30 alimente vegetale diferite (contor incremental 0 -> 30)
    4. Expunere la frig / duș rece ~11 min total (țintă: 4–5/săpt.)
  - **Nivel 3 — Optimizare (Peste 3 luni):** Include structura +
    1. Protocol Norvegian 4×4 (țintă: 1/săpt.)
    2. Saună / căldură 15–20 min (țintă: 3–4/săpt.)
    3. FMD DIY trimestrial (bifat per trimestru)
    4. Panou analize anual/semestrial (link direct către Tab 2)
- **Interacțiune:** Fiecare ancoră are un control tactil de incrementare (`-` / `+` sau bife discrete pe zile). Schimbarea săptămânii ISO (`YYYY-Www`) începe automat un log curat, păstrând ultimele 4 săptămâni consultabile într-un selector discret.

---

### Modulul 2: Analize (`/labs`)
**Scop:** Traduce buletinul de sânge în 3 zone clare (*Optim preventiv*, *Standard laborator*, *În afara limitelor*), 100% offline.

- **Disclaimer fixat discret sus:** „Instrument educațional. Nu oferă diagnostic medical. Discută valorile anormale cu medicul.”
- **Formular de introducere (grupat pe 3 secțiuni colapsabile):**
  1. *Inflamație & Ficat:* hs-CRP, Homocisteină, Feritină, GGT, TGP (ALT)
  2. *Metabolism & Glicemie:* Glicemie à jeun, Insulină bazală, HbA1c, Acid uric
  3. *Lipide & Micronutrienți:* ApoB, Trigliceride, HDL, Lp(a), 25-OH Vitamina D
- **Formule pure în `packages/core/src/calculators/metabolic.ts`:**
  ```ts
  // HOMA-IR = (Glicemie [mg/dL] * Insulină [µU/mL]) / 405
  export function calculateHomaIr(glucoseMgDl: number, insulinUuMl: number): number | null {
    if (glucoseMgDl <= 0 || insulinUuMl <= 0) return null;
    return Number(((glucoseMgDl * insulinUuMl) / 405).toFixed(2));
  }

  // Raport TG / HDL (în mg/dL)
  export function calculateTgHdlRatio(tgMgDl: number, hdlMgDl: number): number | null {
    if (tgMgDl <= 0 || hdlMgDl <= 0) return null;
    return Number((tgMgDl / hdlMgDl).toFixed(2));
  }

  // Conversii SI (mmol/L -> mg/dL)
  export const MG_DL_FACTORS = {
    glucose: 18.0182,
    triglycerides: 88.57,
    hdl: 38.67,
  } as const;
  ```
- **Praguri de referință (configurate în `biomarkers.ts`):**
  - `hsCrp`: Optim `< 1.0`, Standard `1.0 – 3.0`, Ridicat `> 3.0` (mg/L)
  - `fastingInsulin`: Optim `2.0 – 5.0`, Standard `5.1 – 15.0`, Ridicat `> 15.0` (µU/mL)
  - `homaIr`: Optim `< 1.5`, Standard `1.5 – 2.5`, Ridicat `> 2.5`
  - `hba1c`: Optim `4.8 – 5.2`, Standard `5.3 – 5.6`, Ridicat `>= 5.7` (%)
  - `fastingGlucose`: Optim `75 – 85`, Standard `86 – 99`, Ridicat `>= 100` (mg/dL)
  - `apoB`: Optim `< 80`, Standard `80 – 100`, Ridicat `> 100` (mg/dL)
  - `triglycerides`: Optim `< 80`, Standard `80 – 149`, Ridicat `>= 150` (mg/dL)
  - `tgHdlRatio`: Optim `< 1.5`, Standard `1.5 – 2.0`, Ridicat `> 2.0`
  - `homocysteine`: Optim `5.0 – 8.0`, Standard `8.1 – 15.0`, Ridicat `> 15.0` (µmol/L)
  - `ferritin`: Optim `50 – 150`, Standard `30 – 300`, În afara limitelor `< 30` sau `> 300` (ng/mL, cu notă de context sex biologic)
  - `ggt`: Optim `< 25`, Standard `25 – 55`, Ridicat `> 55` (U/L)
  - `alt`: Optim `< 25`, Standard `25 – 41`, Ridicat `> 41` (U/L)
  - `uricAcid`: Optim `3.5 – 5.5`, Standard `5.6 – 7.0`, Ridicat `> 7.0` (mg/dL)
  - `vitaminD`: Optim `40 – 60`, Standard `30 – 100`, Scăzut `< 30` / Exces `> 100` (ng/mL)
  - `lpA`: Optim `< 30`, Risc crescut `>= 30` (mg/dL — marcat „Test unic în viață”)
- **Vizualizare:** Fiecare biomarker introdus randează o bară orizontală simplă cu 3 segmente și un indicator numeric (`tabular-nums`). Nu necesită librării grele de grafice în V1 (SVG nativ ușor).
- **Istoric:** Listă cronologică de panouri salvate + delta simplu față de recoltarea anterioară (ex. `hs-CRP: 2.1 -> 0.8 mg/L`).
- **Ghid pre-recoltare (drawer):** 3 reguli clare (fără antrenament greu 48h, fără infecții recente, post 10–12h).

---

### Modulul 3: Suplimente (`/supplements`)
**Scop:** Oprește risipa de bani pe suplimente slab dozate sau de marketing.

- **Sub-tab A: Catalog Filtru de Hype**
  - Filtrare rapidă: `Toate` | `Nivel 1: Dovezi solide` | `Nivel 2: Promițător` | `Nivel 3: Marketing`
  - Carduri compacte extensibile: nume, verdict într-o propoziție, doză uzuală, formă recomandată, ce să eviți, referințe cheie.
- **Sub-tab B: Calculatoare de Etichetă (pentru folosit direct la raft)**
  1. **Calculator Omega-3:**
     - Input: Greutate ulei/capsulă (mg), EPA (mg), DHA (mg), Formă (`rTG/TG` vs `EE` vs `Necunoscut`).
     - Output: `Concentrație activă (%)` = `((EPA + DHA) / totalOil) * 100`, verdict (`Slab < 50%` / `Acceptabil 50-65%` / `Bun >= 65%`), `Capsule/zi necesare pentru 2.000 mg EPA+DHA`, avertisment dacă forma este `EE`.
  2. **Calculator Magneziu:**
     - Input: Magneziu elemental per capsulă (mg), Formă declarată (`Bisglicinat`, `Malat`, `Citrat`, `Oxid`), Toggle „Conține oxid de magneziu în ingrediente?”.
     - Output: Capsule/zi pentru ținta de 300 mg elemental + alertă roșie „Formula tamponată (buffered) cu oxid” dacă toggle-ul este activ.
  3. **Convertor Vitamina D3:**
     - Input bidirecțional `UI` <-> `mcg` (`1 mcg = 40 UI`).
     - Recomandare contextuală: dacă doza `>= 2000 UI`, afișează nota de asociere cu `K2 (all-trans MK-7, 90-100 mcg)` și administrare în ulei/la masă grasă.

---

### Modulul 4: Protocoale (`/protocols`)
**Scop:** Ghiduri operaționale gata de executat.

- **Sub-tab A: FMD DIY (5 zile + Ziua 6)**
  - **Meniu:** Selector de zi (`Ziua 1`, `Zilele 2–5`, `Ziua 6 Tranziție`) cu tabel de mese, gramaje crude și macro-uri țintă.
  - **Listă de cumpărături interactivă:** Organizată pe 4 categorii, bifele persistă în `Dexie.js` + buton „Resetează lista”.
  - **Batch Cooking Duminică:** Cronologie în 4 blocuri de timp (0–15, 15–20, 20–45, 45–60 min) + reguli de păstrare.
  - **Ajustare antrenamente FMD:** Tabelul de deload pe 6 zile + regulile RIR 3+ și fără HIIT.
- **Sub-tab B: Rutina Săptămânală**
  - Tabelul complet Luni–Duminică (Forță Upper/Lower + Zona 2 + 4×4 + Căldură/Frig).
  - **Toggle „Săptămână aglomerată”:** Comută instant la protocolul minim viabil (2× Full Body, 1× 4×4, ancore de somn) ca utilizatorul să nu abandoneze complet.

---

### Modal / Pagină: Setări, Date & Manifest
Accesibil din iconița discretă din colțul dreapta-sus:
- **Limbă:** `Română` / `English` (instant, fără reload).
- **Temă:** `Sistem` / `Luminos` / `Întunecat`.
- **Unități analize:** `Convențional (mg/dL)` / `SI (mmol/L)`.
- **Suveranitatea datelor:**
  - `Exportă Backup (.json)` — descarcă fișierul `protocol0-backup-YYYY-MM-DD.json`.
  - `Importă Backup (.json)` — validează cu Zod înainte de suprascriere, cu dialog de confirmare.
  - `Șterge toate datele locale` — șterge complet tabelele Dexie, cu confirmare dublă.
- **Manifest & Surse:** Scurtă notă despre licența deschisă (MIT / CC BY-SA 4.0) și lista studiilor de bază (Longo FMD, PREDIMED, CALERIE, Kuopio Sauna Study, American Gut Project).

---

## 5. Design System & Direcție Vizuală

**Estetică:** Minimalism editorial tactil (inspirat de designul industrial Braun și Apple HIG). **Interzis:** gradiente neon, carduri translucide de tip glassmorphism, badge-uri cu emoji excesive, texte promoționale de umplutură.

- **Paletă (Token-uri semantice CSS):**
  - *Light Mode:* Fundal cald de hârtie (`#FAF9F6`), suprafețe card (`#FFFFFF`), borduri fine (`#E5E2DC`), text principal (`#18181B`), text secundar (`#52525B`).
  - *Dark Mode:* OLED negru curat (`#09090B`), suprafețe card (`#121215`), borduri subtile (`#27272A`), text principal (`#F4F4F5`), text secundar (`#A1A1AA`).
  - *Culori semantice (doar pentru date/praguri):*
    - Optim / Nivel 1: Verde salvie/smarald temperat (`#15803D` light / `#4ADE80` dark)
    - Standard / Nivel 2: Chihlimbar cald (`#B45309` light / `#FBBF24` dark)
    - În afara limitelor / Nivel 3: Teracotă/Roșu sobru (`#B91C1C` light / `#F87171` dark)
- **Tipografie:**
  - Font principal: `Inter` sau sistem nativ (`-apple-system, BlinkMacSystemFont, sans-serif`) pentru încărcare zero-latency.
  - **`font-variant-numeric: tabular-nums`** obligatoriu pe toate valorile numerice, tabelele de analize, dozele și cronometrele.
- **Layout Mobile-First:**
  - Container centrat (`max-w-2xl mx-auto px-4 pb-24`).
  - Bară de navigare fixă jos pe mobil (4 tab-uri, țintă tactilă min. `48x48px`, suport `env(safe-area-inset-bottom)` pentru iOS PWA); pe desktop (`md:`) trece într-o bară orizontală curată sus.

---

## 6. Criterii de Acceptanță (Definition of Done — V1)
1. **Zero erori TypeScript** (`pnpm typecheck`) și toate testele din `packages/core` trec (`pnpm test`), incluzând cazuri limită (valori 0, negative, null, conversii SI).
2. **Offline complet:** După prima încărcare, activarea modului Offline în DevTools permite navigarea în toate cele 4 tab-uri, introducerea de analize și calcularea etichetelor fără nicio eroare în consolă.
3. **Zero scurgeri de date:** Tab-ul Network nu arată niciun request extern către API-uri, fonturi externe blocate sau scripturi de tracking.
4. **Calitate PWA:** Scor Lighthouse >= 95 pe Performance, Accessibility și Best Practices, cu manifest valid pentru „Add to Home Screen”.
5. **Integritate Backup:** Exportul JSON urmat de Wipe și Import reface 100% identic starea aplicației (analize, preferințe, bife).
