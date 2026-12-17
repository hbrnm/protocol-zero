import type { NutritionGuideData } from '../../types/protocol';

export const NUTRITION_GUIDE: NutritionGuideData = {
  principlesSummary: {
    ro: 'Alimentația zilnică combină baza vegetală integrală (fibre, polifenoli, 30+ plante/săptămână) cu un aport proteic adecvat pentru protejarea masei musculare — gătit simplu în 15–20 de minute, fără uleiuri rafinate arse și fără zaharuri ascunse.',
    en: 'Daily nutrition pairs a whole-food plant foundation (fiber, polyphenols, 30+ plants/week) with adequate protein to protect lean muscle — cooked simply in 15–20 minutes without burnt seed oils or hidden sugars.',
  },
  leucineNote: {
    ro: 'Țintă proteică orientativă: 1,6–2,0 g proteine / kg greutate țintă / zi, distribuite în 2–3 mese ce ating pragul anabolic de ~2,5–3 g leucină per masă (ex. 30–40 g proteină completă).',
    en: 'Baseline protein target: 1.6–2.0 g/kg target weight/day across 2–3 meals hitting the ~2.5–3 g leucine threshold per meal (roughly 30–40 g complete protein).',
  },
  glycemicLevers: [
    {
      id: 'food_order',
      order: 1,
      title: {
        ro: 'Ordinea alimentelor: Fibre → Proteine & Grăsimi → Carbohidrați',
        en: 'Food order: Fiber → Protein & Fats → Carbohydrates',
      },
      detail: {
        ro: 'Începe masa cu salata/legumele, continuă cu proteina și grăsimile sănătoase, și lasă carbohidrații (orez, cartof, pâine cu maia) la final. Încetinește golirea gastrică și aplatizează curba glicemiei.',
        en: 'Eat fibrous vegetables first, protein and healthy fats second, and starches (rice, potato, sourdough) last. Slows gastric emptying and blunts post-meal glucose spikes.',
      },
    },
    {
      id: 'post_meal_walk',
      order: 2,
      title: {
        ro: 'Mișcare 10 minute după masă',
        en: '10-minute post-meal walk',
      },
      detail: {
        ro: '10 minute de mers lejer (sau 20–30 genuflexiuni ușoare) în primele 30 min după masă activează transportorii musculari GLUT-4 și preiau glucoza fără să forțeze pancreasul.',
        en: '10 minutes of easy walking (or gentle bodyweight squats) within 30 min after eating activates muscular GLUT-4 glucose uptake independent of insulin.',
      },
    },
    {
      id: 'savory_breakfast',
      order: 3,
      title: {
        ro: 'Mic dejun sărat și bogat în proteine',
        en: 'Savory, protein-rich breakfast',
      },
      detail: {
        ro: 'Evitarea zaharurilor și patiseriei la prima masă previne oscilațiile glicemice și poftele de dulce pe tot parcursul zilei.',
        en: 'Skipping sweet pastries and refined carbs at your first meal prevents daytime glucose swings and afternoon cravings.',
      },
    },
    {
      id: 'carb_pairing',
      order: 4,
      title: {
        ro: 'Nu consuma carbohidrați „goi”',
        en: 'Pair carbohydrates with protein or healthy fats',
      },
      detail: {
        ro: 'Asociază fructele, ovăzul sau pâinea integrală cu iaurt grecesc, nuci, semințe de chia/in sau ouă pentru a încetini absorbția.',
        en: 'Combine fruits, oats, or sourdough with Greek yogurt, walnuts, chia/flax seeds, or eggs to slow absorption.',
      },
    },
    {
      id: 'apple_cider_vinegar',
      order: 5,
      title: {
        ro: 'Oțet de mere înainte de mese bogate în amidon (opțional)',
        en: 'Diluted apple cider vinegar before starch-heavy meals (optional)',
      },
      detail: {
        ro: '1 lingură diluată într-un pahar mare cu apă cu 10–15 minute înainte de masă temperează temporar alfa-amilaza și răspunsul glicemic.',
        en: '1 tbsp well-diluted in a large glass of water 10–15 min before a starchy meal modestly blunts the glycemic peak.',
      },
      caution: {
        ro: 'Precauție: diluează întotdeauna bine (ideal cu pai, pentru protecția smalțului dentar) și evită complet dacă ai gastrită, ulcer sau reflux gastroesofagian.',
        en: 'Caution: always dilute thoroughly (ideally with a straw to protect tooth enamel) and skip completely if you have gastritis, ulcers, or acid reflux.',
      },
    },
  ],
  weeklyMenu: [
    {
      dayKey: 'mon',
      dayLabel: { ro: 'Luni', en: 'Monday' },
      breakfast: {
        ro: 'Omletă din 2 ouă + albușuri cu spanac, ceapă roșie și pătrunjel',
        en: '2 eggs + egg whites omelet with spinach, red onion, and parsley',
      },
      lunch: {
        ro: 'Bol de năut, somon la grătar, avocado, verdețuri și lămâie',
        en: 'Chickpea bowl with grilled salmon, avocado, leafy greens, and lemon',
      },
      dinner: {
        ro: 'Piept de curcan cu broccoli la abur și 1 lingură ulei de măsline EVOO',
        en: 'Turkey breast with steamed broccoli and 1 tbsp extra-virgin olive oil',
      },
    },
    {
      dayKey: 'tue',
      dayLabel: { ro: 'Marți', en: 'Tuesday' },
      breakfast: {
        ro: 'Iaurt grecesc (2%) cu nuci românești, semințe de chia și scorțișoară',
        en: 'Greek yogurt (2%) with walnuts, chia seeds, and cinnamon',
      },
      lunch: {
        ro: 'Salată de linte verde cu ton în suc propriu, ardei gras și lămâie',
        en: 'Green lentil salad with tuna in spring water, bell pepper, and lemon',
      },
      dinner: {
        ro: 'Tofu marinat la cuptor (sau pui) cu ciuperci și legume la tavă',
        en: 'Baked marinated tofu (or chicken) with roasted mushrooms and vegetables',
      },
    },
    {
      dayKey: 'wed',
      dayLabel: { ro: 'Miercuri', en: 'Wednesday' },
      breakfast: {
        ro: 'Ouă poșate pe pat de avocado, rucola și 1 felie pâine de secară cu maia',
        en: 'Poached eggs over avocado, arugula, and 1 slice rye sourdough',
      },
      lunch: {
        ro: 'Supă densă de legume multicolore cu fasole neagră și ierburi aromatice',
        en: 'Hearty mixed vegetable soup with black beans and fresh herbs',
      },
      dinner: {
        ro: 'Macrou la cuptor cu salată verde, castraveți și lămâie',
        en: 'Baked mackerel with green salad, cucumber, and fresh lemon',
      },
    },
    {
      dayKey: 'thu',
      dayLabel: { ro: 'Joi', en: 'Thursday' },
      breakfast: {
        ro: 'Omletă cu ciuperci, usturoi, mărar și salată de roșii',
        en: 'Mushroom, garlic, and dill omelet with a tomato side salad',
      },
      lunch: {
        ro: 'Bol de edamame, quinoa (sau orez basmati), legume crude și semințe de dovleac',
        en: 'Edamame and quinoa (or basmati rice) bowl with raw veggies and pumpkin seeds',
      },
      dinner: {
        ro: 'Piept de pui la grătar cu dovlecei copți și sos de ierburi cu EVOO',
        en: 'Grilled chicken breast with roasted zucchini and herb olive-oil dressing',
      },
    },
    {
      dayKey: 'fri',
      dayLabel: { ro: 'Vineri', en: 'Friday' },
      breakfast: {
        ro: 'Iaurt grecesc cu migdale zdrobite, semințe de in măcinate și afine',
        en: 'Greek yogurt with crushed almonds, ground flaxseed, and blueberries',
      },
      lunch: {
        ro: 'Salată mare de năut cu ceapă roșie, roșii, măsline și pătrunjel',
        en: 'Large chickpea salad with red onion, tomatoes, olives, and parsley',
      },
      dinner: {
        ro: 'Somon la cuptor cu sparanghel (sau fasole verde) și ulei de măsline',
        en: 'Baked salmon with asparagus (or green beans) and extra-virgin olive oil',
      },
    },
    {
      dayKey: 'sat',
      dayLabel: { ro: 'Sâmbătă', en: 'Saturday' },
      breakfast: {
        ro: 'Omletă bogată cu ardei gras, spanac, ciuperci și ½ avocado',
        en: 'Loaded veggie omelet with bell pepper, spinach, mushrooms, and ½ avocado',
      },
      lunch: {
        ro: 'Supă cremă de linte roșie cu turmeric, ghimbir și semințe de dovleac',
        en: 'Red lentil cream soup with turmeric, ginger, and pumpkin seeds',
      },
      dinner: {
        ro: 'Tofu la grătar (sau piept de curcan) cu broccoli și susan',
        en: 'Grilled tofu (or turkey breast) with steamed broccoli and toasted sesame',
      },
    },
    {
      dayKey: 'sun',
      dayLabel: { ro: 'Duminică', en: 'Sunday' },
      breakfast: {
        ro: 'Ouă fierte moi cu salată de spanac, nuci și 1 felie pâine cu maia',
        en: 'Soft-boiled eggs with spinach salad, walnuts, and 1 slice sourdough',
      },
      lunch: {
        ro: 'Ghiveci de legume integrale cu fasole, cimbru și usturoi',
        en: 'Whole-vegetable stew with beans, thyme, and garlic',
      },
      dinner: {
        ro: 'Păstrăv sau sardine la grătar cu salată mixtă și lămâie',
        en: 'Grilled trout or sardines with mixed greens and lemon',
      },
    },
  ],
  groceryList: [
    { id: 'gr_poultry', category: 'proteins', label: { ro: 'Piept de curcan / pui (1–1,2 kg)', en: 'Turkey / chicken breast (1–1.2 kg)' } },
    { id: 'gr_fatty_fish', category: 'proteins', label: { ro: 'Pește gras: somon, macrou, păstrăv sau sardine', en: 'Fatty fish: salmon, mackerel, trout, or sardines' } },
    { id: 'gr_eggs', category: 'proteins', label: { ro: 'Ouă (15–20 buc.) + albușuri', en: 'Eggs (15–20 pcs) + egg whites' } },
    { id: 'gr_yogurt', category: 'proteins', label: { ro: 'Iaurt grecesc 0–2% / chefir (1 kg)', en: 'Greek yogurt 0–2% / kefir (1 kg)' } },
    { id: 'gr_tuna', category: 'proteins', label: { ro: 'Ton în suc propriu (2 conserve)', en: 'Tuna in spring water (2 cans)' } },
    { id: 'gr_chickpeas', category: 'legumes_plants', label: { ro: 'Năut fiert / borcan (2 buc.)', en: 'Cooked chickpeas (2 jars/cans)' } },
    { id: 'gr_lentils', category: 'legumes_plants', label: { ro: 'Linte verde și/sau roșie (500 g)', en: 'Green and/or red lentils (500 g)' } },
    { id: 'gr_beans', category: 'legumes_plants', label: { ro: 'Fasole neagră / roșie (2 borcane)', en: 'Black / kidney beans (2 jars/cans)' } },
    { id: 'gr_tofu_edamame', category: 'legumes_plants', label: { ro: 'Tofu simplu și/sau edamame congelate', en: 'Plain tofu and/or frozen edamame' } },
    { id: 'gr_sourdough_oats', category: 'legumes_plants', label: { ro: 'Pâine de secară cu maia / ovăz / quinoa', en: 'Rye sourdough / whole oats / quinoa' } },
    { id: 'gr_greens', category: 'veggies_greens', label: { ro: 'Spanac baby, rucola, salată verde', en: 'Baby spinach, arugula, mixed lettuce' } },
    { id: 'gr_cruciferous', category: 'veggies_greens', label: { ro: 'Broccoli / varză kale / conopidă', en: 'Broccoli / kale / cauliflower' } },
    { id: 'gr_peppers_tomatoes', category: 'veggies_greens', label: { ro: 'Ardei gras multicolor, roșii, castraveți', en: 'Mixed bell peppers, tomatoes, cucumbers' } },
    { id: 'gr_mushrooms_zucchini', category: 'veggies_greens', label: { ro: 'Ciuperci, dovlecei, sparanghel / fasole verde', en: 'Mushrooms, zucchini, asparagus / green beans' } },
    { id: 'gr_aromatics', category: 'veggies_greens', label: { ro: 'Ceapă roșie, usturoi, lămâi, pătrunjel, mărar', en: 'Red onion, garlic, lemons, parsley, dill' } },
    { id: 'gr_evoo', category: 'healthy_fats', label: { ro: 'Ulei de măsline extravirgin (presat la rece)', en: 'Cold-pressed extra-virgin olive oil' } },
    { id: 'gr_avocado', category: 'healthy_fats', label: { ro: 'Avocado (3–4 buc.)', en: 'Avocado (3–4 pcs)' } },
    { id: 'gr_nuts', category: 'healthy_fats', label: { ro: 'Nuci românești & migdale crude', en: 'Raw walnuts & almonds' } },
    { id: 'gr_seeds', category: 'healthy_fats', label: { ro: 'Semințe de chia, in măcinat, dovleac, susan', en: 'Chia seeds, ground flax, pumpkin & sesame seeds' } },
    { id: 'gr_olives_berries', category: 'healthy_fats', label: { ro: 'Măsline în saramură & afine (proaspete/congelate)', en: 'Olives in brine & blueberries (fresh/frozen)' } },
  ],
};
