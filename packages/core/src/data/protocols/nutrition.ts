import type { DailyNutritionProtocolData } from '../../types/protocol';

export const DAILY_NUTRITION_PROTOCOL: DailyNutritionProtocolData = {
  overview: {
    ro: 'Nu ai nevoie de numărat calorii sau rețete complicate. Combină zilnic formula farfuriei (proteină adecvată + fibre + grăsimi integrale) cu ținta de 30 de specii vegetale diferite pe săptămână și fereastra alimentară închisă cu 3 ore înainte de somn.',
    en: 'You do not need calorie counting or complex recipes. Combine the daily plate formula (adequate protein + fiber + whole fats) with 30 distinct plant foods per week and closing your kitchen 3 hours before sleep.',
  },
  plateRules: [
    {
      id: 'fiber_half',
      portion: { ro: '1/2 farfurie', en: '1/2 plate' },
      title: { ro: 'Legume, verdețuri & fibre', en: 'Vegetables, greens & fiber' },
      detail: {
        ro: 'Volum mare, densitate calorică mică, polifenoli și prebiotice pentru microbiom (butirat).',
        en: 'High volume, low calorie density, polyphenols, and prebiotic fibers for gut butyrate.',
      },
    },
    {
      id: 'protein_anchor',
      portion: { ro: '30–40 g / masă', en: '30–40 g / meal' },
      title: { ro: 'Ancora de proteină completă', en: 'Complete protein anchor' },
      detail: {
        ro: '~1 palmă și jumătate (ouă, pește, pui/curcan, iaurt grecesc/skyr, tofu + leguminoase) pentru sinteza proteică musculară și sațietate.',
        en: '~1.5 palms (eggs, fish, poultry, Greek yogurt/skyr, tofu + legumes) to trigger muscle protein synthesis and satiety.',
      },
    },
    {
      id: 'whole_fats',
      portion: { ro: '1–2 linguri', en: '1–2 tbsp' },
      title: { ro: 'Grăsimi integrale neprocesate', en: 'Unprocessed whole fats' },
      detail: {
        ro: 'Ulei de măsline extravirgin (EVOO adăugat crud), măsline, avocado, nuci românești, semințe de in/chia.',
        en: 'Extra-virgin olive oil (EVOO added raw), olives, avocado, walnuts, flax/chia seeds.',
      },
    },
    {
      id: 'slow_carbs',
      portion: { ro: '1 pumn (opțional)', en: '1 fist (optional)' },
      title: { ro: 'Carbohidrați lenți (în jurul mișcării)', en: 'Slow carbs (around activity)' },
      detail: {
        ro: 'Linte, năut, fasole, cartof dulce, ovăz integral, fructe de pădure — ajustați în funcție de antrenament.',
        en: 'Lentils, chickpeas, beans, sweet potato, whole oats, berries — scaled to training volume.',
      },
    },
  ],
  mealOrderRule: {
    title: {
      ro: 'Ordinea alimentelor la masă (aplatizarea glicemiei)',
      en: 'Food sequencing (blunting glucose spikes)',
    },
    steps: {
      ro: '1. Legume / salată (fibre) → 2. Proteină & grăsimi → 3. Carbohidrați / amidon la final',
      en: '1. Vegetables / salad (fiber) → 2. Protein & fats → 3. Starches / fruit last',
    },
    rationale: {
      ro: 'Fibrele și grăsimile încetinesc golirea gastrică și reduc vârful glicemic și insulinic post-masă fără a schimba alimentele.',
      en: 'Fiber and fat slow gastric emptying, flattening post-meal glucose and insulin spikes without changing what you eat.',
    },
  },
  circadianWindow: {
    title: {
      ro: 'Sincronizare circadiană (eTRE 12–16h)',
      en: 'Circadian timing (eTRE 12–16h)',
    },
    detail: {
      ro: 'Dimineața: apă + un praf de sare înainte de cafea. Oprește mâncatul cu cel puțin 3 ore înainte de culcare pentru somn profund și puls nocturn redus.',
      en: 'Morning: water + a pinch of salt before coffee. Stop eating at least 3 hours before bedtime for deeper sleep and lower overnight HR.',
    },
  },
  mealTemplates: [
    {
      id: 'oats_protein_bowl',
      slot: 'morning',
      title: { ro: 'Bol proteic cu ovăz, chia & afine', en: 'Protein Oats, Chia & Berry Bowl' },
      prepMinutes: '5 min',
      proteinGrams: '~35 g',
      plantsCount: '6–7',
      formula: {
        ro: '200 g iaurt grecesc 2% sau skyr (sau 150 g iaurt + 15 g whey/proteină) + 40 g ovăz integral + 1 lg semințe chia + 1 lgt in măcinat + 80 g afine/zmeură + 20 g nuci + scorțișoară.',
        en: '200 g 2% Greek yogurt or skyr (or 150 g yogurt + 15 g whey) + 40 g whole oats + 1 tbsp chia + 1 tsp ground flax + 80 g berries + 20 g walnuts + cinnamon.',
      },
      swapNote: {
        ro: 'Variantă fără lactate: lapte de soia neîndulcit + 25 g izolat proteic vegetal.',
        en: 'Dairy-free swap: unsweetened soy milk + 25 g plant protein isolate.',
      },
    },
    {
      id: 'mediterranean_eggs',
      slot: 'morning',
      title: { ro: 'Omletă mediteraneană cu verdețuri', en: 'Mediterranean Greens Omelet' },
      prepMinutes: '8 min',
      proteinGrams: '~34 g',
      plantsCount: '5–6',
      formula: {
        ro: '3 ouă întregi + 100 g brânză cottage/telemea slabă + 100 g spanac sau rucola + 100 g roșii + ceapă verde + măsline + 1 lg EVOO crud + 1 felie pâine integrală cu maia.',
        en: '3 whole eggs + 100 g cottage cheese + 100 g spinach/arugula + 100 g tomatoes + scallions + olives + 1 tbsp raw EVOO + 1 slice whole-grain sourdough.',
      },
      swapNote: {
        ro: 'Adaugă pătrunjel, oregano și piper negru pentru +2 puncte în contorul de 30 plante.',
        en: 'Finish with parsley, oregano, and black pepper for +2 points toward 30 plants.',
      },
    },
    {
      id: 'fatty_fish_salad',
      slot: 'main',
      title: { ro: 'Salată completă cu sardine / macrou & năut', en: 'Fatty Fish & Chickpea Power Salad' },
      prepMinutes: '5 min',
      proteinGrams: '~36 g',
      plantsCount: '7–8',
      formula: {
        ro: '1 conservă sardine sau macrou în ulei de măsline (sau 150 g somon) + 100 g năut/linte fiartă + bază mare de rucola/salată, ardei gras, castravete, roșii, ceapă roșie, lămâie + 15 g semințe dovleac.',
        en: '1 tin sardines or mackerel in olive oil (or 150 g salmon) + 100 g cooked chickpeas/lentils + large base of arugula/greens, bell pepper, cucumber, tomato, red onion, lemon + 15 g pumpkin seeds.',
      },
      swapNote: {
        ro: 'Aduce ~1,5–2 g EPA+DHA naturali + fibre solubile într-o singură farfurie fără gătit.',
        en: 'Delivers ~1.5–2 g natural EPA+DHA + soluble fiber in one zero-cook bowl.',
      },
    },
    {
      id: 'strength_tray_plate',
      slot: 'main',
      title: { ro: 'Farfurie post-antrenament (tavă rapidă)', en: 'Post-Workout Sheet-Pan Plate' },
      prepMinutes: '15 min',
      proteinGrams: '~40 g',
      plantsCount: '6',
      formula: {
        ro: '160–180 g piept de pui/curcan sau 200 g tofu ferm + 300 g legume coapte/abur (broccoli, dovlecel, morcov, ciuperci) + 150 g cartof dulce copt + usturoi, turmeric + 1 lg EVOO crud în farfurie.',
        en: '160–180 g chicken/turkey breast or 200 g firm tofu + 300 g roasted/steamed veg (broccoli, zucchini, carrot, mushrooms) + 150 g baked sweet potato + garlic, turmeric + 1 tbsp raw EVOO on plate.',
      },
      swapNote: {
        ro: 'Coace legumele și cartoful dulce o singură dată duminica pentru 3–4 prânzuri rapide.',
        en: 'Roast vegetables and sweet potatoes in one Sunday batch for 3–4 fast lunches.',
      },
    },
    {
      id: 'light_evening_soup',
      slot: 'main',
      title: { ro: 'Cină ușoară: supă cremă + proteină simplă', en: 'Light Dinner: Cream Soup + Lean Protein' },
      prepMinutes: '10 min',
      proteinGrams: '~32 g',
      plantsCount: '5–6',
      formula: {
        ro: 'Bol mare de supă cremă de legume (dovlecel, țelină, morcov, praz, condimente) + 150 g pește alb la abur/cuptor sau 150 g piept pui / 200 g cottage cheese + 1 lg EVOO.',
        en: 'Large bowl of vegetable cream soup (zucchini, celery, carrot, leek, herbs) + 150 g steamed/baked white fish or chicken breast / 200 g cottage cheese + 1 tbsp EVOO.',
      },
      swapNote: {
        ro: 'Digestie ușoară seara (luată cu 3h înainte de somn) — menține pulsul nocturn jos.',
        en: 'Light evening digestion (3h before bed) — keeps overnight resting heart rate low.',
      },
    },
    {
      id: 'zero_cook_snack',
      slot: 'quick',
      title: { ro: 'Masă de urgență (zero gătit)', en: 'Emergency Meal (Zero Cooking)' },
      prepMinutes: '2 min',
      proteinGrams: '~26 g',
      plantsCount: '4',
      formula: {
        ro: '200 g skyr / iaurt grecesc sau 250 ml kefir + 30 g nuci/migdale crude + 1 măr sau fructe de pădure + 1 lgt semințe de in măcinate.',
        en: '200 g skyr / Greek yogurt or 250 ml kefir + 30 g raw walnuts/almonds + 1 apple or berries + 1 tsp ground flaxseeds.',
      },
      swapNote: {
        ro: 'Soluția anti-sabotaj pentru zilele aglomerate în locul produselor de patiserie/fast-food.',
        en: 'The anti-sabotage fallback on hectic days instead of pastries or fast food.',
      },
    },
  ],
  pantryStaples: [
    {
      id: 'proteins',
      title: { ro: 'Proteine de bază (zero ultraprocesare)', en: 'Staple proteins (unprocessed)' },
      items: {
        ro: 'Ouă, piept pui/curcan, pește gras (sardine/macrou conservă în EVOO, somon), skyr / iaurt grecesc 2%, brânză cottage, tofu ferm, linte & năut (la borcan/conservă).',
        en: 'Eggs, chicken/turkey breast, fatty fish (tinned sardines/mackerel in EVOO, salmon), skyr / 2% Greek yogurt, cottage cheese, firm tofu, jarred/canned lentils & chickpeas.',
      },
    },
    {
      id: 'fats_plants',
      title: { ro: 'Grăsimi & plante cu termen lung', en: 'Fats & long-shelf plants' },
      items: {
        ro: 'Ulei de măsline extravirgin (sticlă închisă la culoare), nuci, migdale, semințe chia/in/dovleac, măsline, ovăz integral, broccoli/afine congelate, turmeric, oregano, usturoi.',
        en: 'Extra-virgin olive oil (dark glass), walnuts, almonds, chia/flax/pumpkin seeds, olives, whole oats, frozen broccoli/berries, turmeric, oregano, garlic.',
      },
    },
  ],
  avoidList: [
    {
      ro: 'Băuturi cu zahăr, sucuri de fructe și alcool frecvent (cresc trigliceridele, acidul uric și fragmentează somnul).',
      en: 'Sugary drinks, fruit juices, and frequent alcohol (elevate triglycerides, uric acid, and fragment sleep).',
    },
    {
      ro: 'Mezeluri și carne ultraprocesată (nitriți/sodiu excesiv) și uleiuri vegetale rafinate prăjite repetat.',
      en: 'Ultra-processed deli meats (excess nitrites/sodium) and repeatedly heated refined seed oils.',
    },
    {
      ro: 'Mese copioase în ultimele 3 ore înainte de somn sau gustări dulci pe stomacul gol dimineața.',
      en: 'Heavy meals within 3 hours of bedtime or sugary snacks on an empty stomach first thing in the morning.',
    },
  ],
};
