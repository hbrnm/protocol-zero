import type {
  MagnesiumAbsorption,
  MagnesiumLabelInput,
  MagnesiumLabelResult,
  Omega3LabelInput,
  Omega3LabelResult,
  Omega3Rating,
  VitaminDConversionResult,
  VitaminDUnit,
} from '../types/supplement';

const OMEGA3_DAILY_TARGET_MG = 2000;
const MAGNESIUM_DAILY_TARGET_MG = 300;
const VITAMIN_D_UI_PER_MCG = 40;
const VITAMIN_D_K2_THRESHOLD_UI = 2000;
const DAYS_PER_MONTH = 30;

function isPositiveFinite(value: number | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonNegativeFinite(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

function computeShelfEconomics(
  capsulesPerDay: number,
  bottlePrice?: number,
  capsulesPerBottle?: number,
): { daysPerBottle: number | null; monthlyCost: number | null } {
  if (!isPositiveFinite(capsulesPerBottle)) {
    return { daysPerBottle: null, monthlyCost: null };
  }

  const daysPerBottle = Math.floor(capsulesPerBottle / capsulesPerDay);
  if (!isPositiveFinite(bottlePrice)) {
    return { daysPerBottle, monthlyCost: null };
  }

  const pricePerCapsule = bottlePrice / capsulesPerBottle;
  const monthlyCost = Math.round(pricePerCapsule * capsulesPerDay * DAYS_PER_MONTH * 100) / 100;
  return { daysPerBottle, monthlyCost };
}

export function parseOmega3Label(input: Omega3LabelInput): Omega3LabelResult | null {
  const { totalOilMg, epaMg, dhaMg, form, bottlePrice, capsulesPerBottle } = input;

  if (
    !isPositiveFinite(totalOilMg) ||
    !isNonNegativeFinite(epaMg) ||
    !isNonNegativeFinite(dhaMg)
  ) {
    return null;
  }

  const activeMgPerCapsule = epaMg + dhaMg;
  if (activeMgPerCapsule <= 0 || activeMgPerCapsule > totalOilMg) {
    return null;
  }

  const concentrationPercent = Math.round((activeMgPerCapsule / totalOilMg) * 1000) / 10;

  let rating: Omega3Rating = 'weak';
  if (concentrationPercent >= 65) {
    rating = 'strong';
  } else if (concentrationPercent >= 50) {
    rating = 'acceptable';
  }

  const capsulesFor2000mg = Math.ceil(OMEGA3_DAILY_TARGET_MG / activeMgPerCapsule);
  const { daysPerBottle, monthlyCost } = computeShelfEconomics(
    capsulesFor2000mg,
    bottlePrice,
    capsulesPerBottle,
  );

  return {
    activeMgPerCapsule,
    concentrationPercent,
    rating,
    capsulesFor2000mg,
    isEthylEsterWarning: form === 'EE',
    daysPerBottle,
    monthlyCost,
  };
}

export function parseMagnesiumLabel(input: MagnesiumLabelInput): MagnesiumLabelResult | null {
  const { elementalMgPerCapsule, form, hasOxideInIngredients, bottlePrice, capsulesPerBottle } =
    input;

  if (!isPositiveFinite(elementalMgPerCapsule)) {
    return null;
  }

  let absorption: MagnesiumAbsorption = 'high';
  if (form === 'citrate') {
    absorption = 'moderate';
  } else if (form === 'oxide') {
    absorption = 'very_low';
  }

  const isLowAbsorptionForm = form === 'oxide';
  const isBufferedOxideAlert = hasOxideInIngredients && form !== 'oxide';
  const capsulesFor300mg = Math.ceil(MAGNESIUM_DAILY_TARGET_MG / elementalMgPerCapsule);
  const { daysPerBottle, monthlyCost } = computeShelfEconomics(
    capsulesFor300mg,
    bottlePrice,
    capsulesPerBottle,
  );

  return {
    capsulesFor300mg,
    absorption,
    isBufferedOxideAlert,
    isLowAbsorptionForm,
    daysPerBottle,
    monthlyCost,
  };
}

export function convertVitaminD(
  value: number,
  fromUnit: VitaminDUnit,
): VitaminDConversionResult | null {
  if (!isPositiveFinite(value)) {
    return null;
  }

  const ui =
    fromUnit === 'ui'
      ? Math.round(value)
      : Math.round(value * VITAMIN_D_UI_PER_MCG);

  const mcg =
    fromUnit === 'mcg'
      ? Math.round(value * 10) / 10
      : Math.round((value / VITAMIN_D_UI_PER_MCG) * 10) / 10;

  return {
    ui,
    mcg,
    recommendK2: ui >= VITAMIN_D_K2_THRESHOLD_UI,
  };
}
