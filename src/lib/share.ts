import {
  AISLE_ORDER,
  DAYS,
  MEAL_TYPES,
  Recipe,
  WeeklyPlan,
  getSlotKey,
} from '../types/mealPlan';
import { consolidateGroceryList, formatQuantity } from './grocery';
import { getRecipeNutrition } from './nutrition';

export function getRecipeShareUrl(recipeId: string): string {
  if (typeof window === 'undefined') return '';
  const base = `${window.location.origin}${window.location.pathname}`;
  const url = new URL(base);
  url.searchParams.set('recipe', recipeId);
  return url.toString();
}

export function buildRecipeShareCaption(
  recipe: Recipe,
  servings: number,
  options?: { includeIngredients?: boolean; includeHashtags?: boolean }
): string {
  const n = getRecipeNutrition(recipe);
  const scale = servings / recipe.baseServings;
  const includeIngredients = options?.includeIngredients ?? true;
  const includeHashtags = options?.includeHashtags ?? false;
  const shareUrl = getRecipeShareUrl(recipe.id);

  const lines: string[] = [
    `${recipe.title} (${recipe.nativeName}) — ${recipe.region}`,
    `Health level: ${n.healthLevel} (${n.healthScore}/100) · ${n.calories} kcal · ${n.protein}g protein · ${n.carbs}g carbs · ${n.fat}g fat · ${n.fiber}g fiber`,
    `Servings: ${servings} | Prep: ${recipe.prepMinutes}m · Cook: ${recipe.cookMinutes}m${recipe.soakHours > 0 ? ` · Soak: ${recipe.soakHours}h` : ''}`,
    '',
    recipe.summary,
  ];

  if (includeIngredients) {
    lines.push('', `Ingredients (${servings} servings):`);
    recipe.ingredients.slice(0, 12).forEach((ing) => {
      lines.push(`• ${ing.name}: ${formatQuantity(ing.quantity * scale, ing.unit)}`);
    });
    if (recipe.ingredients.length > 12) {
      lines.push(`• +${recipe.ingredients.length - 12} more pantry spices & garnishes`);
    }
  }

  if (shareUrl) {
    lines.push('', `Full recipe & step-by-step instructions: ${shareUrl}`);
  }

  if (includeHashtags) {
    const stateTag = recipe.region.replace(/[^a-zA-Z0-9]/g, '');
    lines.push(
      '',
      `#MillennialsKitchen #IndianFood #${stateTag}Food #HealthyIndianCooking #HomeCooking`
    );
  }

  return lines.join('\n');
}

export function buildRecipeShareLinks(recipe: Recipe, servings: number) {
  const url = getRecipeShareUrl(recipe.id);
  const n = getRecipeNutrition(recipe);
  const shortText = `${recipe.title} (${recipe.region}) — ${n.healthLevel} (${n.calories} kcal, ${n.protein}g protein) on Millennials`;
  const whatsAppText = buildRecipeShareCaption(recipe, servings, {
    includeIngredients: true,
    includeHashtags: false,
  });
  const instagramCaption = buildRecipeShareCaption(recipe, servings, {
    includeIngredients: true,
    includeHashtags: true,
  });

  return {
    url,
    instagramCaption,
    whatsApp: `https://wa.me/?text=${encodeURIComponent(whatsAppText)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shortText)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shortText)}&url=${encodeURIComponent(url)}`,
    instagramProfile: 'https://www.instagram.com/',
  };
}

export interface WeeklyWhatsAppOptions {
  servings: number;
  includeDishDetails: boolean;
  includePerDishQuantities: boolean;
  includeGroceryTotals: boolean;
}

export function buildWeeklyPlanWhatsAppMessage(
  plan: WeeklyPlan,
  recipeMap: Map<string, Recipe>,
  options: WeeklyWhatsAppOptions
): string {
  const servings = Math.max(1, Math.min(12, Math.round(options.servings)));
  const lines: string[] = [
    `*Millennials — Weekly Menu Plan*`,
    `*${plan.name}*`,
    `Persons / Servings: *${servings}* | ${plan.regionFocus} · ${plan.dietaryStyle}`,
    '',
  ];

  let totalMeals = 0;

  for (const day of DAYS) {
    const dayLines: string[] = [];
    for (const meal of MEAL_TYPES) {
      const recipeId = plan.slots[getSlotKey(day.key, meal.key)];
      if (!recipeId) continue;
      const recipe = recipeMap.get(recipeId);
      if (!recipe) continue;
      totalMeals += 1;

      const scale = servings / recipe.baseServings;
      const n = getRecipeNutrition(recipe);

      if (options.includeDishDetails) {
        dayLines.push(
          `• *${meal.label}:* ${recipe.title} (${recipe.region} | ${recipe.prepMinutes + recipe.cookMinutes}m | ${n.healthLevel}, ${n.calories} kcal, ${n.protein}g protein)`
        );
      } else {
        dayLines.push(`• *${meal.label}:* ${recipe.title}`);
      }

      if (options.includePerDishQuantities) {
        const ingSummary = recipe.ingredients
          .slice(0, 6)
          .map((ing) => `${ing.name} ${formatQuantity(ing.quantity * scale, ing.unit)}`)
          .join(', ');
        const extra =
          recipe.ingredients.length > 6
            ? ` (+${recipe.ingredients.length - 6} spices)`
            : '';
        dayLines.push(`   _Qty for ${servings}:_ ${ingSummary}${extra}`);
      }
    }

    if (dayLines.length > 0) {
      lines.push(`*${day.label}*`);
      lines.push(...dayLines);
      lines.push('');
    }
  }

  if (totalMeals === 0) {
    lines.push('No meals planned yet for this week.');
  }

  if (options.includeGroceryTotals && totalMeals > 0) {
    const grouped = consolidateGroceryList(plan.slots, recipeMap, servings);
    lines.push(`*Consolidated Grocery List (for ${servings} persons)*`);
    for (const aisle of AISLE_ORDER) {
      const items = grouped[aisle];
      if (items.length === 0) continue;
      lines.push(`_${aisle}_`);
      for (const item of items) {
        lines.push(`- ${item.name}: ${formatQuantity(item.totalQuantity, item.unit)}`);
      }
    }
    lines.push('');
  }

  if (plan.notes.trim()) {
    lines.push(`_Prep note:_ ${plan.notes.trim()}`);
  }

  return lines.join('\n').trim();
}

export function buildWhatsAppHref(message: string): string {
  // Keep URL safely within browser/WhatsApp deep-link bounds
  const trimmed =
    message.length > 3800
      ? `${message.slice(0, 3720)}\n...\n(Copy full list from Millennials app for remaining items)`
      : message;
  return `https://wa.me/?text=${encodeURIComponent(trimmed)}`;
}
