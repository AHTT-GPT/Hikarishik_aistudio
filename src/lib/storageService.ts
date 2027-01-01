import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DietaryStyle,
  RegionFocus,
  SlotKey,
  WeeklyPlan,
} from '../types/mealPlan';
import {
  OperationType,
  db,
  handleFirestoreError,
  sanitizeId,
} from './firebase';

const LOCAL_PLANS_KEY = 'dakshin_table_plans_v1';
const LOCAL_FAV_RECIPES_KEY = 'dakshin_table_fav_recipes_v1';
const LOCAL_GROCERY_KEY = 'dakshin_table_grocery_v1';

export interface LocalGroceryMap {
  [planId: string]: {
    checkedItems: string[];
    customItems: string[];
  };
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function clampServings(n: number): number {
  const num = Math.round(Number(n) || 4);
  return Math.max(1, Math.min(12, num));
}

function sanitizeSlots(slots: Partial<Record<SlotKey, string>>): Record<string, string> {
  const out: Record<string, string> = {};
  const entries = Object.entries(slots).slice(0, 21);
  for (const [k, v] of entries) {
    if (typeof v === 'string' && v.trim().length > 0) {
      out[k] = v.trim().slice(0, 64);
    }
  }
  return out;
}

export function loadLocalPlans(): WeeklyPlan[] {
  try {
    const raw = localStorage.getItem(LOCAL_PLANS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as WeeklyPlan[];
  } catch {
    return [];
  }
}

export function saveLocalPlans(plans: WeeklyPlan[]): void {
  try {
    localStorage.setItem(LOCAL_PLANS_KEY, JSON.stringify(plans.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalFavoriteRecipes(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_FAV_RECIPES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveLocalFavoriteRecipes(ids: string[]): void {
  try {
    localStorage.setItem(LOCAL_FAV_RECIPES_KEY, JSON.stringify(ids.slice(0, 100)));
  } catch {
    // ignore
  }
}

export function loadLocalGroceryState(planId: string): {
  checkedItems: string[];
  customItems: string[];
} {
  try {
    const raw = localStorage.getItem(LOCAL_GROCERY_KEY);
    if (!raw) return { checkedItems: [], customItems: [] };
    const map = JSON.parse(raw) as LocalGroceryMap;
    return map[planId] ?? { checkedItems: [], customItems: [] };
  } catch {
    return { checkedItems: [], customItems: [] };
  }
}

export function saveLocalGroceryState(
  planId: string,
  checkedItems: string[],
  customItems: string[]
): void {
  try {
    const raw = localStorage.getItem(LOCAL_GROCERY_KEY);
    const map: LocalGroceryMap = raw ? JSON.parse(raw) : {};
    map[planId] = {
      checkedItems: checkedItems.slice(0, 150),
      customItems: customItems.slice(0, 30),
    };
    localStorage.setItem(LOCAL_GROCERY_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return Date.now();
}

export async function fetchUserMealPlans(uid: string): Promise<WeeklyPlan[]> {
  const path = `users/${uid}/mealPlans`;
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    const plans: WeeklyPlan[] = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id ?? docSnap.id),
        ownerId: String(data.ownerId ?? uid),
        name: String(data.name ?? 'Untitled Week'),
        regionFocus: (data.regionFocus ?? 'All Regions') as RegionFocus,
        dietaryStyle: (data.dietaryStyle ?? 'Traditional Veg') as DietaryStyle,
        servings: clampServings(Number(data.servings ?? 4)),
        notes: String(data.notes ?? ''),
        slots: (data.slots ?? {}) as Partial<Record<SlotKey, string>>,
        isFavorite: Boolean(data.isFavorite),
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt),
        source: 'cloud',
      };
    });
    return plans.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertUserMealPlan(
  uid: string,
  plan: WeeklyPlan,
  isExistingCloudPlan: boolean
): Promise<WeeklyPlan> {
  const safeId = sanitizeId(plan.id);
  const path = `users/${uid}/mealPlans/${safeId}`;
  const safeName = clampString(plan.name, 80) || 'Untitled Week';
  const safeNotes = clampString(plan.notes, 500);
  const safeServings = clampServings(plan.servings);
  const safeSlots = sanitizeSlots(plan.slots);

  try {
    const ref = doc(db, `users/${uid}/mealPlans`, safeId);
    if (isExistingCloudPlan) {
      await updateDoc(ref, {
        name: safeName,
        regionFocus: plan.regionFocus,
        dietaryStyle: plan.dietaryStyle,
        servings: safeServings,
        notes: safeNotes,
        slots: safeSlots,
        isFavorite: Boolean(plan.isFavorite),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: safeId,
        ownerId: uid,
        name: safeName,
        regionFocus: plan.regionFocus,
        dietaryStyle: plan.dietaryStyle,
        servings: safeServings,
        notes: safeNotes,
        slots: safeSlots,
        isFavorite: Boolean(plan.isFavorite),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const now = Date.now();
    return {
      ...plan,
      id: safeId,
      ownerId: uid,
      name: safeName,
      notes: safeNotes,
      servings: safeServings,
      slots: safeSlots as Partial<Record<SlotKey, string>>,
      updatedAtMs: now,
      createdAtMs: isExistingCloudPlan ? plan.createdAtMs : now,
      source: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(
      error,
      isExistingCloudPlan ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function toggleCloudPlanFavorite(
  uid: string,
  planId: string,
  isFavorite: boolean
): Promise<void> {
  const safeId = sanitizeId(planId);
  const path = `users/${uid}/mealPlans/${safeId}`;
  try {
    await updateDoc(doc(db, `users/${uid}/mealPlans`, safeId), {
      isFavorite: Boolean(isFavorite),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCloudMealPlan(uid: string, planId: string): Promise<void> {
  const safeId = sanitizeId(planId);
  const planPath = `users/${uid}/mealPlans/${safeId}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/groceryStates`, safeId));
  } catch {
    // grocery state may not exist yet
  }
  try {
    await deleteDoc(doc(db, `users/${uid}/mealPlans`, safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, planPath);
  }
}

export async function fetchGroceryState(
  uid: string,
  planId: string
): Promise<{ checkedItems: string[]; customItems: string[] } | null> {
  const safeId = sanitizeId(planId);
  const path = `users/${uid}/groceryStates/${safeId}`;
  try {
    const snap = await getDoc(doc(db, `users/${uid}/groceryStates`, safeId));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      checkedItems: Array.isArray(data.checkedItems)
        ? data.checkedItems.filter((x): x is string => typeof x === 'string')
        : [],
      customItems: Array.isArray(data.customItems)
        ? data.customItems.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudGroceryState(
  uid: string,
  planId: string,
  checkedItems: string[],
  customItems: string[]
): Promise<void> {
  const safeId = sanitizeId(planId);
  const path = `users/${uid}/groceryStates/${safeId}`;
  const cleanChecked = checkedItems
    .filter((s) => typeof s === 'string' && s.trim().length > 0)
    .map((s) => s.slice(0, 160))
    .slice(0, 150);
  const cleanCustom = customItems
    .filter((s) => typeof s === 'string' && s.trim().length > 0)
    .map((s) => s.slice(0, 160))
    .slice(0, 30);

  try {
    await setDoc(doc(db, `users/${uid}/groceryStates`, safeId), {
      planId: safeId,
      ownerId: uid,
      checkedItems: cleanChecked,
      customItems: cleanCustom,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchFavoriteRecipeIds(uid: string): Promise<string[]> {
  const path = `users/${uid}/favoriteRecipes`;
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => String(d.data().recipeId ?? d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function setCloudFavoriteRecipe(
  uid: string,
  recipeId: string,
  favorite: boolean
): Promise<void> {
  const safeId = sanitizeId(recipeId);
  const path = `users/${uid}/favoriteRecipes/${safeId}`;
  try {
    const ref = doc(db, `users/${uid}/favoriteRecipes`, safeId);
    if (favorite) {
      await setDoc(ref, {
        recipeId: safeId,
        ownerId: uid,
        note: '',
        createdAt: serverTimestamp(),
      });
    } else {
      await deleteDoc(ref);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      favorite ? OperationType.CREATE : OperationType.DELETE,
      path
    );
  }
}
