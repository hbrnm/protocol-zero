# 06. Viziune Produs, Naming & Decizii Tehnice

## Sinteza: Protocolul „Anti-Miliardari”
90% din beneficiile de sănătate și longevitate vin din 5 piloni accesibili (< 5% din costul biohacking-ului comercial):
1. **Somn & Ritm Circadian (0 €):** 10 min lumină naturală dimineața, ultima masă cu 3h înainte de culcare, cameră 18–19°C.
2. **Triada Mișcării (0 € / sală standard):** 2–4× forță + 150 min Zona 2 + 1× 4×4 / săptămână.
3. **Nutriție & Resetare (buget normal):** alimente integrale, proteină adecvată, 30 plante/săpt. + opțional FMD DIY.
4. **Stres Termic & Nervos (0 €):** duș rece 2–3 min dimineața, saună/baie fierbinte, 5 min respirație 4–6.
5. **Măsurare & Suplimente (minim, țintit):** panou analize relevant + max. 3–5 suplimente de Nivel 1.

## Variante de Nume (RO + EN)
- **Protocol 0** *(ales ca nume de lucru V1)* — Cost zero, marketing zero, punctul de plecare.
- **Baseline** — Nivelul fundamental de sănătate măsurabilă.
- **Norma** — Standard real vs. medie de laborator.
- **Fundament** — 90% din rezultate vin din bază.
- **Radix** — Întoarcerea la rădăcină.

## De ce Monorepo Hibrid + PWA Local-First (și nu Full-Stack SaaS + Expo în V1)
Evaluarea propunerii `TanStack Start + oRPC + Drizzle + PostgreSQL + Supabase + Expo`:
- **Cost la viralizare:** Un full-stack SSR + DB depășește rapid planurile gratuite la 50k–100k utilizatori. PWA static local-first = **0 €** la orice scară.
- **GDPR Art. 9 (date medicale):** Stocarea analizelor de sânge pe un server centralizat aduce obligații legale majore și fricțiune de încredere. Local-first în IndexedDB elimină riscul.
- **Expo în V1:** Costă timp de întreținere și recenzii App Store pe categoria Health înainte de validarea produsului.
- **Compromisul câștigător:** Păstrăm **monorepo-ul (`pnpm workspaces`) + `packages/core` pur TypeScript + Tailwind + shadcn/ui**, astfel încât V2 să poată adăuga `apps/mobile` (Expo) sau sync opțional fără rescrierea logicii de domeniu.
