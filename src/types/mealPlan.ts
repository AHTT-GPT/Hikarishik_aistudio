export type CuisineTradition =
  | 'South Indian'
  | 'North Indian'
  | 'West Indian'
  | 'East Indian';

export type CulinaryRegion =
  | 'Tamil Nadu'
  | 'Kerala'
  | 'Karnataka'
  | 'Andhra & Telangana'
  | 'Punjab & Haryana'
  | 'Rajasthan & Gujarat'
  | 'Maharashtra & Goa'
  | 'Bengal & East'
  | 'Uttar Pradesh & Awadh'
  | 'Kashmir & Himachal';

export type RegionFocus =
  | 'All Regions'
  | 'South India'
  | 'North India'
  | CulinaryRegion;

export type DietaryStyle =
  | 'Traditional Veg'
  | 'High Protein'
  | 'Light & Satvik'
  | 'Festive';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type SlotKey = `${DayKey}_${MealType}`;

export type GroceryAisle =
  | 'Fresh Produce & Greens'
  | 'Lentils, Rice & Flours'
  | 'Spices & Tempering'
  | 'Coconut, Dairy & Fats'
  | 'Pantry & Accompaniments';

export type AppView = 'planner' | 'recipes' | 'grocery' | 'favorites';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  aisle: GroceryAisle;
  prepNote?: string;
}

export interface CookingStep {
  title: string;
  instruction: string;
  durationMinutes?: number;
  tip?: string;
}

export interface Recipe {
  id: string;
  title: string;
  nativeName: string;
  tradition: CuisineTradition;
  region: CulinaryRegion;
  mealTypes: MealType[];
  isCurry?: boolean;
  dietaryStyle: DietaryStyle;
  spiceLevel: 1 | 2 | 3;
  baseServings: number;
  prepMinutes: number;
  cookMinutes: number;
  soakHours: number;
  fermentHours?: number;
  proteinGrams: number;
  summary: string;
  heritageNote: string;
  imageUrl?: string;
  accentHue: 'emerald' | 'amber' | 'slate' | 'forest';
  pairings: string[];
  prepAlert?: string;
  ingredients: Ingredient[];
  steps: CookingStep[];
}

export interface WeeklyPlan {
  id: string;
  ownerId: string;
  name: string;
  regionFocus: RegionFocus;
  dietaryStyle: DietaryStyle;
  servings: number;
  notes: string;
  slots: Partial<Record<SlotKey, string>>;
  isFavorite: boolean;
  createdAtMs: number;
  updatedAtMs: number;
  source: 'cloud' | 'local';
}

export interface PlanTemplate {
  id: string;
  name: string;
  subtitle: string;
  regionFocus: RegionFocus;
  dietaryStyle: DietaryStyle;
  notes: string;
  slots: Partial<Record<SlotKey, string>>;
}

export interface ConsolidatedGroceryItem {
  key: string;
  name: string;
  totalQuantity: number;
  unit: string;
  aisle: GroceryAisle;
  recipes: string[];
  prepNotes: string[];
}

export const DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: 'mon', label: 'Monday', short: 'Mon' },
  { key: 'tue', label: 'Tuesday', short: 'Tue' },
  { key: 'wed', label: 'Wednesday', short: 'Wed' },
  { key: 'thu', label: 'Thursday', short: 'Thu' },
  { key: 'fri', label: 'Friday', short: 'Fri' },
  { key: 'sat', label: 'Saturday', short: 'Sat' },
  { key: 'sun', label: 'Sunday', short: 'Sun' },
];

export const MEAL_TYPES: { key: MealType; label: string; hint: string }[] = [
  { key: 'breakfast', label: 'Breakfast', hint: 'Morning tiffin & parathas' },
  { key: 'lunch', label: 'Lunch', hint: 'Curries, dals & rice plates' },
  { key: 'dinner', label: 'Dinner', hint: 'Evening curries & flatbreads' },
];

export const AISLE_ORDER: GroceryAisle[] = [
  'Fresh Produce & Greens',
  'Lentils, Rice & Flours',
  'Spices & Tempering',
  'Coconut, Dairy & Fats',
  'Pantry & Accompaniments',
];

export const REGION_OPTIONS: RegionFocus[] = [
  'All Regions',
  'South India',
  'North India',
  'Tamil Nadu',
  'Kerala',
  'Karnataka',
  'Andhra & Telangana',
  'Punjab & Haryana',
  'Rajasthan & Gujarat',
  'Maharashtra & Goa',
  'Bengal & East',
  'Uttar Pradesh & Awadh',
  'Kashmir & Himachal',
];

export const DIETARY_OPTIONS: DietaryStyle[] = [
  'Traditional Veg',
  'High Protein',
  'Light & Satvik',
  'Festive',
];

export function getSlotKey(day: DayKey, meal: MealType): SlotKey {
  return `${day}_${meal}`;
}
