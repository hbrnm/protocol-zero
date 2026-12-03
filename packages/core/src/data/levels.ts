import type { WeeklyAnchorDefinition } from '../types/protocol';

export const WEEKLY_ANCHORS: readonly WeeklyAnchorDefinition[] = [
  // Level 1 — Foundation (5 anchors)
  {
    id: 'morning_light',
    level: 1,
    targetCount: 5,
    unitType: 'days',
    title: { ro: 'Lumină naturală dimineața (10–15 min)', en: 'Morning natural sunlight (10–15 min)' },
    detail: {
      ro: 'Afară (nu prin geam) în prima oră după trezire pentru ancorarea ritmului circadian.',
      en: 'Outdoors (not through glass) within 1 hour of waking to anchor circadian rhythm.',
    },
    why: {
      ro: 'Lumina naturală activează receptorii melanopsinici din retină, declanșează vârful sănătos de cortizol dimineața și pornește cronometrul pentru secreția de melatonină cu ~14–16 ore mai târziu.',
      en: 'Outdoor daylight activates retinal melanopsin receptors, triggering a healthy morning cortisol pulse and setting the timer for melatonin release ~14–16 hours later.',
    },
    evidence: {
      ro: 'Studii clinice de cronobiologie (aliniere circadiană, latență mai mică la adormire).',
      en: 'Human chronobiology trials (circadian phase alignment, faster sleep onset).',
    },
  },
  {
    id: 'early_dinner',
    level: 1,
    targetCount: 5,
    unitType: 'days',
    title: { ro: 'Ultima masă cu 3h înainte de somn', en: 'Last meal 3h before sleep' },
    detail: {
      ro: 'Oprește alimentația seara pentru puls nocturn scăzut și somn profund.',
      en: 'Close eating window early for lower resting heart rate and deeper sleep.',
    },
    why: {
      ro: 'Digestia târzie crește temperatura corporală și pulsul nocturn, fragmentând somnul profund și afectând sensibilitatea la insulină de dimineață.',
      en: 'Late digestion elevates core temperature and overnight heart rate, fragmenting deep sleep and impairing next-morning insulin sensitivity.',
    },
    evidence: {
      ro: 'Studii clinice pe Early Time-Restricted Eating (eTRE) și calitatea somnului.',
      en: 'Clinical trials on Early Time-Restricted Eating (eTRE) and sleep architecture.',
    },
  },
  {
    id: 'cool_sleep',
    level: 1,
    targetCount: 5,
    unitType: 'days',
    title: { ro: '7–9 ore somn în cameră răcoroasă', en: '7–9h sleep in a cool room' },
    detail: {
      ro: 'Dormitor la 18–19°C și întuneric complet.',
      en: 'Bedroom at 18–19°C (65–66°F) and complete darkness.',
    },
    why: {
      ro: 'Scăderea temperaturii centrale cu ~1°C inițiază somnul profund, etapa în care sistemul glinfatic curăță creierul și se reglează hormonii metabolici (leptină, grelină, testosteron, HGH).',
      en: 'A ~1°C core temperature drop initiates slow-wave sleep, when glymphatic brain clearance occurs and key metabolic hormones (leptin, ghrelin, testosterone, HGH) reset.',
    },
    evidence: {
      ro: 'Meta-analize epidemiologice și studii de laborator pe privare de somn și rezistență la insulină.',
      en: 'Epidemiological meta-analyses and controlled sleep-restriction insulin trials.',
    },
  },
  {
    id: 'daily_walk',
    level: 1,
    targetCount: 5,
    unitType: 'days',
    title: { ro: 'Mers alert 30 min', en: '30 min brisk walk' },
    detail: {
      ro: 'Mișcare zilnică de intensitate joasă pentru control glicemic.',
      en: 'Daily low-intensity movement for glycemic control.',
    },
    why: {
      ro: 'Contracția musculară preia glucoza din sânge prin transportorii GLUT-4 independent de insulină, aplatizând vârfurile glicemice post-masă și reducând inflamația.',
      en: 'Muscle contraction clears blood glucose via insulin-independent GLUT-4 transporters, blunting post-meal glucose spikes and lowering baseline inflammation.',
    },
    evidence: {
      ro: 'Meta-analize pe numărul de pași zilnici (7.000–10.000 pași) și mortalitatea de orice cauză.',
      en: 'Large meta-analyses linking daily step counts (7,000–10,000) to lower all-cause mortality.',
    },
  },
  {
    id: 'slow_breathing',
    level: 1,
    targetCount: 5,
    unitType: 'days',
    title: { ro: 'Respirație lentă 4–6 (5–10 min)', en: 'Slow 4–6 breathing (5–10 min)' },
    detail: {
      ro: '4 secunde inspir nazal, 6 secunde expir lent pentru activarea nervului vag.',
      en: '4 seconds nasal inhale, 6 seconds slow exhale to stimulate the vagus nerve.',
    },
    why: {
      ro: 'Expirul prelungit activează reflexul vagal, comută sistemul nervos din stres (simpatic) în recuperare (parasimpatic), scade cortizolul și crește variabilitatea pulsului (HRV).',
      en: 'Extended exhalation stimulates the vagus nerve, shifts autonomic tone from stress to recovery, lowers cortisol, and increases heart rate variability (HRV).',
    },
    evidence: {
      ro: 'Studii clinice pe respirația rezonantă (5–6 respirații/min), tensiune arterială și HRV.',
      en: 'Clinical trials on resonant-frequency breathing (5–6 breaths/min), blood pressure, and HRV.',
    },
  },

  // Level 2 — Structure (4 anchors -> 9 cumulative)
  {
    id: 'strength_training',
    level: 2,
    targetCount: 4,
    unitType: 'sessions',
    title: { ro: 'Antrenament de forță', en: 'Resistance training' },
    detail: {
      ro: '3–4 sesiuni/săptămână (Upper/Lower) pentru masă musculară și miokine.',
      en: '3–4 sessions/week (Upper/Lower) for muscle mass and anti-inflammatory myokines.',
    },
    why: {
      ro: 'Mușchiul scheletic este cel mai mare „burete” de glucoză din corp și un organ endocrin care secretă miokine antiinflamatoare; păstrarea forței previne fragilitatea după 50 de ani.',
      en: 'Skeletal muscle is the body’s largest glucose sink and secretes anti-inflammatory myokines; preserving strength prevents frailty and metabolic decline after age 50.',
    },
    evidence: {
      ro: 'Meta-analize clinice (British Journal of Sports Medicine) pe antrenamentul de forță și longevitate.',
      en: 'Clinical meta-analyses (BJSM) linking resistance training to lower all-cause mortality.',
    },
  },
  {
    id: 'zone2_150',
    level: 2,
    targetCount: 4,
    unitType: 'sessions',
    title: { ro: 'Cardio Zona 2 (150 min cumulat)', en: 'Zone 2 cardio (150 min cumulative)' },
    detail: {
      ro: '3–5 blocuri la ritm constant în care poți purta o conversație.',
      en: '3–5 blocks at a steady conversational pace.',
    },
    why: {
      ro: 'Antrenează fibrele musculare lente să producă mai multe mitocondrii și să ardă eficient grăsimile și lactatul, baza flexibilității metabolice pe termen lung.',
      en: 'Stimulates slow-twitch fibers to build more mitochondria and oxidize fat and lactate efficiently — the cornerstone of long-term metabolic flexibility.',
    },
    evidence: {
      ro: 'Ghidurile OMS / AHA (150–300 min/săpt. efort aerob moderat) și studii de fiziologie mitocondrială.',
      en: 'WHO / AHA guidelines (150–300 min/wk moderate aerobic work) and mitochondrial physiology data.',
    },
  },
  {
    id: 'thirty_plants',
    level: 2,
    targetCount: 30,
    unitType: 'plants',
    title: { ro: '30 alimente vegetale diferite', en: '30 different plant foods' },
    detail: {
      ro: 'Legume, fructe, verdețuri, condimente, nuci, semințe și leguminoase.',
      en: 'Vegetables, fruits, herbs, spices, nuts, seeds, and legumes.',
    },
    why: {
      ro: 'Fiecare specie vegetală hrănește familii diferite de bacterii intestinale benefice care produc butirat (antiinflamator intestinal și sistemic) și polifenoli protectori.',
      en: 'Each plant species feeds distinct beneficial gut microbes that produce butyrate (an anti-inflammatory short-chain fatty acid) and protective polyphenols.',
    },
    evidence: {
      ro: 'American Gut Project (>10.000 participanți) și studiul clinic PREDIMED.',
      en: 'American Gut Project (>10,000 participants) and the PREDIMED clinical trial.',
    },
  },
  {
    id: 'cold_exposure',
    level: 2,
    targetCount: 4,
    unitType: 'sessions',
    title: { ro: 'Expunere la frig (~11 min/săpt.)', en: 'Cold exposure (~11 min/wk)' },
    detail: {
      ro: 'Duș rece 2–3 min dimineața (separat de antrenamentul de forță).',
      en: '2–3 min cold shower in the morning (separated from strength workouts).',
    },
    why: {
      ro: 'Activează țesutul adipos brun (termogeneză metabolică), eliberează norepinefrină și dopamină susținută și antrenează controlul stresului fără a bloca hipertrofia dacă e făcut dimineața.',
      en: 'Activates brown adipose tissue (metabolic thermogenesis), releases sustained norepinephrine/dopamine, and trains stress tolerance without blunting hypertrophy when kept away from lifting.',
    },
    evidence: {
      ro: 'Studii umane Søberg et al. (~11 min/săpt. total) pe termogeneză și sensibilitate la insulină.',
      en: 'Human studies (Søberg et al., ~11 min/wk cumulative) on thermogenesis and insulin sensitivity.',
    },
  },

  // Level 3 — Optimization (4 anchors -> 13 cumulative)
  {
    id: 'norwegian_4x4',
    level: 3,
    targetCount: 1,
    unitType: 'sessions',
    title: { ro: 'Protocol Norvegian 4×4', en: 'Norwegian 4×4 protocol' },
    detail: {
      ro: '4 min efort intens (85–95% puls max) + 3 min mers ușor × 4.',
      en: '4 min high effort (85–95% max HR) + 3 min easy walk × 4.',
    },
    why: {
      ro: 'Este cel mai eficient protocol testat clinic pentru creșterea volumului bătaie al inimii și a VO2 max — cel mai puternic biomarker de supraviețuire pe termen lung.',
      en: 'The most clinically validated interval protocol for increasing cardiac stroke volume and VO2 max — the single strongest survival biomarker.',
    },
    evidence: {
      ro: 'Studii clinice NTNU (Norvegia) și JAMA Network Open (corelație VO2 max – mortalitate).',
      en: 'NTNU (Norway) clinical trials and JAMA Network Open VO2 max mortality cohort data.',
    },
  },
  {
    id: 'sauna_heat',
    level: 3,
    targetCount: 3,
    unitType: 'sessions',
    title: { ro: 'Saună sau căldură (15–20 min)', en: 'Sauna or heat stress (15–20 min)' },
    detail: {
      ro: '3–4 sesiuni/săptămână la 80–100°C (sau baie fierbinte ~40°C).',
      en: '3–4 sessions/week at 80–100°C (or hot bath ~40°C).',
    },
    why: {
      ro: 'Simulează un efort cardiovascular moderat, activează proteinele de șoc termic (HSP) pentru reparare celulară și reduce markerii de inflamație cronică (hs-CRP).',
      en: 'Mimics moderate cardiovascular conditioning, upregulates heat-shock proteins (HSPs) for cellular repair, and lowers chronic inflammation (hs-CRP).',
    },
    evidence: {
      ro: 'Studiul finlandez Kuopio (Laukkanen et al., >20 ani de urmărire pe adulți).',
      en: 'Finnish Kuopio Study (Laukkanen et al., 20+ years longitudinal follow-up).',
    },
  },
  {
    id: 'fmd_quarterly',
    level: 3,
    targetCount: 1,
    unitType: 'quarter',
    title: { ro: 'Ciclu FMD DIY (5 zile / trimestru)', en: 'DIY FMD cycle (5 days / quarter)' },
    detail: {
      ro: 'Un ciclu de 5 zile per trimestru pentru autofagie și resetare metabolică.',
      en: 'One 5-day cycle per quarter for deep autophagy and metabolic reset.',
    },
    why: {
      ro: 'Scade temporar IGF-1 și mTOR, declanșând reciclarea componentelor celulare deteriorate (autofagie) și regenerarea celulară în Ziua 6, cu reducerea grăsimii viscerale.',
      en: 'Temporarily lowers IGF-1 and mTOR signaling, triggering deep cellular recycling (autophagy) and Day 6 regeneration while reducing visceral fat.',
    },
    evidence: {
      ro: 'Studii clinice randomizate umane Valter Longo et al. (USC, Nature Communications 2024).',
      en: 'Human randomized clinical trials by Valter Longo et al. (USC, Nature Communications 2024).',
    },
  },
  {
    id: 'lab_checkup',
    level: 3,
    targetCount: 1,
    unitType: 'biannual',
    title: { ro: 'Panou analize preventive', en: 'Preventive blood panel' },
    detail: {
      ro: 'Verificare semestrială/anuală a markerilor inflamatori și metabolici.',
      en: 'Semi-annual or annual check of inflammatory and metabolic markers.',
    },
    why: {
      ro: 'Măsoară obiectiv (hs-CRP, insulină, HOMA-IR, ApoB, Vit D) dacă stilul tău de viață chiar funcționează și previne suplimentarea „după ureche”.',
      en: 'Objectively verifies (hs-CRP, insulin, HOMA-IR, ApoB, Vit D) whether your habits are working and prevents blind supplementation.',
    },
    evidence: {
      ro: 'Ghiduri de prevenție cardiometabolică (ESC/AHA pentru ApoB, Lp(a), HOMA-IR).',
      en: 'Cardiometabolic prevention guidelines (ESC/AHA for ApoB, Lp(a), HOMA-IR).',
    },
  },
];

export function getAnchorsForLevel(maxLevel: 1 | 2 | 3): readonly WeeklyAnchorDefinition[] {
  return WEEKLY_ANCHORS.filter((a) => a.level <= maxLevel);
}

/**
 * Returns the maximum weekly count allowed for a given anchor based on its unit type.
 */
export function getAnchorMaxCount(
  anchor: Pick<WeeklyAnchorDefinition, 'unitType' | 'targetCount'>,
): number {
  if (anchor.unitType === 'days') return 7;
  if (anchor.unitType === 'quarter' || anchor.unitType === 'biannual') return 1;
  return anchor.targetCount * 2;
}

export function getAnchorMaxCountById(anchorId: string, fallbackTargetCount: number): number {
  const found = WEEKLY_ANCHORS.find((a) => a.id === anchorId);
  if (!found) {
    return fallbackTargetCount * 2;
  }
  return getAnchorMaxCount(found);
}
