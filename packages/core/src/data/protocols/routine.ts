import type { LongevityRoutineData } from '../../types/protocol';

export const LONGEVITY_ROUTINE: LongevityRoutineData = {
  triadExplanation: [
    {
      pillar: { ro: '1. Forță (60–85% 1RM) & Rezistență (40% 1RM)', en: '1. Strength (60–85% 1RM) & Endurance (40% 1RM)' },
      dose: { ro: '2–4× / săpt. (35–40 min)', en: '2–4× / wk (35–40 min)' },
      mechanism: {
        ro: 'Forța (60–85% 1RM) protejează masa musculară, oasele și eliberează miokine (BDNF, irisină), iar blocurile de rezistență moderată (40% 1RM, 15–20 rep) susțin reînnoirea imunitară.',
        en: 'Heavy strength (60–85% 1RM) protects muscle, bone density, and releases myokines (BDNF, irisin), while moderate muscular endurance (40% 1RM, 15–20 reps) supports immune renewal.',
      },
    },
    {
      pillar: { ro: '2. Cardio Zona 2', en: '2. Zone 2 Cardio' },
      dose: { ro: '150 min cumulat / săpt.', en: '150 min cumulative / wk' },
      mechanism: {
        ro: 'Ritm constant la care poți purta o conversație. Crește densitatea mitocondriilor și capacitatea celulelor de a arde eficient grăsimile.',
        en: 'Steady conversational pace. Expands mitochondrial density and cellular fat-oxidation capacity.',
      },
    },
    {
      pillar: { ro: '3. Protocol Norvegian 4×4', en: '3. Norwegian 4×4 Protocol' },
      dose: { ro: '1× / săpt. (25 min total)', en: '1× / wk (25 min total)' },
      mechanism: {
        ro: '4 min efort intens (85–95% puls max) + 3 min mers ușor × 4. Crește VO2 max — cel mai puternic predictor măsurabil al longevității.',
        en: '4 min high effort (85–95% max HR) + 3 min easy walk × 4. Raises VO2 max — the strongest measurable predictor of longevity.',
      },
    },
  ],
  thermalLogic: [
    {
      title: { ro: 'De ce frigul dimineața (separat de forță)?', en: 'Why cold in the morning (away from lifting)?' },
      detail: {
        ro: 'Imersia în frig imediat după greutăți atenuează semnalul inflamator necesar creșterii musculare. Făcut dimineața sau în zilele de pauză, oferă beneficiul de norepinefrină și grăsime brună fără a sabota forța.',
        en: 'Cold exposure right after lifting blunts the inflammatory signaling required for muscle growth. Done in the morning or on rest days, you keep norepinephrine and brown-fat benefits without hurting strength.',
      },
    },
    {
      title: { ro: 'De ce sauna merge post-antrenament?', en: 'Why sauna works post-workout?' },
      detail: {
        ro: 'Căldura prelungește adaptarea cardiovasculară, activează proteinele de șoc termic (HSP) și relaxează sistemul nervos. Alternativă acasă: baie fierbinte (~40°C) 20 min cu 90 min înainte de somn.',
        en: 'Heat extends cardiovascular conditioning, upregulates heat-shock proteins (HSPs), and relaxes the nervous system. Home alternative: 20 min hot bath (~40°C) 90 min before bed.',
      },
    },
  ],
  standardWeek: [
    {
      dayKey: 'mon',
      dayLabel: { ro: 'Luni', en: 'Monday' },
      training: { ro: 'Forță Upper (60–85% 1RM) 35–40 min + Zonă 2 15–20 min', en: 'Upper Strength (60–85% 1RM) 35–40 min + Zone 2 15–20 min' },
      thermal: { ro: 'Frig: Duș rece 2 min (dimineața)', en: 'Cold: 2 min cold shower (morning)' },
    },
    {
      dayKey: 'tue',
      dayLabel: { ro: 'Marți', en: 'Tuesday' },
      training: { ro: 'Forță Lower (60–85% 1RM) 35–40 min + Zonă 2 15–20 min', en: 'Lower Strength (60–85% 1RM) 35–40 min + Zone 2 15–20 min' },
      thermal: { ro: 'Căldură: Saună 15 min (post-antrenament)', en: 'Heat: 15 min sauna (post-workout)' },
    },
    {
      dayKey: 'wed',
      dayLabel: { ro: 'Miercuri', en: 'Wednesday' },
      training: { ro: 'Recuperare activă: 30–40 min mers alert (Zonă 2)', en: 'Active recovery: 30–40 min brisk walk (Zone 2)' },
      thermal: { ro: 'Frig: Duș rece 3 min (dim.) + Saună 15–20 min (opțional)', en: 'Cold: 3 min cold shower (AM) + Sauna 15–20 min (optional)' },
    },
    {
      dayKey: 'thu',
      dayLabel: { ro: 'Joi', en: 'Thursday' },
      training: { ro: 'Forță Upper (60–85% 1RM) 35–40 min + Zonă 2 15–20 min', en: 'Upper Strength (60–85% 1RM) 35–40 min + Zone 2 15–20 min' },
      thermal: { ro: 'Frig: Duș rece 2 min (dimineața)', en: 'Cold: 2 min cold shower (morning)' },
    },
    {
      dayKey: 'fri',
      dayLabel: { ro: 'Vineri', en: 'Friday' },
      training: { ro: 'Forță (Lower) 35 min + Protocol Norvegian 4×4 (25 min)', en: 'Strength (Lower) 35 min + Norwegian 4×4 (25 min)' },
      thermal: { ro: 'Căldură: Saună 15 min (post-antrenament)', en: 'Heat: 15 min sauna (post-workout)' },
    },
    {
      dayKey: 'sat',
      dayLabel: { ro: 'Sâmbătă', en: 'Saturday' },
      training: { ro: 'Zonă 2 în aer liber: 45–60 min (mers alert / bicicletă)', en: 'Outdoor Zone 2: 45–60 min (brisk walk / cycling)' },
      thermal: { ro: 'Frig: Duș rece 2 min + Saună 15–20 min', en: 'Cold: 2 min cold shower + Sauna 15–20 min' },
    },
    {
      dayKey: 'sun',
      dayLabel: { ro: 'Duminică', en: 'Sunday' },
      training: { ro: 'Odihnă / 15 min mobilitate ușoară', en: 'Rest / 15 min light mobility' },
      thermal: { ro: 'Frig: Duș rece 2 min (dimineața)', en: 'Cold: 2 min cold shower (morning)' },
    },
  ],
  busyWeek: [
    {
      dayKey: 'mon',
      dayLabel: { ro: 'Luni', en: 'Monday' },
      training: { ro: 'Full Body Rezistență (40% 1RM, 35–40 min) + 15 min mers înclinat', en: 'Full Body Endurance (40% 1RM, 35–40 min) + 15 min incline walk' },
      thermal: { ro: 'Duș rece 2 min dimineața', en: '2 min cold shower in the morning' },
    },
    {
      dayKey: 'tue',
      dayLabel: { ro: 'Marți', en: 'Tuesday' },
      training: { ro: 'Mers alert 30 min (în pauză sau spre muncă)', en: '30 min brisk walk (commute or lunch break)' },
      thermal: { ro: 'Ancore somn (cină devreme + cameră răcoroasă)', en: 'Sleep anchors (early dinner + cool room)' },
    },
    {
      dayKey: 'wed',
      dayLabel: { ro: 'Miercuri', en: 'Wednesday' },
      training: { ro: 'Odihnă + 5 min respirație lentă (4s inspir / 6s expir)', en: 'Rest + 5 min slow breathing (4s inhale / 6s exhale)' },
      thermal: { ro: 'Duș rece 2 min dimineața', en: '2 min cold shower in the morning' },
    },
    {
      dayKey: 'thu',
      dayLabel: { ro: 'Joi', en: 'Thursday' },
      training: { ro: 'Full Body Rezistență (40% 1RM, 35–40 min) + 15 min mers înclinat', en: 'Full Body Endurance (40% 1RM, 35–40 min) + 15 min incline walk' },
      thermal: { ro: 'Baie fierbinte / saună 15–20 min (opțional)', en: 'Hot bath / sauna 15–20 min (optional)' },
    },
    {
      dayKey: 'fri',
      dayLabel: { ro: 'Vineri', en: 'Friday' },
      training: { ro: 'Protocol Norvegian 4×4 (25 min total)', en: 'Norwegian 4×4 Protocol (25 min total)' },
      thermal: { ro: 'Duș rece 2 min dimineața', en: '2 min cold shower in the morning' },
    },
    {
      dayKey: 'sat',
      dayLabel: { ro: 'Sâmbătă', en: 'Saturday' },
      training: { ro: 'Mers alert 40–45 min în aer liber', en: '40–45 min outdoor brisk walk' },
      thermal: { ro: 'Saună 15–20 min (opțional)', en: '15–20 min sauna (optional)' },
    },
    {
      dayKey: 'sun',
      dayLabel: { ro: 'Duminică', en: 'Sunday' },
      training: { ro: 'Odihnă completă', en: 'Complete rest' },
      thermal: { ro: 'Pregătire săptămână + somn 8h', en: 'Week prep + 8h sleep' },
    },
  ],
  antiSabotageRules: [
    {
      ro: 'Separă frigul de forță: fă dușul rece dimineața sau în zilele de pauză, nu imediat după greutăți (blochează semnalul hipertrofic).',
      en: 'Separate cold from strength: take cold showers in the morning or on rest days, not immediately after lifting (blunts hypertrophy signaling).',
    },
    {
      ro: 'Sauna merge imediat după antrenament (sau o baie fierbinte la ~40°C de 20 min cu 90 min înainte de somn).',
      en: 'Sauna works great immediately post-workout (or a 20 min hot bath at ~40°C 90 min before bed).',
    },
    {
      ro: 'În săptămânile aglomerate, păstrează 2× Full Body + 1× 4×4 + somnul — conservă ~80% din beneficii.',
      en: 'During hectic weeks, keep 2× Full Body + 1× 4×4 + sleep anchors — preserves ~80% of benefits.',
    },
  ],
};
