import {
  AISLE_ORDER,
  ConsolidatedGroceryItem,
  DAYS,
  DayKey,
  GroceryAisle,
  MEAL_TYPES,
  Recipe,
  SlotKey,
  getSlotKey,
} from '../types/mealPlan';

function normalizeUnit(unit: string): string {
  return unit.trim().toLowerCase();
}

export function formatQuantity(value: number, unit: string): string {
  if (unit === 'to taste' || unit === 'pinch') {
    return unit === 'to taste' ? 'To taste' : `${Math.max(1, Math.round(value))} pinch`;
  }
  const rounded = Math.round(value * 4) / 4;
  if (rounded === 0) return `< 1/4 ${unit}`;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fracMap: Record<string, string> = {
    '0.25': '1/4',
    '0.5': '1/2',
    '0.75': '3/4',
  };
  const fracStr = fracMap[String(frac)] ?? '';
  const numStr =
    whole > 0 && fracStr
      ? `${whole} ${fracStr}`
      : whole > 0
      ? String(whole)
      : fracStr || String(Number(value.toFixed(1)));
  return unit ? `${numStr} ${unit}` : numStr;
}

export function consolidateGroceryList(
  slots: Partial<Record<SlotKey, string>>,
  recipeMap: Map<string, Recipe>,
  targetServings: number
): Record<GroceryAisle, ConsolidatedGroceryItem[]> {
  const bucket = new Map<string, ConsolidatedGroceryItem>();

  for (const day of DAYS) {
    for (const meal of MEAL_TYPES) {
      const recipeId = slots[getSlotKey(day.key, meal.key)];
      if (!recipeId) continue;
      const recipe = recipeMap.get(recipeId);
      if (!recipe) continue;

      const scale = targetServings / recipe.baseServings;

      for (const ing of recipe.ingredients) {
        const unitKey = normalizeUnit(ing.unit);
        const itemKey = `${ing.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}__${unitKey}`;
        const scaledQty = ing.quantity * scale;
        const existing = bucket.get(itemKey);

        if (existing) {
          if (unitKey !== 'to taste') {
            existing.totalQuantity += scaledQty;
          }
          if (!existing.recipes.includes(recipe.title)) {
            existing.recipes.push(recipe.title);
          }
          if (ing.prepNote && !existing.prepNotes.includes(ing.prepNote)) {
            existing.prepNotes.push(ing.prepNote);
          }
        } else {
          bucket.set(itemKey, {
            key: itemKey,
            name: ing.name,
            totalQuantity: scaledQty,
            unit: ing.unit,
            aisle: ing.aisle,
            recipes: [recipe.title],
            prepNotes: ing.prepNote ? [ing.prepNote] : [],
          });
        }
      }
    }
  }

  const grouped: Record<GroceryAisle, ConsolidatedGroceryItem[]> = {
    'Fresh Produce & Greens': [],
    'Lentils, Rice & Flours': [],
    'Spices & Tempering': [],
    'Coconut, Dairy & Fats': [],
    'Pantry & Accompaniments': [],
  };

  for (const item of bucket.values()) {
    grouped[item.aisle].push(item);
  }

  for (const aisle of AISLE_ORDER) {
    grouped[aisle].sort((a, b) => a.name.localeCompare(b.name));
  }

  return grouped;
}

export interface PrepReminder {
  dayBefore: string;
  forDay: string;
  recipeTitle: string;
  recipeId: string;
  mealLabel: string;
  task: string;
  leadHours: number;
}

export function buildPrepSchedule(
  slots: Partial<Record<SlotKey, string>>,
  recipeMap: Map<string, Recipe>
): PrepReminder[] {
  const reminders: PrepReminder[] = [];
  const dayOrder: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  DAYS.forEach((day, idx) => {
    const prevIdx = (idx + 6) % 7;
    const prevDay = DAYS.find((d) => d.key === dayOrder[prevIdx])!;

    for (const meal of MEAL_TYPES) {
      const recipeId = slots[getSlotKey(day.key, meal.key)];
      if (!recipeId) continue;
      const recipe = recipeMap.get(recipeId);
      if (!recipe) continue;

      if (recipe.soakHours > 0 || (recipe.fermentHours ?? 0) > 0 || recipe.prepAlert) {
        const totalLead = recipe.soakHours + (recipe.fermentHours ?? 0);
        const taskParts: string[] = [];
        if (recipe.prepAlert) {
          taskParts.push(recipe.prepAlert);
        } else {
          if (recipe.soakHours > 0) taskParts.push(`Soak grains/lentils for ${recipe.soakHours} hrs`);
          if (recipe.fermentHours && recipe.fermentHours > 0) {
            taskParts.push(`ferment batter overnight (${recipe.fermentHours} hrs)`);
          }
        }
        reminders.push({
          dayBefore: totalLead >= 8 ? prevDay.label : day.label,
          forDay: day.label,
          recipeTitle: recipe.title,
          recipeId: recipe.id,
          mealLabel: meal.label,
          task: taskParts.join('; '),
          leadHours: totalLead || 1,
        });
      }
    }
  });

  return reminders;
}
