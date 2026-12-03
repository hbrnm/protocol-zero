import type { LocalizedText } from '../types/protocol';

export type PlantCategory =
  | 'vegetables'
  | 'fruits'
  | 'greens_herbs'
  | 'nuts_seeds'
  | 'legumes_grains'
  | 'spices_aromatics';

export interface PlantFoodItem {
  id: string;
  category: PlantCategory;
  name: LocalizedText;
}

export const PLANT_FOODS: readonly PlantFoodItem[] = [
  // Vegetables (10)
  { id: 'broccoli', category: 'vegetables', name: { ro: 'Broccoli', en: 'Broccoli' } },
  { id: 'cauliflower', category: 'vegetables', name: { ro: 'Conopidă', en: 'Cauliflower' } },
  { id: 'zucchini', category: 'vegetables', name: { ro: 'Dovlecel', en: 'Zucchini' } },
  { id: 'carrot', category: 'vegetables', name: { ro: 'Morcov', en: 'Carrot' } },
  { id: 'bell_pepper', category: 'vegetables', name: { ro: 'Ardei gras', en: 'Bell pepper' } },
  { id: 'tomato', category: 'vegetables', name: { ro: 'Roșii', en: 'Tomatoes' } },
  { id: 'cucumber', category: 'vegetables', name: { ro: 'Castravete', en: 'Cucumber' } },
  { id: 'mushrooms', category: 'vegetables', name: { ro: 'Ciuperci', en: 'Mushrooms' } },
  { id: 'sweet_potato', category: 'vegetables', name: { ro: 'Cartof dulce', en: 'Sweet potato' } },
  { id: 'cabbage', category: 'vegetables', name: { ro: 'Varză', en: 'Cabbage' } },

  // Fruits (8)
  { id: 'avocado', category: 'fruits', name: { ro: 'Avocado', en: 'Avocado' } },
  { id: 'blueberries', category: 'fruits', name: { ro: 'Afine', en: 'Blueberries' } },
  { id: 'apple', category: 'fruits', name: { ro: 'Măr', en: 'Apple' } },
  { id: 'banana', category: 'fruits', name: { ro: 'Banană', en: 'Banana' } },
  { id: 'lemon', category: 'fruits', name: { ro: 'Lămâie', en: 'Lemon' } },
  { id: 'olives', category: 'fruits', name: { ro: 'Măsline / Ulei EVOO', en: 'Olives / EVOO' } },
  { id: 'berries_mix', category: 'fruits', name: { ro: 'Zmeură / Căpșuni', en: 'Raspberries / Strawberries' } },
  { id: 'kiwi', category: 'fruits', name: { ro: 'Kiwi / Portocală', en: 'Kiwi / Orange' } },

  // Greens & Herbs (7)
  { id: 'spinach', category: 'greens_herbs', name: { ro: 'Spanac', en: 'Spinach' } },
  { id: 'arugula', category: 'greens_herbs', name: { ro: 'Rucola', en: 'Arugula' } },
  { id: 'parsley', category: 'greens_herbs', name: { ro: 'Pătrunjel', en: 'Parsley' } },
  { id: 'dill', category: 'greens_herbs', name: { ro: 'Mărar', en: 'Dill' } },
  { id: 'basil', category: 'greens_herbs', name: { ro: 'Busuioc', en: 'Basil' } },
  { id: 'lettuce', category: 'greens_herbs', name: { ro: 'Salată verde', en: 'Lettuce' } },
  { id: 'leek', category: 'greens_herbs', name: { ro: 'Praz / Ceapă verde', en: 'Leek / Scallions' } },

  // Nuts & Seeds (8)
  { id: 'walnuts', category: 'nuts_seeds', name: { ro: 'Nuci românești', en: 'Walnuts' } },
  { id: 'almonds', category: 'nuts_seeds', name: { ro: 'Migdale', en: 'Almonds' } },
  { id: 'flaxseeds', category: 'nuts_seeds', name: { ro: 'Semințe de in', en: 'Flaxseeds' } },
  { id: 'chia', category: 'nuts_seeds', name: { ro: 'Semințe de chia', en: 'Chia seeds' } },
  { id: 'pumpkin_seeds', category: 'nuts_seeds', name: { ro: 'Semințe dovleac', en: 'Pumpkin seeds' } },
  { id: 'sunflower_seeds', category: 'nuts_seeds', name: { ro: 'Semințe floarea-soarelui', en: 'Sunflower seeds' } },
  { id: 'sesame_tahini', category: 'nuts_seeds', name: { ro: 'Susan / Tahini', en: 'Sesame / Tahini' } },
  { id: 'hazelnuts', category: 'nuts_seeds', name: { ro: 'Alune de pădure / Caju', en: 'Hazelnuts / Cashews' } },

  // Legumes & Whole Grains (8)
  { id: 'oats', category: 'legumes_grains', name: { ro: 'Ovăz integral', en: 'Whole oats' } },
  { id: 'rye', category: 'legumes_grains', name: { ro: 'Secară (pâine maia)', en: 'Rye (sourdough)' } },
  { id: 'lentils', category: 'legumes_grains', name: { ro: 'Linte', en: 'Lentils' } },
  { id: 'chickpeas', category: 'legumes_grains', name: { ro: 'Năut / Humus', en: 'Chickpeas / Hummus' } },
  { id: 'beans', category: 'legumes_grains', name: { ro: 'Fasole', en: 'Beans' } },
  { id: 'peas', category: 'legumes_grains', name: { ro: 'Mazăre', en: 'Green peas' } },
  { id: 'quinoa_buckwheat', category: 'legumes_grains', name: { ro: 'Hrișcă / Quinoa', en: 'Buckwheat / Quinoa' } },
  { id: 'psyllium_husk', category: 'legumes_grains', name: { ro: 'Tărâțe psyllium', en: 'Psyllium husk' } },

  // Spices & Aromatics (7)
  { id: 'garlic', category: 'spices_aromatics', name: { ro: 'Usturoi', en: 'Garlic' } },
  { id: 'onion', category: 'spices_aromatics', name: { ro: 'Ceapă', en: 'Onion' } },
  { id: 'turmeric', category: 'spices_aromatics', name: { ro: 'Turmeric', en: 'Turmeric' } },
  { id: 'ginger', category: 'spices_aromatics', name: { ro: 'Ghimbir', en: 'Ginger' } },
  { id: 'oregano_thyme', category: 'spices_aromatics', name: { ro: 'Oregano / Cimbru', en: 'Oregano / Thyme' } },
  { id: 'cinnamon', category: 'spices_aromatics', name: { ro: 'Scorțișoară', en: 'Cinnamon' } },
  { id: 'cocoa_coffee', category: 'spices_aromatics', name: { ro: 'Cacao crudă / Cafea', en: 'Raw cacao / Coffee' } },
];
