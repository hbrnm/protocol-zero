import type { FmdProtocolData } from '../../types/protocol';

export const FMD_PROTOCOL: FmdProtocolData = {
  overview: {
    ro: 'Fasting-Mimicking Diet (FMD) este un protocol vegetal de 5 zile conceput de dr. Valter Longo (USC) pentru a declanșa beneficiile celulare ale postului prelungit (autofagie, scăderea IGF-1/mTOR, reducerea grăsimii viscerale și a hs-CRP) în timp ce mănânci porții mici, exact dozate — fără riscurile postului negru de 5 zile.',
    en: 'The Fasting-Mimicking Diet (FMD) is a 5-day plant-based protocol developed by Dr. Valter Longo (USC) to trigger the cellular benefits of prolonged fasting (autophagy, lower IGF-1/mTOR, visceral fat & hs-CRP reduction) while eating small, precisely formulated meals — without the risks of a 5-day water-only fast.',
  },
  frequency: {
    ro: 'Frecvență studiată: 1 ciclu pe lună timp de 3 luni inițial (opțional), apoi 1 ciclu de 5 zile per trimestru (2–4 ori pe an) pentru întreținere.',
    en: 'Studied frequency: 1 cycle per month for 3 initial months (optional), then 1 five-day cycle per quarter (2–4 times per year) for maintenance.',
  },
  exclusions: [
    {
      id: 'pregnancy',
      label: { ro: 'Sarcină sau alăptare', en: 'Pregnancy or breastfeeding' },
      reason: {
        ro: 'Restricția calorică și proteică este contraindicată în sarcină și alăptare.',
        en: 'Caloric and protein restriction is contraindicated during pregnancy and breastfeeding.',
      },
    },
    {
      id: 'diabetes_meds',
      label: {
        ro: 'Diabet sau medicație hipoglicemiantă / antihipertensivă (fără aviz medical)',
        en: 'Diabetes or glucose-lowering / blood-pressure medication (without medical supervision)',
      },
      reason: {
        ro: 'Risc real de hipoglicemie sau scădere bruscă a tensiunii fără ajustarea dozelor de către medic.',
        en: 'Real risk of hypoglycemia or hypotension unless medication doses are adjusted by a physician.',
      },
    },
    {
      id: 'underweight_ed',
      label: {
        ro: 'Subponderal (IMC < 18,5) sau istoric de tulburări de comportament alimentar',
        en: 'Underweight (BMI < 18.5) or history of eating disorders',
      },
      reason: {
        ro: 'Protocolul nu se aplică persoanelor cu rezerve corporale reduse sau vulnerabilitate la restricție.',
        en: 'FMD is unsuitable for underweight individuals or anyone with a history of disordered eating.',
      },
    },
    {
      id: 'minor_illness',
      label: {
        ro: 'Vârstă sub 18 ani, peste 70 ani (fragilitate) sau infecție/boală acută activă',
        en: 'Under age 18, over 70 (frailty), or active acute illness/infection',
      },
      reason: {
        ro: 'Organismul are nevoie de aport complet de energie și proteine în creștere sau în recuperare acută.',
        en: 'The body needs full energy and protein intake during growth, frailty, or acute recovery.',
      },
    },
  ],
  refeedingDays7To10: [
    {
      ro: 'Ziua 7: Revenire la 90–100% din aportul caloric obișnuit, cu accent pe 1,6–2,0 g proteine/kg și legume gătite + crude; poți relua antrenamentul de forță la ~80% intensitate.',
      en: 'Day 7: Return to 90–100% of usual calories with 1.6–2.0 g/kg protein and cooked + raw vegetables; resume resistance training at ~80% intensity.',
    },
    {
      ro: 'Zilele 8–10 (Faza de regenerare celulară și imună): Menține somnul 7–9h, hidratarea și diversitatea de 30 plante — în această fereastră celulele își refac rezervele și structurile noi.',
      en: 'Days 8–10 (Cellular & immune regeneration window): Prioritize 7–9h sleep, hydration, and 30-plant diversity — this refeeding window drives tissue and immune renewal.',
    },
    {
      ro: 'Antrenament Zilele 8–10: Revino complet la planul săptămânal (Forță 60–85% 1RM + Zone 2 + 4×4); evită excesul de zahăr rafinat și alcool pentru a păstra sensibilitatea la insulină câștigată.',
      en: 'Training Days 8–10: Return fully to your weekly split (Strength 60–85% 1RM + Zone 2 + 4×4); avoid refined sugar and alcohol to preserve the gained insulin sensitivity.',
    },
  ],
  timeline: [
    {
      days: { ro: 'Ziua 1 (~1.080 kcal)', en: 'Day 1 (~1,080 kcal)' },
      title: { ro: 'Tranziția metabolică', en: 'Metabolic transition' },
      mechanism: {
        ro: 'Proteinele scad brusc (~22 g), semnalele de creștere (IGF-1, insulină) încep să coboare și corpul își consumă rezervele de glicogen hepatic.',
        en: 'Protein drops sharply (~22 g), growth signals (IGF-1, insulin) begin falling, and the body draws down liver glycogen stores.',
      },
    },
    {
      days: { ro: 'Zilele 2–3 (~780 kcal/zi)', en: 'Days 2–3 (~780 kcal/day)' },
      title: { ro: 'Comutare spre cetoză și ardere lipidică', en: 'Switch to ketosis & fat oxidation' },
      mechanism: {
        ro: 'Glicogenul hepatic se epuizează; ficatul crește producția de corpi cetonici, iar organismul intră în modul de conservare și curățare celulară.',
        en: 'Liver glycogen depletes; ketone production rises and cells shift from growth mode into conservation and repair.',
      },
    },
    {
      days: { ro: 'Zilele 4–5 (~780 kcal/zi)', en: 'Days 4–5 (~780 kcal/day)' },
      title: { ro: 'Vârful autofagiei', en: 'Peak autophagy' },
      mechanism: {
        ro: 'Cu mTOR și IGF-1 la nivel minim, celulele reciclează proteinele și organitele uzate; markerii inflamatori și grăsimea viscerală scad.',
        en: 'With mTOR and IGF-1 suppressed, cells recycle damaged proteins and organelles; inflammatory markers and visceral fat drop.',
      },
    },
    {
      days: { ro: 'Zilele 6–10 (Re-hrănire)', en: 'Days 6–10 (Refeeding)' },
      title: { ro: 'Regenerare și realimentare controlată', en: 'Controlled refeeding & regeneration' },
      mechanism: {
        ro: 'Reintroducerea treptată a proteinelor slabe și a carbohidraților curați declanșează faza de regenerare tisulară fără șoc digestiv sau glicemic.',
        en: 'Gradual reintroduction of lean proteins and clean starches activates cellular regeneration without digestive or glycemic shock.',
      },
    },
  ],
  contraindications: [
    {
      ro: 'Nu face FMD dacă ești subponderal (IMC < 18,5), sub 18 ani, însărcinată sau alăptezi.',
      en: 'Do not run FMD if underweight (BMI < 18.5), under age 18, pregnant, or breastfeeding.',
    },
    {
      ro: 'Necesită obligatoriu aviz medical dacă ai diabet sau iei medicație hipoglicemiantă / antihipertensivă (risc de hipoglicemie sau hipotensiune).',
      en: 'Requires physician supervision if you have diabetes or take glucose-lowering or blood-pressure medications (hypoglycemia/hypotension risk).',
    },
    {
      ro: 'Contraindicat persoanelor cu istoric de tulburări de comportament alimentar sau infecții acute active.',
      en: 'Contraindicated for anyone with a history of eating disorders or active acute infections.',
    },
  ],
  phases: [
    {
      id: 'day1',
      title: { ro: 'Ziua 1 — Tranziția metabolică', en: 'Day 1 — Metabolic Transition' },
      kcalTarget: '~1.080 kcal',
      macrosSummary: {
        ro: '~22 g proteine (9%) · ~57 g grăsimi (48%) · ~113 g carbohidrați complecși (43%)',
        en: '~22 g protein (9%) · ~57 g healthy fats (48%) · ~113 g complex carbs (43%)',
      },
      meals: [
        {
          meal: { ro: 'Mic dejun', en: 'Breakfast' },
          items: {
            ro: '80 g avocado (~1/2 buc.) + 25 g nuci românești/migdale + 1 lgt semințe de in măcinate',
            en: '80 g avocado (~1/2) + 25 g walnuts/almonds + 1 tsp ground flaxseeds',
          },
          role: { ro: 'Grăsimi sănătoase, sațietate', en: 'Healthy fats, satiety' },
        },
        {
          meal: { ro: 'Prânz', en: 'Lunch' },
          items: {
            ro: 'Supă cremă de legume (300 g dovlecel, 100 g morcov, 100 g praz/țelină, 100 g cartof dulce) + 10 ml ulei de măsline',
            en: 'Vegetable cream soup (300 g zucchini, 100 g carrot, 100 g leek/celery, 100 g sweet potato) + 10 ml olive oil',
          },
          role: { ro: 'Carbohidrați complecși, volum', en: 'Complex carbs, volume' },
        },
        {
          meal: { ro: 'Gustare', en: 'Snack' },
          items: {
            ro: '40 g măsline fără sâmburi + 2 felii Wasa Fibre (sau 100 g ardei gras)',
            en: '40 g pitted olives + 2 Wasa Fibre crispbreads (or 100 g bell pepper)',
          },
          role: { ro: 'Sodiu, grăsimi mononesaturate', en: 'Sodium, monounsaturated fats' },
        },
        {
          meal: { ro: 'Cină', en: 'Dinner' },
          items: {
            ro: 'Salată mare (150 g spanac, 150 g roșii, 100 g castraveți, 100 g ciuperci trase fără ulei) + 10 ml ulei măsline + 150 g cartof dulce copt',
            en: 'Large salad (150 g spinach, 150 g tomatoes, 100 g cucumber, 100 g dry-sautéed mushrooms) + 10 ml olive oil + 150 g baked sweet potato',
          },
          role: { ro: 'Fibre, micronutrienți', en: 'Fiber, micronutrients' },
        },
      ],
      notes: [
        {
          ro: 'Cântărește ingredientele în stare crudă; adaugă uleiul de măsline crud, direct în farfurie.',
          en: 'Weigh ingredients raw; add extra-virgin olive oil raw directly onto the plate.',
        },
      ],
    },
    {
      id: 'days2_5',
      title: { ro: 'Zilele 2–5 — Autofagie profundă', en: 'Days 2–5 — Deep Autophagy' },
      kcalTarget: '~725–780 kcal / zi',
      macrosSummary: {
        ro: '~16 g proteine (8%) · ~40 g grăsimi (46%) · ~85 g carbohidrați complecși (46%)',
        en: '~16 g protein (8%) · ~40 g healthy fats (46%) · ~85 g complex carbs (46%)',
      },
      meals: [
        {
          meal: { ro: 'Mic dejun', en: 'Breakfast' },
          items: {
            ro: '75 g avocado + 15 g nuci (macadamia, românești sau migdale) + ceai verde/plante',
            en: '75 g avocado + 15 g nuts (macadamia, walnuts, or almonds) + green/herbal tea',
          },
          role: { ro: 'Energie lentă fără vârf insulinic', en: 'Slow energy without insulin spike' },
        },
        {
          meal: { ro: 'Prânz', en: 'Lunch' },
          items: {
            ro: 'Supă cremă (250 g dovlecel/conopidă/broccoli, 100 g morcov, 50 g ceapă, 100 g roșii/dovleac) + 5 ml ulei de măsline',
            en: 'Cream soup (250 g zucchini/cauliflower/broccoli, 100 g carrot, 50 g onion, 100 g tomato/pumpkin) + 5 ml olive oil',
          },
          role: { ro: 'Volum gastric, micronutrienți', en: 'Gastric volume, micronutrients' },
        },
        {
          meal: { ro: 'Gustare', en: 'Snack' },
          items: {
            ro: '30 g măsline fără sâmburi + 1 felie Wasa Fibre (sau 100 g morcov/ardei crud)',
            en: '30 g pitted olives + 1 Wasa Fibre crispbread (or 100 g raw carrot/bell pepper)',
          },
          role: { ro: 'Electroliți și sațietate', en: 'Electrolytes and satiety' },
        },
        {
          meal: { ro: 'Cină', en: 'Dinner' },
          items: {
            ro: '200 g ciuperci/dovlecel/conopidă la cuptor + 100 g spanac crud + 100 g cartof dulce (sau 150 g dovleac) + 5 ml ulei măsline + 10 g nuci/semințe',
            en: '200 g roasted mushrooms/zucchini/cauliflower + 100 g raw spinach + 100 g sweet potato (or 150 g pumpkin) + 5 ml olive oil + 10 g nuts/seeds',
          },
          role: { ro: 'Menținerea proteinei sub pragul mTOR', en: 'Keeps protein below mTOR trigger' },
        },
      ],
      notes: [
        {
          ro: 'În zilele 3–5 autofagia atinge nivelul maxim. Dacă apar amețeli ușoare, adaugă un praf de sare în apă.',
          en: 'Autophagy peaks on days 3–5. Add a pinch of sea salt to water if mild lightheadedness occurs.',
        },
      ],
    },
    {
      id: 'day6_transition',
      title: { ro: 'Ziua 6 — Realimentare (Refeeding)', en: 'Day 6 — Refeeding Transition' },
      kcalTarget: '~1.400 – 1.600 kcal',
      macrosSummary: {
        ro: 'Reintroducere treptată a proteinelor slabe și a amidonului curat (~80% sațietate)',
        en: 'Gradual reintroduction of lean proteins and clean starches (~80% satiety)',
      },
      meals: [
        {
          meal: { ro: 'Mic dejun', en: 'Breakfast' },
          items: {
            ro: '150–200 g iaurt grecesc + 30–40 g fulgi ovăz + ½ banană SAU 2 ouă fierte moi + 1 felie pâine cu maia + ½ avocado',
            en: '150–200 g Greek yogurt + 30–40 g rolled oats + ½ banana OR 2 soft-boiled eggs + 1 slice sourdough + ½ avocado',
          },
          role: { ro: 'Trezirea blândă a digestiei', en: 'Gentle digestive wake-up' },
        },
        {
          meal: { ro: 'Prânz', en: 'Lunch' },
          items: {
            ro: '120–150 g piept de pui sau pește alb + 150 g orez basmati fiert + legume gătite ușor + 1 lgt ulei de măsline',
            en: '120–150 g chicken breast or white fish + 150 g cooked basmati rice + lightly cooked veggies + 1 tsp olive oil',
          },
          role: { ro: 'Semnal anabolic curat (regenerare)', en: 'Clean anabolic signal (regeneration)' },
        },
        {
          meal: { ro: 'Gustare', en: 'Snack' },
          items: {
            ro: '1 măr/pară sau 1 pahar mic de chefir + 15 g nuci crude',
            en: '1 apple/pear or 1 small glass of kefir + 15 g raw nuts',
          },
          role: { ro: 'Probiotice și fibre ușoare', en: 'Probiotics and gentle fiber' },
        },
        {
          meal: { ro: 'Cină', en: 'Dinner' },
          items: {
            ro: '150 g somon la cuptor (sau 2–3 ouă) + salată verde cu 1 lgt ulei măsline + 1 felie pâine cu maia',
            en: '150 g baked salmon (or 2–3 eggs) + green salad with 1 tsp olive oil + 1 slice sourdough',
          },
          role: { ro: 'Masă completă, ușor digerabilă', en: 'Complete, easily digestible meal' },
        },
      ],
      notes: [
        {
          ro: 'Creșterea cu +0,5 până la +1,5 kg în 24–48h este normală (reîncărcare glicogen + apă, nu grăsime).',
          en: 'A +0.5 to +1.5 kg scale bump in 24–48h is normal glycogen + water replenishment, not fat.',
        },
      ],
    },
  ],
  soupVariations: [
    {
      name: { ro: 'Supă cremă de dovlecel cu busuioc', en: 'Zucchini & Basil Cream Soup' },
      ingredients: {
        ro: 'Dovlecel, morcov, ceapă, usturoi, busuioc, sare, piper.',
        en: 'Zucchini, carrot, onion, garlic, basil, salt, pepper.',
      },
    },
    {
      name: { ro: 'Supă cremă de roșii cu cimbru', en: 'Roasted Tomato & Thyme Cream Soup' },
      ingredients: {
        ro: 'Roșii pasate (fără zahăr), ardei capia, morcov, ceapă, cimbru.',
        en: 'Passata (no added sugar), red bell pepper, carrot, onion, thyme.',
      },
    },
    {
      name: { ro: 'Supă cremă de ciuperci cu conopidă', en: 'Mushroom & Cauliflower Cream Soup' },
      ingredients: {
        ro: 'Ciuperci champignon, conopidă, praz, piper negru, pătrunjel.',
        en: 'Button mushrooms, cauliflower, leek, black pepper, parsley.',
      },
    },
  ],
  coreRules: [
    {
      ro: 'Fără proteine concentrate în zilele 1–5: zero carne, pește, ouă, lactate, tofu, linte, năut, fasole sau pudre proteice.',
      en: 'No concentrated proteins on days 1–5: zero meat, fish, eggs, dairy, tofu, lentils, chickpeas, beans, or protein powders.',
    },
    {
      ro: 'Hidratare: minimum 2,5–3 L apă/zi + un praf de sare de mare în zilele 2–3 pentru electroliți.',
      en: 'Hydration: at least 2.5–3 L water/day + a pinch of sea salt on days 2–3 for electrolytes.',
    },
    {
      ro: 'Ceaiuri de plante/verde neîndulcite la liber; max. 1 cafea neagră simplă/zi (fără lapte, zahăr, ulei).',
      en: 'Unsweetened herbal/green teas freely; max 1 plain black coffee/day (no milk, sugar, or oil).',
    },
  ],
  shoppingList: [
    { id: 'fmd_avocado', category: 'produce', label: { ro: 'Avocado (2 coapte + 2 mai tari)', en: 'Avocado (2 ripe + 2 firmer)' }, quantity: { ro: '4 buc. (~380 g pulpă)', en: '4 pcs (~380 g flesh)' } },
    { id: 'fmd_zucchini', category: 'produce', label: { ro: 'Dovlecei', en: 'Zucchini' }, quantity: { ro: '~1 kg', en: '~1 kg' } },
    { id: 'fmd_cruciferous', category: 'produce', label: { ro: 'Conopidă și/sau broccoli', en: 'Cauliflower and/or broccoli' }, quantity: { ro: '~1 kg', en: '~1 kg' } },
    { id: 'fmd_mushrooms', category: 'produce', label: { ro: 'Ciuperci champignon', en: 'Button mushrooms' }, quantity: { ro: '600–700 g', en: '600–700 g' } },
    { id: 'fmd_spinach', category: 'produce', label: { ro: 'Baby spanac / mix salată', en: 'Baby spinach / salad greens' }, quantity: { ro: '~550 g', en: '~550 g' } },
    { id: 'fmd_carrots', category: 'produce', label: { ro: 'Morcovi', en: 'Carrots' }, quantity: { ro: '500–600 g', en: '500–600 g' } },
    { id: 'fmd_sweet_potato', category: 'produce', label: { ro: 'Cartofi dulci (sau dovleac plăcintar)', en: 'Sweet potatoes (or butternut squash)' }, quantity: { ro: '~700 g', en: '~700 g' } },
    { id: 'fmd_tomato_cucumber', category: 'produce', label: { ro: 'Roșii (200 g) + Castravete (1 buc.)', en: 'Tomatoes (200 g) + Cucumber (1 pc)' }, quantity: { ro: 'Pentru Ziua 1', en: 'For Day 1' } },
    { id: 'fmd_aromatics', category: 'produce', label: { ro: 'Ceapă (250 g), praz/țelină, ardei capia, usturoi, 2 lămâi, pătrunjel', en: 'Onions (250 g), leek/celery, bell peppers, garlic, 2 lemons, parsley' }, quantity: { ro: 'Set aromatice', en: 'Aromatics set' } },
    { id: 'fmd_nuts', category: 'healthy_fats', label: { ro: 'Nuci crude nesărate (românești, migdale sau macadamia)', en: 'Raw unsalted nuts (walnuts, almonds, or macadamia)' }, quantity: { ro: '150–200 g (necesar: 125 g)', en: '150–200 g (needed: 125 g)' } },
    { id: 'fmd_olives', category: 'healthy_fats', label: { ro: 'Măsline fără sâmburi în saramură (fără zahăr)', en: 'Pitted olives in brine (sugar-free)' }, quantity: { ro: '1 borcan (necesar: 160 g)', en: '1 jar (needed: 160 g)' } },
    { id: 'fmd_flax', category: 'healthy_fats', label: { ro: 'Semințe de in măcinate', en: 'Ground flaxseeds' }, quantity: { ro: '1 pungă mică', en: '1 small bag' } },
    { id: 'fmd_olive_oil', category: 'healthy_fats', label: { ro: 'Ulei de măsline extravirgin', en: 'Extra-virgin olive oil' }, quantity: { ro: 'Necesar: 60 ml', en: 'Needed: 60 ml' } },
    { id: 'fmd_passata', category: 'pantry', label: { ro: 'Roșii pasate (passata, fără zahăr adăugat)', en: 'Tomato passata (no added sugar)' }, quantity: { ro: '400 g', en: '400 g' } },
    { id: 'fmd_wasa', category: 'pantry', label: { ro: 'Wasa Fibre (opțional, alternativă legume crude)', en: 'Wasa Fibre crispbread (optional)' }, quantity: { ro: '1 pachet (6 felii)', en: '1 pack (6 slices)' } },
    { id: 'fmd_teas_spices', category: 'beverages_spices', label: { ro: 'Ceaiuri neîndulcite, sare de mare/Himalaya, piper, cimbru, busuioc, turmeric', en: 'Unsweetened herbal/green teas, sea salt, pepper, thyme, basil, turmeric' }, quantity: { ro: 'Din cămară', en: 'Pantry staples' } },
  ],
  batchCooking: [
    {
      interval: '0 – 15 min',
      action: { ro: 'Spălare și tocare', en: 'Wash & chop' },
      details: {
        ro: 'Taie grosier legumele pentru supe; taie cuburi cartofii dulci și felii ciupercile/dovleceii/conopida pentru cuptor.',
        en: 'Rough-chop soup vegetables; cube sweet potatoes and slice mushrooms/zucchini/cauliflower for roasting.',
      },
    },
    {
      interval: '15 – 20 min',
      action: { ro: 'Pornire în paralel (Cuptor + Aragaz)', en: 'Parallel cooking (Oven + Stovetop)' },
      details: {
        ro: 'Cuptor 200°C (30–35 min, fără ulei): Tava 1 cartofi dulci; Tava 2 legume. Aragaz (25–30 min): Oala A (Z1–Z2) și Oala B (Z3–Z5).',
        en: 'Oven 200°C (30–35 min, oil-free): Tray 1 sweet potatoes; Tray 2 veggies. Stovetop (25–30 min): Pot A (D1–D2) & Pot B (D3–D5).',
      },
    },
    {
      interval: '20 – 45 min',
      action: { ro: 'Porționare „la rece”', en: 'Cold portioning' },
      details: {
        ro: 'Cântărește nucile (Z1: 25 g; Z2–Z5: 15 g + 10 g) și măslinele (Z1: 40 g; Z2–Z5: 30 g) în punguțe/borcane.',
        en: 'Weigh nuts (D1: 25 g; D2–D5: 15 g + 10 g) and olives (D1: 40 g; D2–D5: 30 g) into small containers.',
      },
    },
    {
      interval: '45 – 60 min',
      action: { ro: 'Pasare și asamblare caserole', en: 'Blend & box meals' },
      details: {
        ro: 'Pasează supele -> 5 caserole (Z4–Z5 opțional la congelator). Împarte legumele coapte în 4 caserole de cină + 150 g cartof dulce pentru Z1.',
        en: 'Blend soups -> 5 containers (freeze D4–D5 optionally). Divide roasted veggies into 4 dinner boxes + 150 g sweet potato for D1.',
      },
    },
  ],
  workoutDeload: [
    {
      day: { ro: 'Ziua 1 (~1.100 kcal)', en: 'Day 1 (~1,100 kcal)' },
      strength: { ro: 'Sesiune scurtă menținere (30–35 min), 50–60% volum, RIR 3+', en: 'Short maintenance session (30–35 min), 50–60% volume, RIR 3+' },
      cardio: { ro: 'Mers sau bandă cu înclinație moderată (20–30 min)', en: 'Brisk walk or moderate incline treadmill (20–30 min)' },
    },
    {
      day: { ro: 'Ziua 2 (~780 kcal)', en: 'Day 2 (~780 kcal)' },
      strength: { ro: 'Pauză sau sesiune foarte ușoară (20 min, -30–40% greutăți)', en: 'Rest or very light session (20 min, -30–40% load)' },
      cardio: { ro: 'Mers alert / Zona 2 (30–45 min)', en: 'Brisk walk / Zone 2 (30–45 min)' },
    },
    {
      day: { ro: 'Ziua 3 (~780 kcal)', en: 'Day 3 (~780 kcal)' },
      strength: { ro: 'Pauză de forță', en: 'No resistance training' },
      cardio: { ro: 'Mers ușor (30–40 min) + mobilitate', en: 'Easy walk (30–40 min) + mobility' },
    },
    {
      day: { ro: 'Zilele 4–5 (~780 kcal)', en: 'Days 4–5 (~780 kcal)' },
      strength: { ro: 'Fără greutăți (vârf autofagie, glicogen epuizat)', en: 'No weights (autophagy peak, depleted glycogen)' },
      cardio: { ro: 'Doar mers lejer (20–30 min) + mobilitate', en: 'Gentle walk only (20–30 min) + mobility' },
    },
    {
      day: { ro: 'Ziua 6 (Tranziție)', en: 'Day 6 (Transition)' },
      strength: { ro: 'Opțional activare ușoară seara (din Ziua 7 program normal)', en: 'Optional light activation in evening (resume normal on Day 7)' },
      cardio: { ro: 'Mers normal', en: 'Normal walking' },
    },
  ],
  day6AvoidList: [
    { ro: 'Grăsimi grele și prăjeli (pot provoca greață sau crampe biliare).', en: 'Heavy fats and fried foods (may trigger nausea or biliary cramps).' },
    { ro: 'Zahăr rafinat și dulciuri concentrate (vârf brusc de insulină).', en: 'Refined sugar and concentrated sweets (sharp insulin spike).' },
    { ro: 'Leguminoase și crucifere crude (fermentație și balonare puternică).', en: 'Legumes and raw cruciferous vegetables (heavy fermentation and bloating).' },
    { ro: 'Porții uriașe dintr-o dată și alcool.', en: 'Oversized portions at once and alcohol.' },
  ],
};
