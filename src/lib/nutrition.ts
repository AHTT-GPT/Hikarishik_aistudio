import {
  DAYS,
  HealthLevel,
  MEAL_TYPES,
  Recipe,
  RecipeNutrition,
  SlotKey,
  getSlotKey,
} from '../types/mealPlan';

interface MacroPerUnit {
  kcal: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
  iron: number;
  calcium: number;
}

const ZERO: MacroPerUnit = {
  kcal: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  sodium: 0,
  iron: 0,
  calcium: 0,
};

/**
 * Convert ingredient units into approximate gram/ml multipliers
 * tailored to standard Indian home kitchen measurements.
 */
function unitToCupFactor(unit: string): number {
  const u = unit.trim().toLowerCase();
  if (u === 'cup' || u === 'cups') return 1;
  if (u === 'tbsp') return 1 / 16;
  if (u === 'tsp') return 1 / 48;
  if (u === 'g' || u === 'ml') return 1 / 200;
  if (u === 'kg' || u === 'l') return 5;
  if (u === 'cloves' || u === 'clove') return 0.04;
  if (u === 'pinch' || u === 'to taste') return 0;
  if (u === 'inch') return 0.06;
  if (u === 'stalk' || u === 'sprig' || u === 'sprigs' || u === 'leaves') return 0.05;
  if (u === 'whole' || u === 'medium' || u === 'large' || u === 'small' || u === 'piece' || u === 'pieces') return 0.45;
  if (u === 'bunches' || u === 'bunch') return 1.2;
  return 0.25;
}

function estimateIngredientMacro(name: string, unit: string, qty: number): MacroPerUnit {
  const n = name.toLowerCase();
  const u = unit.trim().toLowerCase();
  const cupEq = qty * unitToCupFactor(u);

  if (u === 'to taste' && n.includes('salt')) {
    return { ...ZERO, sodium: 380 };
  }
  if (u === 'to taste' || u === 'pinch' || n.includes('water')) {
    return ZERO;
  }

  // Fats, oils, ghee, butter, cream, coconut
  if (n.includes('ghee') || n.includes('oil') || n.includes('butter') && !n.includes('buttermilk')) {
    const tbspEq = cupEq * 16;
    const isRich = n.includes('ghee') || n.includes('butter');
    return {
      kcal: tbspEq * (isRich ? 105 : 118),
      carbs: 0,
      fat: tbspEq * (isRich ? 11.8 : 13.4),
      fiber: 0,
      sodium: n.includes('butter') ? tbspEq * 40 : 0,
      iron: 0,
      calcium: 0,
    };
  }
  if (n.includes('cream') || n.includes('cashew') || n.includes('almond') || n.includes('peanut') || n.includes('sesame')) {
    return {
      kcal: cupEq * 460,
      carbs: cupEq * 22,
      fat: cupEq * 38,
      fiber: cupEq * 5.5,
      sodium: cupEq * 12,
      iron: cupEq * 18,
      calcium: cupEq * 8,
    };
  }
  if (n.includes('coconut milk')) {
    return {
      kcal: cupEq * 240,
      carbs: cupEq * 8,
      fat: cupEq * 24,
      fiber: cupEq * 2,
      sodium: cupEq * 25,
      iron: cupEq * 10,
      calcium: cupEq * 3,
    };
  }
  if (n.includes('coconut')) {
    return {
      kcal: cupEq * 270,
      carbs: cupEq * 12,
      fat: cupEq * 25,
      fiber: cupEq * 7,
      sodium: cupEq * 15,
      iron: cupEq * 9,
      calcium: cupEq * 2,
    };
  }

  // Dairy & paneer/chhena
  if (n.includes('paneer') || n.includes('chhena') || n.includes('chenna') || n.includes('tofu')) {
    return {
      kcal: cupEq * 340,
      carbs: cupEq * 4,
      fat: cupEq * 24,
      fiber: 0,
      sodium: cupEq * 28,
      iron: cupEq * 5,
      calcium: cupEq * 42,
    };
  }
  if (n.includes('curd') || n.includes('yogurt') || n.includes('dahi') || n.includes('buttermilk')) {
    const isLight = n.includes('buttermilk');
    return {
      kcal: cupEq * (isLight ? 55 : 135),
      carbs: cupEq * (isLight ? 6 : 10),
      fat: cupEq * (isLight ? 2 : 7),
      fiber: 0,
      sodium: cupEq * 95,
      iron: 0,
      calcium: cupEq * 26,
    };
  }
  if (n.includes('milk')) {
    return {
      kcal: cupEq * 145,
      carbs: cupEq * 12,
      fat: cupEq * 8,
      fiber: 0,
      sodium: cupEq * 100,
      iron: 0,
      calcium: cupEq * 28,
    };
  }

  // Lentils, dals, legumes
  if (
    n.includes('dal') ||
    n.includes('lentil') ||
    n.includes('chickpea') ||
    n.includes('chana') ||
    n.includes('rajma') ||
    n.includes('moong') ||
    n.includes('urad') ||
    n.includes('toor') ||
    n.includes('masoor') ||
    n.includes('horse gram') ||
    n.includes('ulava') ||
    n.includes('peas') ||
    n.includes('besan')
  ) {
    return {
      kcal: cupEq * 320,
      carbs: cupEq * 56,
      fat: cupEq * 2.5,
      fiber: cupEq * 15,
      sodium: cupEq * 18,
      iron: cupEq * 26,
      calcium: cupEq * 7,
    };
  }

  // Rice, flours, millets, poha, rava, bread
  if (
    n.includes('rice') ||
    n.includes('poha') ||
    n.includes('rava') ||
    n.includes('semolina') ||
    n.includes('suji') ||
    n.includes('atta') ||
    n.includes('flour') ||
    n.includes('maida') ||
    n.includes('ragi') ||
    n.includes('jowar') ||
    n.includes('millet') ||
    n.includes('oats') ||
    n.includes('parotta') ||
    n.includes('vermicelli') ||
    n.includes('semiya') ||
    n.includes('bread')
  ) {
    const isWhole =
      n.includes('ragi') ||
      n.includes('jowar') ||
      n.includes('millet') ||
      n.includes('oats') ||
      n.includes('atta') ||
      n.includes('brown') ||
      n.includes('parboiled') ||
      n.includes('poha');
    return {
      kcal: cupEq * (n.includes('poha') ? 210 : 340),
      carbs: cupEq * (n.includes('poha') ? 45 : 72),
      fat: cupEq * 1.4,
      fiber: cupEq * (isWhole ? 8.5 : 2.8),
      sodium: cupEq * 12,
      iron: cupEq * (isWhole ? 14 : 5),
      calcium: cupEq * (n.includes('ragi') ? 32 : 3),
    };
  }

  // Sweeteners
  if (n.includes('jaggery') || n.includes('sugar') || n.includes('honey')) {
    return {
      kcal: cupEq * 480,
      carbs: cupEq * 122,
      fat: 0,
      fiber: 0,
      sodium: cupEq * 18,
      iron: n.includes('jaggery') ? cupEq * 22 : 0,
      calcium: n.includes('jaggery') ? cupEq * 6 : 0,
    };
  }

  // High-sodium condiments
  if (n.includes('salt')) {
    return { ...ZERO, sodium: Math.min(900, cupEq * 4500) };
  }
  if (n.includes('pickle') || n.includes('papad') || n.includes('soy')) {
    return { ...ZERO, kcal: cupEq * 90, sodium: cupEq * 900 };
  }

  // Leafy greens & nutrient-dense veggies
  if (
    n.includes('spinach') ||
    n.includes('palak') ||
    n.includes('gongura') ||
    n.includes('methi') ||
    n.includes('fenugreek leaves') ||
    n.includes('moringa') ||
    n.includes('drumstick leaves') ||
    n.includes('amaranth') ||
    n.includes('greens')
  ) {
    return {
      kcal: cupEq * 38,
      carbs: cupEq * 5.5,
      fat: cupEq * 0.5,
      fiber: cupEq * 3.8,
      sodium: cupEq * 60,
      iron: cupEq * 20,
      calcium: cupEq * 14,
    };
  }

  // Potatoes / starchy veg
  if (n.includes('potato') || n.includes('aloo') || n.includes('yam') || n.includes('sweet potato') || n.includes('raw banana')) {
    return {
      kcal: cupEq * 130,
      carbs: cupEq * 29,
      fat: cupEq * 0.3,
      fiber: cupEq * 3.2,
      sodium: cupEq * 12,
      iron: cupEq * 7,
      calcium: cupEq * 2,
    };
  }

  // General vegetables & aromatics
  if (
    n.includes('onion') ||
    n.includes('tomato') ||
    n.includes('brinjal') ||
    n.includes('eggplant') ||
    n.includes('baingan') ||
    n.includes('carrot') ||
    n.includes('beans') ||
    n.includes('pumpkin') ||
    n.includes('gourd') ||
    n.includes('okra') ||
    n.includes('bhindi') ||
    n.includes('cauliflower') ||
    n.includes('cabbage') ||
    n.includes('capsicum') ||
    n.includes('pepper') ||
    n.includes('papaya') ||
    n.includes('drumstick') ||
    n.includes('mushroom') ||
    n.includes('radish') ||
    n.includes('cucumber')
  ) {
    return {
      kcal: cupEq * 48,
      carbs: cupEq * 10,
      fat: cupEq * 0.4,
      fiber: cupEq * 3.2,
      sodium: cupEq * 14,
      iron: cupEq * 5,
      calcium: cupEq * 3.5,
    };
  }

  // Spices & herbs
  return {
    kcal: cupEq * 60,
    carbs: cupEq * 9,
    fat: cupEq * 1.5,
    fiber: cupEq * 3,
    sodium: cupEq * 10,
    iron: cupEq * 12,
    calcium: cupEq * 5,
  };
}

const nutritionCache = new Map<string, RecipeNutrition>();

export function getRecipeNutrition(recipe: Recipe): RecipeNutrition {
  const cached = nutritionCache.get(recipe.id);
  if (cached) return cached;

  const totals = recipe.ingredients.reduce<MacroPerUnit>(
    (acc, ing) => {
      const m = estimateIngredientMacro(ing.name, ing.unit, ing.quantity);
      return {
        kcal: acc.kcal + m.kcal,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat,
        fiber: acc.fiber + m.fiber,
        sodium: acc.sodium + m.sodium,
        iron: acc.iron + m.iron,
        calcium: acc.calcium + m.calcium,
      };
    },
    { ...ZERO }
  );

  const servings = Math.max(1, recipe.baseServings);
  const protein = Math.round(recipe.proteinGrams);
  const rawCarbs = Math.round(totals.carbs / servings);
  const rawFat = Math.round(totals.fat / servings);
  const rawFiber = Math.max(1, Math.round((totals.fiber / servings) * 10) / 10);

  // Guard realistic Indian dish bounds per serving
  const titleLower = recipe.title.toLowerCase();
  const isDeepFriedOrRich =
    recipe.dietaryStyle === 'Festive' ||
    titleLower.includes('bhature') ||
    titleLower.includes('puri') ||
    titleLower.includes('parotta') ||
    titleLower.includes('makhani') ||
    titleLower.includes('butter masala') ||
    titleLower.includes('punugulu') ||
    titleLower.includes('vada') ||
    titleLower.includes('bara') ||
    titleLower.includes('biryani') ||
    titleLower.includes('pakoda');

  const isLightDish =
    recipe.dietaryStyle === 'Light & Satvik' ||
    titleLower.includes('rasam') ||
    titleLower.includes('pakhala') ||
    titleLower.includes('santula') ||
    titleLower.includes('pachi pulusu') ||
    titleLower.includes('dalma') ||
    titleLower.includes('idli') ||
    titleLower.includes('poha') ||
    titleLower.includes('steamed') ||
    titleLower.includes('kanji');

  const fat = isDeepFriedOrRich
    ? Math.max(14, Math.min(32, rawFat))
    : isLightDish
    ? Math.max(3, Math.min(11, rawFat))
    : Math.max(5, Math.min(20, rawFat));

  const carbs = isLightDish
    ? Math.max(20, Math.min(54, rawCarbs))
    : Math.max(24, Math.min(72, rawCarbs));

  const fiber = Math.min(14, Math.max(isLightDish ? 3.5 : 2, rawFiber));

  // Caloric value aligned coherently with displayed macros
  const calories = Math.round((protein * 4 + carbs * 4 + fat * 9) / 5) * 5;

  const baseSodium = Math.round(totals.sodium / servings) + 290;
  const sodiumMg = Math.min(890, Math.max(260, baseSodium + (isDeepFriedOrRich ? 140 : 0)));

  const ironDvPercent = Math.min(48, Math.max(6, Math.round(totals.iron / servings)));
  const calciumDvPercent = Math.min(45, Math.max(4, Math.round(totals.calcium / servings)));

  // Score calculation (0 - 100)
  let score = 68;
  if (protein >= 14) score += 12;
  else if (protein >= 9) score += 7;
  else if (protein <= 5) score -= 4;

  if (fiber >= 7) score += 11;
  else if (fiber >= 4.5) score += 6;

  if (recipe.fermentHours && recipe.fermentHours > 0) score += 7;
  if (recipe.dietaryStyle === 'Light & Satvik') score += 9;
  if (recipe.dietaryStyle === 'High Protein') score += 6;
  if (isLightDish) score += 6;
  if (titleLower.includes('dalma') || titleLower.includes('santula') || titleLower.includes('pakhala')) score += 6;

  if (fat >= 22) score -= 18;
  else if (fat >= 15) score -= 10;
  else if (fat <= 8) score += 5;

  if (calories >= 520) score -= 12;
  else if (calories <= 320) score += 5;

  if (isDeepFriedOrRich) score -= 12;
  if (sodiumMg >= 720) score -= 6;

  const healthScore = Math.max(36, Math.min(97, Math.round(score)));

  let healthLevel: HealthLevel = 'Balanced';
  if (healthScore >= 78) healthLevel = 'Excellent';
  else if (healthScore < 58) healthLevel = 'Indulgent';

  const highlights: string[] = [];
  if (protein >= 12) highlights.push('High protein');
  if (fiber >= 6) highlights.push('High fiber');
  if (recipe.fermentHours && recipe.fermentHours > 0) highlights.push('Gut-friendly ferment');
  if (recipe.dietaryStyle === 'Light & Satvik') highlights.push('Light & Satvik');
  if (calories <= 300) highlights.push('Light calories');
  if (ironDvPercent >= 20) highlights.push('Iron rich');
  if (calciumDvPercent >= 18) highlights.push('Calcium rich');
  if (fat <= 7) highlights.push('Low fat');
  if (isDeepFriedOrRich && highlights.length < 2) highlights.push('Best enjoyed occasionally');
  if (highlights.length === 0) highlights.push('Balanced everyday meal');

  let healthSummary = 'Well-rounded Indian home meal with steady energy and everyday micronutrients.';
  if (healthLevel === 'Excellent') {
    healthSummary =
      recipe.fermentHours && recipe.fermentHours > 0
        ? 'Nutrient-dense, light on oil, and naturally fermented for smoother digestion.'
        : 'Wholesome, fiber-forward dish with restrained fats and strong micronutrient density.';
  } else if (healthLevel === 'Indulgent') {
    healthSummary =
      'Richer festive preparation — pair with fresh salad, raita, or steamed greens to balance the plate.';
  }

  const result: RecipeNutrition = {
    calories,
    protein,
    carbs,
    fat,
    fiber,
    sodiumMg,
    ironDvPercent,
    calciumDvPercent,
    healthScore,
    healthLevel,
    healthSummary,
    highlights: highlights.slice(0, 3),
  };

  nutritionCache.set(recipe.id, result);
  return result;
}

export function getHealthTone(level: HealthLevel): {
  text: string;
  bar: string;
  dot: string;
} {
  if (level === 'Excellent') {
    return {
      text: 'text-[#14533C]',
      bar: 'bg-[#14533C]',
      dot: 'bg-[#14533C]',
    };
  }
  if (level === 'Balanced') {
    return {
      text: 'text-[#8A5A12]',
      bar: 'bg-[#B45309]',
      dot: 'bg-[#B45309]',
    };
  }
  return {
    text: 'text-[#8B3A2B]',
    bar: 'bg-[#A64B3A]',
    dot: 'bg-[#A64B3A]',
  };
}

export interface WeeklyNutritionSummary {
  mealsPlanned: number;
  avgDailyCalories: number;
  avgDailyProtein: number;
  avgHealthScore: number;
  overallLevel: HealthLevel;
}

export function computeWeeklyNutrition(
  slots: Partial<Record<SlotKey, string>>,
  recipeMap: Map<string, Recipe>
): WeeklyNutritionSummary {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalScore = 0;
  let mealsPlanned = 0;
  const activeDays = new Set<string>();

  for (const day of DAYS) {
    for (const meal of MEAL_TYPES) {
      const id = slots[getSlotKey(day.key, meal.key)];
      if (!id) continue;
      const recipe = recipeMap.get(id);
      if (!recipe) continue;
      const n = getRecipeNutrition(recipe);
      totalCalories += n.calories;
      totalProtein += n.protein;
      totalScore += n.healthScore;
      mealsPlanned += 1;
      activeDays.add(day.key);
    }
  }

  const dayDivisor = Math.max(1, activeDays.size);
  const avgHealthScore = mealsPlanned > 0 ? Math.round(totalScore / mealsPlanned) : 0;
  const overallLevel: HealthLevel =
    avgHealthScore >= 78 ? 'Excellent' : avgHealthScore >= 58 ? 'Balanced' : 'Indulgent';

  return {
    mealsPlanned,
    avgDailyCalories: mealsPlanned > 0 ? Math.round(totalCalories / dayDivisor) : 0,
    avgDailyProtein: mealsPlanned > 0 ? Math.round(totalProtein / dayDivisor) : 0,
    avgHealthScore,
    overallLevel,
  };
}
