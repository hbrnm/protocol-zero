import type { CoreProtocolPillar, FastingComparisonRow } from '../../types/protocol';

export const CORE_PROTOCOLS: readonly CoreProtocolPillar[] = [
  {
    id: 'circadian_sleep',
    order: 1,
    costBadge: { ro: 'Cost 0 €', en: '€0 cost' },
    evidenceLevel: { ro: 'Dovezi: Maxim', en: 'Evidence: Highest' },
    title: { ro: '1. Aliniere circadiană și Somn', en: '1. Circadian Alignment & Sleep' },
    subtitle: {
      ro: 'Lumină dimineața · Cină devreme · Cameră la 18–19°C',
      en: 'Morning light · Early dinner · Cool 18–19°C room',
    },
    whatItIs: {
      ro: 'Sincronizarea ceasului biologic intern prin 3 ancore gratuite: 10–15 min de lumină naturală în prima oră după trezire, oprirea meselor cu 3 ore înainte de culcare și 7–9 ore de somn într-un dormitor răcoros și întunecat.',
      en: 'Synchronizing your internal biological clock via 3 free anchors: 10–15 min outdoor light within an hour of waking, stopping food 3 hours before bed, and 7–9 hours of sleep in a cool, dark room.',
    },
    whatItDoes: {
      ro: 'Setează curba naturală cortizol (dimineața) → melatonină (seara), scade pulsul de repaus pe timpul nopții, susține reglarea insulinei și activează sistemul glinfatic — mecanismul prin care creierul elimină reziduurile metabolice în somnul profund.',
      en: 'Sets the natural cortisol (morning) → melatonin (evening) curve, lowers overnight resting heart rate, protects insulin sensitivity, and activates the glymphatic system that clears metabolic waste from the brain during deep sleep.',
    },
    whyChosen: {
      ro: 'Este fundația pe care stau toate celelalte protocoale. O singură săptămână de somn fragmentat crește rezistența la insulină și inflamația, anulând o mare parte din beneficiile dietei și sportului.',
      en: 'It is the foundation every other protocol rests on. Even a single week of fragmented sleep increases insulin resistance and inflammation, blunting gains from diet and exercise.',
    },
    replacesHype: {
      ro: 'Saltele cu răcire activă de 4.000 €, inele smart scumpe și suplimente exotice de somn.',
      en: '€4,000 active-cooling mattresses, pricey sleep wearables, and exotic sleep stacks.',
    },
    howToApply: {
      ro: 'Începe din Nivelul 1 al tab-ului Plan: iese afară (nu prin geam) 10 min dimineața și închide bucătăria cu 3 ore înainte de somn cel puțin 5 zile pe săptămână.',
      en: 'Start in Plan Level 1: step outside (not behind glass) for 10 min each morning and close the kitchen 3 hours before bedtime at least 5 days per week.',
    },
  },
  {
    id: 'movement_triad',
    order: 2,
    costBadge: { ro: '0 € / sală standard', en: '€0 / standard gym' },
    evidenceLevel: { ro: 'Dovezi: Maxim', en: 'Evidence: Highest' },
    title: { ro: '2. Triada Mișcării (Forță + Zona 2 + 4×4)', en: '2. The Movement Triad (Strength + Zone 2 + 4×4)' },
    subtitle: {
      ro: '2–4× forță · 150 min Zona 2 · 1× Norvegian 4×4 / săpt.',
      en: '2–4× strength · 150 min Zone 2 · 1× Norwegian 4×4 / wk',
    },
    whatItIs: {
      ro: 'Combinarea săptămânală a trei tipuri complementare de efort: antrenament cu greutăți, cardio aerob moderat (ritm la care poți vorbi în propoziții) și o singură sesiune de intervale intense (4 min efort susținut + 3 min mers × 4).',
      en: 'Combining three complementary weekly training stimuli: resistance training, steady aerobic cardio (conversational pace), and one high-intensity interval session (4 min hard + 3 min easy × 4).',
    },
    whatItDoes: {
      ro: 'Forța protejează masa musculară, densitatea osoasă și eliberează miokine antiinflamatoare. Zona 2 stimulează biogeneza mitocondrială și oxidarea grăsimilor. Protocolul 4×4 crește VO2 max — cel mai puternic predictor clinic al longevității.',
      en: 'Strength preserves muscle mass, bone density, and releases anti-inflammatory myokines. Zone 2 drives mitochondrial biogenesis and fat oxidation. The 4×4 protocol raises VO2 max — the strongest measurable clinical predictor of lifespan.',
    },
    whyChosen: {
      ro: 'Cele trei sisteme (muscular, mitocondrial și cardiorespirator maxim) nu se substituie între ele. Nicio intervenție farmacologică sau supliment nu replică acest efect cumulat asupra mortalității de orice cauză.',
      en: 'These three systems (muscular, mitochondrial, peak cardiorespiratory) cannot substitute for each other. No drug or supplement replicates their combined reduction in all-cause mortality.',
    },
    replacesHype: {
      ro: 'Antrenori privați zilnici, teste VO2 max periodice în clinici și „pastile anti-îmbătrânire” (NAD+, resveratrol).',
      en: 'Daily private trainers, expensive clinic VO2 max panels, and "anti-aging pills" (NAD+, resveratrol).',
    },
    howToApply: {
      ro: 'Urmează șablonul Luni–Duminică (sau Modul Săptămână Aglomerată: 2× Full Body + 1× 4×4) din sub-tab-ul Rutină Săptămânală.',
      en: 'Follow the Monday–Sunday schedule (or Busy Week Mode: 2× Full Body + 1× 4×4) in the Weekly Routine sub-tab.',
    },
    actionLink: 'training',
  },
  {
    id: 'nutrition_30_plants',
    order: 3,
    costBadge: { ro: 'Buget normal de piață', en: 'Normal grocery budget' },
    evidenceLevel: { ro: 'Dovezi: Foarte ridicat', en: 'Evidence: Very High' },
    title: { ro: '3. Nutriție integrală & 30 de plante / săpt.', en: '3. Whole-Food Nutrition & 30 Plants / Week' },
    subtitle: {
      ro: 'Model mediteranean · Proteină adecvată · Diversitate microbiom',
      en: 'Mediterranean pattern · Adequate protein · Microbiome diversity',
    },
    whatItIs: {
      ro: 'O alimentație bazată pe alimente minim procesate (ulei de măsline extravirgin, pește/carne slabă, ouă, nuci, leguminoase) combinată cu ținta practică de a consuma 30 de specii vegetale diferite pe săptămână (legume, fructe, condimente, semințe, verdețuri).',
      en: 'A minimally processed diet (extra-virgin olive oil, fish/lean protein, eggs, nuts, legumes) paired with the practical target of eating 30 distinct plant foods per week (vegetables, fruits, herbs, spices, nuts, seeds).',
    },
    whatItDoes: {
      ro: 'Furnizează polifenoli și fibre fermentabile care produc acizi grași cu lanț scurt (butirat) în intestin, reducând inflamația sistemică (hs-CRP), îmbunătățind profilul lipidic (ApoB/TG) și stabilizând glicemia.',
      en: 'Supplies polyphenols and fermentable fibers that generate short-chain fatty acids (butyrate) in the gut, lowering systemic inflammation (hs-CRP), improving ApoB/triglycerides, and stabilizing blood glucose.',
    },
    whyChosen: {
      ro: 'Susținut de două repere majore umane: studiul randomizat PREDIMED (reducerea evenimentelor cardiovasculare) și American Gut Project (diversitatea microbiomului corelată direct cu pragul de 30+ plante/săptămână).',
      en: 'Backed by two landmark human studies: the PREDIMED randomized trial (cardiovascular reduction) and the American Gut Project (microbiome diversity strongly tied to 30+ plant species/week).',
    },
    replacesHype: {
      ro: 'Pudre scumpe „Greens”, abonamente de probiotice generice și meniuri de chef privat.',
      en: 'Overpriced "Greens" powders, generic probiotic subscriptions, and private chef meal plans.',
    },
    howToApply: {
      ro: 'Nu trebuie să fii vegan: fiecare condiment (turmeric, oregano, usturoi), nucă, sămânță sau legumă diferită se pune ca 1 punct în contorul de 30 de plante din Nivelul 2.',
      en: 'You do not need to be vegan: every distinct herb, spice, nut, seed, fruit, or vegetable counts as 1 point toward the 30-plant counter in Plan Level 2.',
    },
  },
  {
    id: 'fmd_diy',
    order: 4,
    costBadge: { ro: '~15% din prețul comercial', en: '~15% of commercial kit cost' },
    evidenceLevel: { ro: 'Dovezi: Ridicat (clinic)', en: 'Evidence: High (clinical)' },
    title: { ro: '4. Resetare metabolică — FMD DIY (5 zile)', en: '4. Metabolic Reset — DIY FMD (5 Days)' },
    subtitle: {
      ro: 'Post care imită postul · Low-protein vegetal · De 2–4× / an',
      en: 'Fasting-Mimicking Diet · Low-protein plant-based · 2–4× / yr',
    },
    whatItIs: {
      ro: 'Protocol alimentar vegetal de 5 zile (Ziua 1: ~1.100 kcal; Zilele 2–5: ~780 kcal, cu proteine ținute foarte jos la 15–25 g/zi), urmat de o zi de tranziție controlată (Ziua 6), dezvoltat pe baza cercetărilor dr. Valter Longo (USC).',
      en: 'A 5-day plant-based protocol (Day 1: ~1,100 kcal; Days 2–5: ~780 kcal, keeping protein very low at 15–25 g/day), followed by a structured refeeding day (Day 6), modeled on Dr. Valter Longo’s USC research.',
    },
    whatItDoes: {
      ro: 'Epuizează glicogenul hepatic și reduce semnalele celulare IGF-1 și mTOR, „păcălind” organismul să declanșeze autofagia (reciclarea componentelor celulare uzate) în zilele 3–5 și regenerarea celulară la realimentarea din Ziua 6. Reduce grăsimea viscerală și hs-CRP.',
      en: 'Depletes liver glycogen and downregulates IGF-1 and mTOR nutrient sensors, tricking the body into triggering deep autophagy (cellular recycling) on days 3–5 and cellular regeneration upon refeeding on Day 6. Reduces visceral fat and hs-CRP.',
    },
    whyChosen: {
      ro: 'Oferă beneficiile profunde ale unui post prelungit cu risc și disconfort mult mai mici decât un post negru de 5 zile doar cu apă, fiind validat în studii clinice umane pe markeri metabolici și vârstă biologică.',
      en: 'Delivers the deep metabolic benefits of prolonged fasting with far lower risk and fatigue than a 5-day water-only fast, validated in human clinical trials on metabolic markers and biological age.',
    },
    replacesHype: {
      ro: 'Kituri comerciale FMD de 200+ € per ciclu, cure de „detox cu sucuri” fără dovezi și perfuzii de longevitate.',
      en: '€200+ commercial FMD boxes per cycle, unproven juice cleanses, and longevity IV drips.',
    },
    howToApply: {
      ro: 'Execută de 2–4 ori pe an (trimestrial) folosind meniul cântărit crud, lista interactivă de cumpărături și planul de deload din sub-tab-ul FMD DIY.',
      en: 'Run 2–4 times per year (quarterly) using the raw-weighed menu, interactive shopping list, and workout deload plan in the DIY FMD sub-tab.',
    },
    precautions: {
      ro: 'Nerecomandat persoanelor subponderale, sub 18 ani, gravidelor/mamelor care alăptează, persoanelor cu istoric de tulburări alimentare sau celor sub medicație hipoglicemiantă fără acordul medicului.',
      en: 'Not for underweight individuals, under 18, pregnant/breastfeeding women, anyone with a history of eating disorders, or people on glucose-lowering medication without physician approval.',
    },
    actionLink: 'fmd',
  },
  {
    id: 'thermal_stress',
    order: 5,
    costBadge: { ro: '0 € / abonament sală', en: '€0 / gym membership' },
    evidenceLevel: { ro: 'Dovezi: Foarte ridicat (căldură)', en: 'Evidence: Very High (heat)' },
    title: { ro: '5. Stres termic controlat (Saună + Frig)', en: '5. Controlled Thermal Stress (Sauna + Cold)' },
    subtitle: {
      ro: 'Saună 15–20 min (3–4×/săpt.) · Duș rece ~11 min/săpt.',
      en: 'Sauna 15–20 min (3–4×/wk) · Cold shower ~11 min/wk',
    },
    whatItIs: {
      ro: 'Expunere deliberată și dozată la căldură (saună la 80–100°C sau baie fierbinte ~40°C) și la frig (duș rece de 2–3 min dimineața, cumulat ~11 min/săptămână).',
      en: 'Deliberate, dosed exposure to heat (80–100°C sauna or ~40°C hot bath) and cold (2–3 min morning cold showers totaling ~11 min/week).',
    },
    whatItDoes: {
      ro: 'Căldura activează proteinele de șoc termic (HSP) care repară proteinele celulare deteriorate, îmbunătățește funcția endotelială și scade hs-CRP. Frigul activează grăsimea brună, crește norepinefrina și reziliența sistemului nervos.',
      en: 'Heat activates heat-shock proteins (HSPs) that repair damaged cellular proteins, improves vascular endothelial function, and lowers hs-CRP. Cold activates brown fat, increases norepinephrine, and builds nervous resilience.',
    },
    whyChosen: {
      ro: 'Studiul finlandez Kuopio (urmărire de peste 20 de ani pe mii de adulți) a arătat reduceri majore ale mortalității cardiovasculare și de orice cauză proporționale cu frecvența saunei.',
      en: 'The Finnish Kuopio cohort study (20+ years following thousands of adults) showed major dose-dependent reductions in cardiovascular and all-cause mortality with frequent sauna use.',
    },
    replacesHype: {
      ro: 'Criosaune cu azot lichid și căzi comerciale de ice-bath cu chiller de 3.000–6.000 €.',
      en: 'Liquid-nitrogen cryotherapy chambers and €3,000–€6,000 commercial ice-bath chillers.',
    },
    howToApply: {
      ro: 'Integrat direct în Rutina Săptămânală: frigul dimineața (separat de antrenamentul de forță ca să nu blocheze hipertrofia), iar sauna imediat post-antrenament.',
      en: 'Integrated into the Weekly Routine: cold in the morning (separated from lifting to avoid blunting hypertrophy), and sauna immediately post-workout.',
    },
    precautions: {
      ro: 'Hidratează-te cu electroliți după saună; evită expunerile termice extreme dacă ai hipertensiune necontrolată sau afecțiuni cardiovasculare instabile.',
      en: 'Rehydrate with electrolytes after sauna; avoid extreme thermal stress if you have uncontrolled hypertension or unstable cardiovascular conditions.',
    },
    actionLink: 'training',
  },
  {
    id: 'slow_breathing',
    order: 6,
    costBadge: { ro: 'Cost 0 €', en: '€0 cost' },
    evidenceLevel: { ro: 'Dovezi: Ridicat', en: 'Evidence: High' },
    title: { ro: '6. Reglare nervoasă (4–6, NSDR) & Sănătate Socială', en: '6. Nervous Regulation (4–6, NSDR) & Social Health' },
    subtitle: {
      ro: 'Respirație 4–6 · NSDR 10–15 min · Micro-interacțiuni sociale zilnice',
      en: '4–6 Breathing · NSDR 10–15 min · Daily face-to-face social contact',
    },
    whatItIs: {
      ro: 'Respirație conștientă pe nas la o frecvență de ~5–6 respirații pe minut (4 secunde inspir, 6 secunde expir lung), practicată 5–10 minute în momente de stres sau seara înainte de somn.',
      en: 'Deliberate nasal breathing at ~5–6 breaths per minute (4 seconds inhale, 6 seconds extended exhale), practiced for 5–10 minutes during stress or before sleep.',
    },
    whatItDoes: {
      ro: 'Expirul prelungit (4–6), sesiunile NSDR și interacțiunile sociale directe stimulează nervul vag, calmează axa HPA (cortizol, hs-CRP, IL-6) și contracarează inflammaging-ul accelerat de stresul cronic și izolare.',
      en: 'Extended exhales (4–6), NSDR sessions, and real face-to-face social contact stimulate the vagus nerve, calm the HPA stress axis (cortisol, hs-CRP, IL-6), and counter chronic-stress inflammaging.',
    },
    whyChosen: {
      ro: 'Stresul cronic menține cortizolul și inflamația ridicate chiar și când mănânci și te antrenezi corect. Este cea mai rapidă și accesibilă metodă fiziologică validată clinic de a schimba starea sistemului nervos.',
      en: 'Chronic stress keeps cortisol and inflammation elevated even with good diet and exercise. This is the fastest, zero-cost, clinically validated physiological lever to shift autonomic state.',
    },
    replacesHype: {
      ro: 'Dispozitive comerciale de stimulare vagală (300–600 €) și aplicații de meditație cu abonament lunar.',
      en: '€300–€600 commercial vagus-nerve stimulators and subscription meditation apps.',
    },
    howToApply: {
      ro: 'Bifează în Nivelul 1 din tab-ul Plan: 5 minute după prânz, după antrenament sau înainte de culcare (30 de cicluri de 4s inspir + 6s expir).',
      en: 'Track in Plan Level 1: 5 minutes after lunch, post-workout, or before bed (30 cycles of 4s inhale + 6s exhale).',
    },
  },
];

export const FASTING_COMPARISON: readonly FastingComparisonRow[] = [
  {
    id: 'tre',
    method: { ro: 'Post Intermitent (TRE, ex. 16:8)', en: 'Time-Restricted Eating (TRE, e.g. 16:8)' },
    structure: { ro: '16h post / 8h mâncat, zilnic', en: '16h fast / 8h eating window, daily' },
    proteinIntake: { ro: 'Normal / ridicat în fereastra de masă', en: 'Normal / high inside eating window' },
    autophagyLevel: { ro: 'Moderat (începe ușor spre ora 16)', en: 'Moderate (mild onset near hour 16)' },
    muscleRisk: {
      ro: 'Minim — masa musculară e protejată cu proteină adecvată + forță.',
      en: 'Minimal — muscle is fully protected with adequate protein + lifting.',
    },
    primaryGoal: {
      ro: 'Control caloric, ritm circadian, digestie și somn mai bun.',
      en: 'Caloric control, circadian alignment, digestion, and better sleep.',
    },
  },
  {
    id: 'adf',
    method: { ro: 'Alternate-Day Fasting (ADF)', en: 'Alternate-Day Fasting (ADF)' },
    structure: { ro: 'O zi normală / o zi post (0–500 kcal)', en: '1 normal day / 1 fast day (0–500 kcal)' },
    proteinIntake: {
      ro: 'Ridicat în zilele de mâncat; foarte mic/zero în ziua de post',
      en: 'High on feeding days; very low/zero on fasting days',
    },
    autophagyLevel: { ro: 'Ridicat (în fereastra de 24–36h)', en: 'High (during the 24–36h window)' },
    muscleRisk: {
      ro: 'Moderat, dar controlabil (forța și proteina se pun în zilele de mâncat).',
      en: 'Moderate but manageable (schedule heavy lifting & protein on feeding days).',
    },
    primaryGoal: {
      ro: 'Deficit caloric structurat, scădere în greutate și sensibilitate la insulină.',
      en: 'Structured caloric deficit, fat loss, and insulin sensitivity.',
    },
  },
  {
    id: 'fmd',
    method: { ro: 'Fasting-Mimicking Diet (FMD DIY)', en: 'Fasting-Mimicking Diet (DIY FMD)' },
    structure: { ro: '5 zile consecutive (780–1.100 kcal/zi), trimestrial', en: '5 consecutive days (780–1,100 kcal/day), quarterly' },
    proteinIntake: { ro: 'Foarte mic (~15–25 g/zi, exclusiv vegetal)', en: 'Very low (~15–25 g/day, plant-only)' },
    autophagyLevel: { ro: 'Maxim (zilele 3–5 + regenerare Ziua 6)', en: 'Peak (days 3–5 + Day 6 regeneration)' },
    muscleRisk: {
      ro: 'Necesită deload în cele 5 zile; raportul masă slabă se păstrează după realimentare.',
      en: 'Requires 5-day deload; lean-mass ratio rebounds well after Day 6 refeeding.',
    },
    primaryGoal: {
      ro: 'Longevitate, reducerea inflamației (hs-CRP) și resetare metabolică profundă.',
      en: 'Longevity, chronic inflammation (hs-CRP) reduction, and deep metabolic reset.',
    },
  },
];
