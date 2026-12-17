import type { LabOrderPreset, SupplementTimingSlot } from '../types/physiology';

export const SUPPLEMENT_TIMING_SLOTS: readonly SupplementTimingSlot[] = [
  {
    id: 'morning_fat',
    title: { ro: 'Dimineața / Prânz (la masă cu grăsimi)', en: 'Morning / Lunch (with a fat-containing meal)' },
    subtitle: {
      ro: 'Absorbție maximă pentru vitamine liposolubile și acizi grași',
      en: 'Peak absorption for fat-soluble vitamins and fatty acids',
    },
    items: [
      {
        supplementId: 'vitamin_d3_k2',
        name: { ro: 'Vitamina D3 + K2 (MK-7)', en: 'Vitamin D3 + K2 (MK-7)' },
        doseNote: { ro: '2.000–4.000 UI (+ 90–100 mcg K2)', en: '2,000–4,000 IU (+ 90–100 mcg K2)' },
        rationale: {
          ro: 'Este liposolubilă — luate dimineața la masă se absorb optim și nu interferează cu melatonina seara.',
          en: 'Fat-soluble — morning dosing with dietary fat maximizes uptake and avoids evening melatonin interference.',
        },
      },
      {
        supplementId: 'omega3',
        name: { ro: 'Omega-3 (EPA + DHA)', en: 'Omega-3 (EPA + DHA)' },
        doseNote: { ro: '2–3 g/zi EPA+DHA (împărțit la 1–2 mese)', en: '2–3 g/day EPA+DHA (split across 1–2 meals)' },
        rationale: {
          ro: 'Administrarea la masă crește biodisponibilitatea și elimină refluxul cu gust de pește.',
          en: 'Taking with a meal increases bioavailability and prevents fishy reflux.',
        },
      },
      {
        supplementId: 'creatine',
        name: { ro: 'Creatină Monohidrat', en: 'Creatine Monohydrate' },
        doseNote: { ro: '3–5 g/zi, zilnic (orice moment)', en: '3–5 g/day, daily (any time)' },
        rationale: {
          ro: 'Contează saturația zilnică consecventă, nu ora exactă; se combină ușor cu o masă sau post-antrenament.',
          en: 'Consistent daily saturation matters more than timing; pairs easily with a meal or post-workout.',
        },
      },
      {
        supplementId: 'magnesium',
        name: { ro: 'Magneziu Malat (opțional dimineața)', en: 'Magnesium Malate (optional morning)' },
        doseNote: { ro: '100–200 mg elemental', en: '100–200 mg elemental' },
        rationale: {
          ro: 'Acidul malic susține ciclul energetic celular — util dacă împarți doza zilnică în două.',
          en: 'Malic acid supports cellular energy metabolism — useful when splitting your daily magnesium dose.',
        },
      },
    ],
  },
  {
    id: 'daytime_buffer',
    title: { ro: 'În timpul zilei (cu fereastră de 2 ore față de medicamente)', en: 'Daytime (2-hour buffer from medications)' },
    subtitle: {
      ro: 'Fibre solubile pentru ApoB/LDL și aplatizarea glicemiei',
      en: 'Soluble fiber for ApoB/LDL reduction and glucose control',
    },
    caution: {
      ro: 'Regulă strictă: lasă minimum 2 ore între Psyllium și medicamente sau alte suplimente, altfel gelul de fibre le reduce absorbția.',
      en: 'Strict rule: keep at least 2 hours between Psyllium and medications or supplements, as soluble gel can bind and reduce absorption.',
    },
    items: [
      {
        supplementId: 'psyllium',
        name: { ro: 'Tărâțe de Psyllium', en: 'Psyllium Husk' },
        doseNote: { ro: '5–10 g în 300 ml apă (cu 15–20 min înainte de masă)', en: '5–10 g in 300 ml water (15–20 min before meal)' },
        rationale: {
          ro: 'Leagă acizii biliari (scade ApoB/LDL), încetinește absorbția glucozei și necesită hidratare suplimentară.',
          en: 'Binds bile acids (lowers ApoB/LDL), slows glucose absorption, and requires extra water.',
        },
      },
    ],
  },
  {
    id: 'evening_sleep',
    title: { ro: 'Seara (cu 30–60 min înainte de somn)', en: 'Evening (30–60 min before sleep)' },
    subtitle: {
      ro: 'Relaxare neuromusculară și refacere antioxidantă',
      en: 'Neuromuscular relaxation and overnight recovery',
    },
    items: [
      {
        supplementId: 'magnesium',
        name: { ro: 'Magneziu Bisglicinat', en: 'Magnesium Bisglycinate' },
        doseNote: { ro: '200–300 mg magneziu elemental', en: '200–300 mg elemental magnesium' },
        rationale: {
          ro: 'Blând digestiv; glicina din chelat ajută scăderea temperaturii centrale și profunzimea somnului.',
          en: 'Gentle on digestion; the bound glycine supports core temperature drop and deep sleep.',
        },
      },
      {
        supplementId: 'glynac',
        name: { ro: 'Glicină / GlyNAC (Nivel 2, opțional)', en: 'Glycine / GlyNAC (Tier 2, optional)' },
        doseNote: { ro: '1–3 g Glicină seara (+ NAC dimineața/seara în cure)', en: '1–3 g Glycine in evening (+ NAC in targeted cycles)' },
        rationale: {
          ro: 'Sprijină sinteza de glutation și calitatea somnului, mai ales după 40–45 de ani.',
          en: 'Supports glutathione synthesis and sleep architecture, especially over age 40–45.',
        },
      },
    ],
  },
];

export const LAB_ORDER_PRESETS: readonly LabOrderPreset[] = [
  {
    id: 'essential',
    title: { ro: 'Panou Esențial (10 analize + HLG/NLR)', en: 'Essential Panel (10 markers + CBC/NLR)' },
    description: {
      ro: 'Acoperă inflamația (hs-CRP), rezistența la insulină (HOMA-IR), riscul lipidic (ApoB, TG/HDL) și Vitamina D.',
      en: 'Covers inflammation (hs-CRP), insulin resistance (HOMA-IR), lipid risk (ApoB, TG/HDL), and Vitamin D.',
    },
    markers: [
      'hsCrp',
      'neutrophils',
      'lymphocytes',
      'fastingGlucose',
      'fastingInsulin',
      'hba1c',
      'apoB',
      'triglycerides',
      'hdl',
      'vitaminD',
    ],
  },
  {
    id: 'complete',
    title: { ro: 'Panou Complet Protocol 0 (16 analize)', en: 'Complete Protocol 0 Panel (16 markers)' },
    description: {
      ro: 'Include și ficat/stres oxidativ (GGT, TGP, Feritină), Homocisteină, Acid uric și Lp(a) (unic în viață).',
      en: 'Adds liver/oxidative stress (GGT, ALT, Ferritin), Homocysteine, Uric Acid, and Lp(a) (once-in-a-lifetime).',
    },
    markers: [
      'hsCrp',
      'neutrophils',
      'lymphocytes',
      'homocysteine',
      'ferritin',
      'ggt',
      'alt',
      'fastingGlucose',
      'fastingInsulin',
      'hba1c',
      'uricAcid',
      'apoB',
      'triglycerides',
      'hdl',
      'lpA',
      'vitaminD',
    ],
  },
];
