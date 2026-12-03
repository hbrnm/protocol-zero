import type { EvidenceTier } from '../types/supplement';
import type { LocalizedText } from '../types/protocol';

export interface SupplementEntry {
  id: string;
  tier: EvidenceTier;
  name: LocalizedText;
  verdict: LocalizedText;
  dosage: LocalizedText;
  preferredForm: LocalizedText;
  avoid: LocalizedText;
  evidenceNote: LocalizedText;
}

export const SUPPLEMENTS: readonly SupplementEntry[] = [
  {
    id: 'omega3',
    tier: 1,
    name: { ro: 'Omega-3 (EPA + DHA)', en: 'Omega-3 (EPA + DHA)' },
    verdict: {
      ro: 'Scade trigliceridele, reduce inflamația sistemică (hs-CRP) și susține sănătatea cardiovasculară.',
      en: 'Lowers triglycerides, reduces systemic inflammation (hs-CRP), and supports cardiovascular health.',
    },
    dosage: {
      ro: '2–3 g/zi (EPA + DHA combinat)',
      en: '2–3 g/day (combined EPA + DHA)',
    },
    preferredForm: {
      ro: 'Trigliceride re-esterificate (rTG) sau naturale (TG), certificat IFOS/GOED, TOTOX < 15.',
      en: 'Re-esterified triglycerides (rTG) or natural (TG), IFOS/GOED certified, TOTOX < 15.',
    },
    avoid: {
      ro: 'Formele EE (esteri etilici) slab concentrate (< 50% EPA+DHA) sau uleiul oxidat.',
      en: 'Low-concentration ethyl esters (EE, < 50% EPA+DHA) or oxidized fish oil.',
    },
    evidenceNote: {
      ro: 'Meta-analize clinice și studii cardiovasculare umane.',
      en: 'Human cardiovascular clinical trials and meta-analyses.',
    },
  },
  {
    id: 'creatine',
    tier: 1,
    name: { ro: 'Creatină Monohidrat', en: 'Creatine Monohydrate' },
    verdict: {
      ro: 'Protejează masa musculară și forța odată cu vârsta; susține funcția cognitivă în condiții de stres/oboseală.',
      en: 'Preserves muscle mass and strength with age; supports cognitive function under sleep/metabolic stress.',
    },
    dosage: {
      ro: '3–5 g/zi, zilnic (fără fază de încărcare necesară)',
      en: '3–5 g/day, daily (no loading phase required)',
    },
    preferredForm: {
      ro: 'Creatină monohidrat pură (ex. Creapure sau standard testat).',
      en: 'Pure creatine monohydrate (e.g., Creapure or third-party tested standard).',
    },
    avoid: {
      ro: 'Forme scumpe fără dovezi superioare (HCL, buffered, lichidă).',
      en: 'Overpriced forms with no superior human data (HCL, buffered, liquid).',
    },
    evidenceNote: {
      ro: 'Cel mai studiat supliment ergonomic și neuro-metabolic pe oameni.',
      en: 'Most extensively studied ergogenic and neurometabolic supplement in humans.',
    },
  },
  {
    id: 'vitamin_d3_k2',
    tier: 1,
    name: { ro: 'Vitamina D3 (+ K2 MK-7)', en: 'Vitamin D3 (+ K2 MK-7)' },
    verdict: {
      ro: 'Reglează imunitatea, reduce inflamația și protejează oasele — utilă când 25-OH-D este sub 40 ng/mL.',
      en: 'Regulates immunity, reduces inflammation, and protects bone density — useful when 25-OH-D is below 40 ng/mL.',
    },
    dosage: {
      ro: '2.000–4.000 UI/zi (ajustat după analiza 25-OH Vitamina D)',
      en: '2,000–4,000 IU/day (titrated based on 25-OH Vitamin D blood test)',
    },
    preferredForm: {
      ro: 'Colecalciferol (D3) în ulei (MCT/măsline) + K2 all-trans MK-7 (90–100 mcg) la doze >= 2.000 UI.',
      en: 'Cholecalciferol (D3) in oil softgels/drops (MCT/olive) + K2 all-trans MK-7 (90–100 mcg) at >= 2,000 IU.',
    },
    avoid: {
      ro: 'Vitamina D2 (ergocalciferol) sau tablete uscate luate pe stomacul gol.',
      en: 'Vitamin D2 (ergocalciferol) or dry tablets taken without dietary fat.',
    },
    evidenceNote: {
      ro: 'Dovezi clinice solide pentru corectarea deficitului și reducerea riscului infecțios/autoimun.',
      en: 'Strong clinical evidence for deficiency correction and immune/bone support.',
    },
  },
  {
    id: 'magnesium',
    tier: 1,
    name: { ro: 'Magneziu (Bisglicinat / Malat)', en: 'Magnesium (Bisglycinate / Malate)' },
    verdict: {
      ro: 'Susține calitatea somnului, sensibilitatea la insulină și recuperarea neuromusculară.',
      en: 'Supports sleep quality, insulin sensitivity, and neuromuscular recovery.',
    },
    dosage: {
      ro: '200–400 mg/zi magneziu elemental',
      en: '200–400 mg/day elemental magnesium',
    },
    preferredForm: {
      ro: 'Bisglicinat (seara) sau Malat (dimineața); Citrat ca alternativă.',
      en: 'Bisglycinate (evening) or Malate (morning); Citrate as alternative.',
    },
    avoid: {
      ro: 'Oxid, carbonat sau hidroxid (~4% absorbție) și formulele „buffered” cu oxid ascuns.',
      en: 'Oxide, carbonate, or hydroxide (~4% absorption) and "buffered" blends hiding oxide.',
    },
    evidenceNote: {
      ro: 'Deficitul subclinic este frecvent la persoanele active; impact documentat pe glicemie și somn.',
      en: 'Subclinical deficiency is common in active adults; documented impact on sleep and glucose.',
    },
  },
  {
    id: 'psyllium',
    tier: 1,
    name: { ro: 'Fibre solubile (Psyllium)', en: 'Soluble Fiber (Psyllium Husk)' },
    verdict: {
      ro: 'Scade direct ApoB / LDL-colesterolul, hrănește microbiomul și aplatizează vârfurile glicemice.',
      en: 'Directly lowers ApoB / LDL cholesterol, feeds the gut microbiome, and blunts glucose spikes.',
    },
    dosage: {
      ro: '5–10 g/zi (1–2 lingurițe) în 250–300 ml apă',
      en: '5–10 g/day (1–2 tsp) mixed in 250–300 ml water',
    },
    preferredForm: {
      ro: 'Tărâțe de psyllium simple, fără zahăr sau arome.',
      en: 'Plain psyllium husk powder without added sugar or flavorings.',
    },
    avoid: {
      ro: 'Administrarea simultană cu medicamente (poate reduce absorbția lor; lasă 2 ore distanță).',
      en: 'Taking simultaneously with medications (separate by at least 2 hours).',
    },
    evidenceNote: {
      ro: 'Dovezi clinice robuste pentru reducerea ApoB/LDL și sănătatea metabolică.',
      en: 'Robust randomized trial evidence for ApoB/LDL reduction and glycemic control.',
    },
  },
  {
    id: 'glynac',
    tier: 2,
    name: { ro: 'GlyNAC (Glicină + N-Acetilcisteină)', en: 'GlyNAC (Glycine + N-Acetylcysteine)' },
    verdict: {
      ro: 'Reface nivelul de glutation (principalul antioxidant celular) și reduce stresul oxidativ după 40–45 ani.',
      en: 'Restores intracellular glutathione and lowers oxidative stress, especially after age 40–45.',
    },
    dosage: {
      ro: '1,2–3 g/zi Glicină + 600–1.200 mg/zi NAC (în cure țintite)',
      en: '1.2–3 g/day Glycine + 600–1,200 mg/day NAC (targeted cycles)',
    },
    preferredForm: {
      ro: 'Pulbere pură de glicină + capsule NAC simple.',
      en: 'Pure glycine powder + plain NAC capsules.',
    },
    avoid: {
      ro: 'Utilizarea continuă în doze foarte mari fără pauze sau analize (GGT).',
      en: 'Continuous mega-dosing without cycling or checking oxidative markers (GGT).',
    },
    evidenceNote: {
      ro: 'Studii clinice umane (Baylor College) pe markeri mitocondriali și stres oxidativ.',
      en: 'Human clinical trials (Baylor College) on glutathione, oxidative stress, and mitochondrial function.',
    },
  },
  {
    id: 'curcumin',
    tier: 2,
    name: { ro: 'Curcumină biodisponibilă', en: 'High-Bioavailability Curcumin' },
    verdict: {
      ro: 'Reduce inflamația articulară și markerii inflamatori când este formulată pentru absorbție.',
      en: 'Reduces joint discomfort and inflammatory markers when formulated for absorption.',
    },
    dosage: {
      ro: '500–1.000 mg/zi extract standardizat',
      en: '500–1,000 mg/day standardized extract',
    },
    preferredForm: {
      ro: 'Formule fitosomale (Meriva), Longvida sau cu piperină.',
      en: 'Phytosome (Meriva), Longvida, or piperine-enhanced extracts.',
    },
    avoid: {
      ro: 'Simplul praf de turmeric în capsule (absorbție aproape zero).',
      en: 'Plain unformulated turmeric powder capsules (near-zero bioavailability).',
    },
    evidenceNote: {
      ro: 'Studii clinice moderate pe osteoartrită și CRP.',
      en: 'Moderate human clinical evidence for joint inflammation and CRP.',
    },
  },
  {
    id: 'collagen',
    tier: 2,
    name: { ro: 'Colagen hidrolizat (Peptide)', en: 'Hydrolyzed Collagen Peptides' },
    verdict: {
      ro: 'Sprijin moderat, dar constant, pentru confortul tendoanelor, articulațiilor și elasticitatea pielii.',
      en: 'Moderate, consistent support for tendon/joint comfort and skin elasticity.',
    },
    dosage: {
      ro: '10–15 g/zi (ideal cu 50 mg Vitamina C)',
      en: '10–15 g/day (ideally paired with 50 mg Vitamin C)',
    },
    preferredForm: {
      ro: 'Peptide hidrolizate tip I & III, fără zahăr adăugat.',
      en: 'Type I & III hydrolyzed collagen peptides without added sugars.',
    },
    avoid: {
      ro: 'Considerarea lui ca proteină completă (îi lipsește triptofanul — nu se pune la ținta de proteină musculară).',
      en: 'Counting it toward daily muscle protein targets (lacks tryptophan).',
    },
    evidenceNote: {
      ro: 'Studii clinice umane pe recuperare tendinoasă și hidratare dermică.',
      en: 'Human trials on tendon recovery and dermal elasticity.',
    },
  },
  {
    id: 'resveratrol',
    tier: 3,
    name: { ro: 'Resveratrol', en: 'Resveratrol' },
    verdict: {
      ro: 'Mult hype, biodisponibilitate minimă și poate bloca o parte din adaptările pozitive la antrenament.',
      en: 'Heavy marketing hype, minimal bioavailability, and may blunt positive exercise adaptations.',
    },
    dosage: {
      ro: 'Nerecomandat ca supliment de rutină',
      en: 'Not recommended as a routine supplement',
    },
    preferredForm: {
      ro: 'Obține polifenoli din alimente integrale (fructe de pădure, ulei de măsline).',
      en: 'Get polyphenols from whole foods (berries, extra-virgin olive oil).',
    },
    avoid: {
      ro: 'Capsule scumpe de trans-resveratrol promovate ca „activatori sirtuine”.',
      en: 'Expensive trans-resveratrol pills marketed as "sirtuin activators".',
    },
    evidenceNote: {
      ro: 'Nu a prelungit viața în testele riguroase NIA ITP; studii umane arătând atenuarea beneficiilor cardio.',
      en: 'Failed to extend lifespan in NIA ITP trials; human trials show blunted cardiovascular exercise gains.',
    },
  },
  {
    id: 'nad_precursors',
    tier: 3,
    name: { ro: 'Precursori NAD+ (NMN / NR)', en: 'NAD+ Precursors (NMN / NR)' },
    verdict: {
      ro: 'Cresc NAD+ în sânge, dar fără beneficii clinice demonstrate pe forță, metabolism sau longevitate la oameni.',
      en: 'Raise blood NAD+ levels, yet lack demonstrated clinical benefits on strength, metabolism, or aging in humans.',
    },
    dosage: {
      ro: 'Nerecomandat (raport cost/beneficiu foarte slab)',
      en: 'Not recommended (very poor cost-to-evidence ratio)',
    },
    preferredForm: {
      ro: 'Antrenamentul fizic (Zona 2 + 4×4) crește natural raportul NAD+/NADH.',
      en: 'Exercise (Zone 2 + 4×4) naturally increases the cellular NAD+/NADH ratio.',
    },
    avoid: {
      ro: 'Abonamente lunare costisitoare pe NMN/NR înainte de dovezi clinice solide.',
      en: 'Expensive monthly NMN/NR subscriptions ahead of solid human clinical outcomes.',
    },
    evidenceNote: {
      ro: 'Studii umane pe termen scurt arată creșterea biomarkerului NAD+, dar rezultate clinice nule.',
      en: 'Short-term human trials confirm blood NAD+ elevation without meaningful clinical endpoints.',
    },
  },
  {
    id: 'greens_powders',
    tier: 3,
    name: { ro: 'Pudre „Greens” și Multivitamine generice', en: 'Greens Powders & Generic Multivitamins' },
    verdict: {
      ro: 'Amestecuri proprietare scumpe cu zeci de ingrediente subdozate; nu înlocuiesc legumele reale.',
      en: 'Expensive proprietary blends with dozens of under-dosed ingredients; do not replace real vegetables.',
    },
    dosage: {
      ro: 'Nerecomandat',
      en: 'Not recommended',
    },
    preferredForm: {
      ro: 'Regula celor 30 de plante diferite pe săptămână din alimente integrale.',
      en: 'The 30-different-plants-per-week rule from whole foods.',
    },
    avoid: {
      ro: 'Produsele cu etichetă „Proprietary Blend” care ascund cantitatea exactă per ingredient.',
      en: 'Products hiding exact ingredient dosages behind "Proprietary Blends".',
    },
    evidenceNote: {
      ro: 'Studii observaționale mari arată zero reducere a mortalității pentru multivitaminele generice.',
      en: 'Large cohort studies show zero mortality reduction from generic multivitamins.',
    },
  },
  {
    id: 'otc_senolytics',
    tier: 3,
    name: { ro: 'Senolitice la liber (Fisetină, Spermidină, Quercetină)', en: 'OTC Senolytics (Fisetin, Spermidine, Quercetin)' },
    verdict: {
      ro: 'Rezultate preliminare pe șoareci, dar dozele comerciale nu au dovezi clinice că elimină celulele senescente la oameni.',
      en: 'Preliminary mouse data, but commercial OTC doses lack human proof of clearing senescent cells.',
    },
    dosage: {
      ro: 'Nerecomandat',
      en: 'Not recommended',
    },
    preferredForm: {
      ro: 'Postul periodic (FMD) și exercițiul fizic stimulează natural autofagia.',
      en: 'Periodic fasting (FMD) and exercise naturally stimulate cellular autophagy.',
    },
    avoid: {
      ro: 'Auto-experimentarea cu protocoale senolitice nevalidate.',
      en: 'Self-experimenting with unvalidated senolytic supplement stacks.',
    },
    evidenceNote: {
      ro: 'Lipsesc studiile clinice randomizate umane pe dozele de suplimente OTC.',
      en: 'Lack of randomized human clinical trials at OTC supplement dosages.',
    },
  },
];
