import { useEffect, useMemo, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FavoritesView } from './components/FavoritesView';
import { GroceryListView } from './components/GroceryListView';
import { RecipeDetailDrawer } from './components/RecipeDetailDrawer';
import { RecipesView } from './components/RecipesView';
import { SavePlanModal } from './components/SavePlanModal';
import { SlotPickerModal } from './components/SlotPickerModal';
import { TopBar } from './components/TopBar';
import { WeeklyPlannerView } from './components/WeeklyPlannerView';
import {
  RECIPES,
  RECIPE_MAP,
  buildDefaultActivePlan,
} from './data/recipes';
import {
  auth,
  createPlanId,
  googleProvider,
  testFirestoreConnection,
} from './lib/firebase';
import {
  buildPrepSchedule,
  consolidateGroceryList,
} from './lib/grocery';
import {
  deleteCloudMealPlan,
  fetchFavoriteRecipeIds,
  fetchGroceryState,
  fetchUserMealPlans,
  loadLocalFavoriteRecipes,
  loadLocalGroceryState,
  loadLocalPlans,
  saveCloudGroceryState,
  saveLocalFavoriteRecipes,
  saveLocalGroceryState,
  saveLocalPlans,
  setCloudFavoriteRecipe,
  toggleCloudPlanFavorite,
  upsertUserMealPlan,
} from './lib/storageService';
import {
  AISLE_ORDER,
  AppView,
  DAYS,
  DayKey,
  DietaryStyle,
  MealType,
  PlanTemplate,
  RegionFocus,
  WeeklyPlan,
  getSlotKey,
} from './types/mealPlan';

function shuffleByMealType(meal: MealType): string[] {
  const pool = RECIPES.filter((r) => r.mealTypes.includes(meal)).map((r) => r.id);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

function AppContent() {
  const [activeView, setActiveView] = useState<AppView>('planner');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);

  const [savedPlans, setSavedPlans] = useState<WeeklyPlan[]>(() => {
    const local = loadLocalPlans();
    return local.length > 0 ? local : [buildDefaultActivePlan()];
  });

  const [activePlan, setActivePlan] = useState<WeeklyPlan>(() => {
    const local = loadLocalPlans();
    return local.length > 0 ? local[0] : buildDefaultActivePlan();
  });

  const [favoriteRecipeIds, setFavoriteRecipeIds] = useState<string[]>(() =>
    loadLocalFavoriteRecipes()
  );

  const [checkedItems, setCheckedItems] = useState<string[]>(
    () => loadLocalGroceryState(activePlan.id).checkedItems
  );
  const [customItems, setCustomItems] = useState<string[]>(
    () => loadLocalGroceryState(activePlan.id).customItems
  );

  const [openRecipeId, setOpenRecipeId] = useState<string | null>(null);
  const [slotPickerTarget, setSlotPickerTarget] = useState<{
    day: DayKey;
    meal: MealType;
  } | null>(null);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [savingPlan, setSavingPlan] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const groceryDebounceRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  // Validate Firestore connectivity on boot
  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  // Auth readiness listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Fetch cloud plans & bookmarked recipes once authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;

    const loadCloudData = async () => {
      setSyncBusy(true);
      try {
        const [cloudPlans, cloudFavs] = await Promise.all([
          fetchUserMealPlans(user.uid),
          fetchFavoriteRecipeIds(user.uid),
        ]);
        if (cancelled) return;

        if (cloudPlans.length > 0) {
          setSavedPlans(cloudPlans);
          setActivePlan(cloudPlans[0]);
          const state = await fetchGroceryState(user.uid, cloudPlans[0].id);
          if (!cancelled && state) {
            setCheckedItems(state.checkedItems);
            setCustomItems(state.customItems);
          }
        }
        if (cloudFavs.length > 0) {
          setFavoriteRecipeIds(cloudFavs);
        }
      } catch {
        if (!cancelled) {
          showToast('Could not load saved cloud plans right now.');
        }
      } finally {
        if (!cancelled) setSyncBusy(false);
      }
    };

    void loadCloudData();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Persist local grocery state immediately; debounce cloud writes for saved cloud plans
  const persistGroceryState = (
    plan: WeeklyPlan,
    nextChecked: string[],
    nextCustom: string[]
  ) => {
    saveLocalGroceryState(plan.id, nextChecked, nextCustom);
    if (!user || plan.source !== 'cloud') return;

    if (groceryDebounceRef.current) {
      window.clearTimeout(groceryDebounceRef.current);
    }
    groceryDebounceRef.current = window.setTimeout(() => {
      void saveCloudGroceryState(user.uid, plan.id, nextChecked, nextCustom).catch(
        () => showToast('Could not sync grocery checklist.')
      );
    }, 1200);
  };

  useEffect(() => {
    return () => {
      if (groceryDebounceRef.current) {
        window.clearTimeout(groceryDebounceRef.current);
      }
    };
  }, []);

  const favoriteRecipeSet = useMemo(
    () => new Set(favoriteRecipeIds),
    [favoriteRecipeIds]
  );

  const favoriteRecipes = useMemo(
    () => RECIPES.filter((r) => favoriteRecipeSet.has(r.id)),
    [favoriteRecipeSet]
  );

  const groupedGrocery = useMemo(
    () => consolidateGroceryList(activePlan.slots, RECIPE_MAP, activePlan.servings),
    [activePlan.slots, activePlan.servings]
  );

  const uniqueIngredientCount = useMemo(
    () => AISLE_ORDER.reduce((sum, aisle) => sum + groupedGrocery[aisle].length, 0),
    [groupedGrocery]
  );

  const prepReminders = useMemo(
    () => buildPrepSchedule(activePlan.slots, RECIPE_MAP),
    [activePlan.slots]
  );

  const favoritesCount = useMemo(
    () => savedPlans.filter((p) => p.isFavorite).length,
    [savedPlans]
  );

  const handleSignIn = async () => {
    setSyncBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Signed in. Your saved plans will sync to your account.');
    } catch {
      showToast('Sign-in was canceled or blocked.');
    } finally {
      setSyncBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    const local = loadLocalPlans();
    const fallback = local.length > 0 ? local : [buildDefaultActivePlan()];
    setSavedPlans(fallback);
    setActivePlan(fallback[0]);
    const localGrocery = loadLocalGroceryState(fallback[0].id);
    setCheckedItems(localGrocery.checkedItems);
    setCustomItems(localGrocery.customItems);
    setFavoriteRecipeIds(loadLocalFavoriteRecipes());
    showToast('Signed out.');
  };

  const handleAssignSlot = (recipeId: string, day: DayKey, meal: MealType) => {
    const key = getSlotKey(day, meal);
    setActivePlan((prev) => ({
      ...prev,
      slots: { ...prev.slots, [key]: recipeId },
      updatedAtMs: Date.now(),
    }));
    const dish = RECIPE_MAP.get(recipeId);
    if (dish) showToast(`Added ${dish.title} to your week.`);
  };

  const handleClearSlot = (day: DayKey, meal: MealType) => {
    const key = getSlotKey(day, meal);
    setActivePlan((prev) => {
      const nextSlots = { ...prev.slots };
      delete nextSlots[key];
      return { ...prev, slots: nextSlots, updatedAtMs: Date.now() };
    });
  };

  const handleApplyTemplate = (template: PlanTemplate) => {
    setActivePlan((prev) => ({
      ...prev,
      id: createPlanId(),
      name: template.name,
      regionFocus: template.regionFocus,
      dietaryStyle: template.dietaryStyle,
      notes: template.notes,
      slots: { ...template.slots },
      isFavorite: false,
      source: 'local',
      updatedAtMs: Date.now(),
    }));
    setCheckedItems([]);
    setCustomItems([]);
    showToast(`Loaded "${template.name}". Save to keep it in Favorites.`);
  };

  const handleShuffleWeek = () => {
    const breakfasts = shuffleByMealType('breakfast');
    const lunches = shuffleByMealType('lunch');
    const dinners = shuffleByMealType('dinner');
    const nextSlots: WeeklyPlan['slots'] = {};

    DAYS.forEach((day, idx) => {
      nextSlots[getSlotKey(day.key, 'breakfast')] = breakfasts[idx % breakfasts.length];
      nextSlots[getSlotKey(day.key, 'lunch')] = lunches[idx % lunches.length];
      nextSlots[getSlotKey(day.key, 'dinner')] = dinners[idx % dinners.length];
    });

    setActivePlan((prev) => ({
      ...prev,
      slots: nextSlots,
      updatedAtMs: Date.now(),
    }));
    showToast('Shuffled a fresh 7-day South & North Indian menu.');
  };

  const handleClearWeek = () => {
    setActivePlan((prev) => ({
      ...prev,
      slots: {},
      updatedAtMs: Date.now(),
    }));
    showToast('Cleared all meals for this week.');
  };

  const handleSavePlan = async (payload: {
    name: string;
    regionFocus: RegionFocus;
    dietaryStyle: DietaryStyle;
    servings: number;
    notes: string;
    isFavorite: boolean;
    saveAsCopy: boolean;
  }) => {
    setSavingPlan(true);
    try {
      const existingCloud =
        Boolean(user) &&
        !payload.saveAsCopy &&
        activePlan.source === 'cloud' &&
        savedPlans.some((p) => p.id === activePlan.id && p.source === 'cloud');

      const draftPlan: WeeklyPlan = {
        ...activePlan,
        id: payload.saveAsCopy ? createPlanId() : activePlan.id,
        ownerId: user?.uid ?? 'local',
        name: payload.name,
        regionFocus: payload.regionFocus,
        dietaryStyle: payload.dietaryStyle,
        servings: payload.servings,
        notes: payload.notes,
        isFavorite: payload.isFavorite,
        updatedAtMs: Date.now(),
        createdAtMs: payload.saveAsCopy ? Date.now() : activePlan.createdAtMs,
        source: user ? 'cloud' : 'local',
      };

      if (user) {
        const persisted = await upsertUserMealPlan(user.uid, draftPlan, existingCloud);
        setActivePlan(persisted);
        setSavedPlans((prev) => {
          const rest = prev.filter((p) => p.id !== persisted.id);
          return [persisted, ...rest];
        });
        await saveCloudGroceryState(user.uid, persisted.id, checkedItems, customItems);
        showToast(
          payload.isFavorite
            ? `Saved "${persisted.name}" to your Favorites.`
            : `Saved "${persisted.name}".`
        );
      } else {
        setActivePlan(draftPlan);
        setSavedPlans((prev) => {
          const rest = prev.filter((p) => p.id !== draftPlan.id);
          const next = [draftPlan, ...rest];
          saveLocalPlans(next);
          return next;
        });
        saveLocalGroceryState(draftPlan.id, checkedItems, customItems);
        showToast(
          `Saved "${draftPlan.name}" on this browser. Sign in to sync across devices.`
        );
      }
      setSaveModalOpen(false);
    } catch {
      showToast('Unable to save plan right now. Please try again.');
    } finally {
      setSavingPlan(false);
    }
  };

  const handleLoadPlan = async (plan: WeeklyPlan) => {
    setActivePlan(plan);
    if (user && plan.source === 'cloud') {
      try {
        const state = await fetchGroceryState(user.uid, plan.id);
        setCheckedItems(state?.checkedItems ?? []);
        setCustomItems(state?.customItems ?? []);
      } catch {
        setCheckedItems([]);
        setCustomItems([]);
      }
    } else {
      const localState = loadLocalGroceryState(plan.id);
      setCheckedItems(localState.checkedItems);
      setCustomItems(localState.customItems);
    }
    setActiveView('planner');
    showToast(`Loaded "${plan.name}".`);
  };

  const handleTogglePlanFavorite = async (plan: WeeklyPlan) => {
    const nextFav = !plan.isFavorite;
    if (user && plan.source === 'cloud') {
      try {
        await toggleCloudPlanFavorite(user.uid, plan.id, nextFav);
      } catch {
        showToast('Could not update favorite status.');
        return;
      }
    }
    setSavedPlans((prev) => {
      const next = prev.map((p) =>
        p.id === plan.id ? { ...p, isFavorite: nextFav, updatedAtMs: Date.now() } : p
      );
      if (!user) saveLocalPlans(next);
      return next;
    });
    if (activePlan.id === plan.id) {
      setActivePlan((prev) => ({ ...prev, isFavorite: nextFav }));
    }
    showToast(nextFav ? 'Pinned to Favorites.' : 'Removed from Favorites.');
  };

  const handleDeletePlan = async (plan: WeeklyPlan) => {
    if (user && plan.source === 'cloud') {
      try {
        await deleteCloudMealPlan(user.uid, plan.id);
      } catch {
        showToast('Could not delete saved plan.');
        return;
      }
    }
    const remaining = savedPlans.filter((p) => p.id !== plan.id);
    setSavedPlans(remaining);
    if (!user) saveLocalPlans(remaining);

    if (activePlan.id === plan.id) {
      const nextActive = remaining[0] ?? buildDefaultActivePlan();
      setActivePlan(nextActive);
      const localState = loadLocalGroceryState(nextActive.id);
      setCheckedItems(localState.checkedItems);
      setCustomItems(localState.customItems);
    }
    showToast(`Deleted "${plan.name}".`);
  };

  const handleToggleFavoriteRecipe = async (recipeId: string) => {
    const exists = favoriteRecipeSet.has(recipeId);
    const nextFav = !exists;
    const nextList = nextFav
      ? [recipeId, ...favoriteRecipeIds]
      : favoriteRecipeIds.filter((id) => id !== recipeId);

    setFavoriteRecipeIds(nextList);
    saveLocalFavoriteRecipes(nextList);

    if (user) {
      try {
        await setCloudFavoriteRecipe(user.uid, recipeId, nextFav);
      } catch {
        showToast('Could not sync bookmarked recipe.');
      }
    }
    showToast(nextFav ? 'Recipe saved to Favorites.' : 'Recipe removed from Favorites.');
  };

  const handleToggleGroceryChecked = (itemKey: string) => {
    const next = checkedItems.includes(itemKey)
      ? checkedItems.filter((k) => k !== itemKey)
      : [...checkedItems, itemKey];
    setCheckedItems(next);
    persistGroceryState(activePlan, next, customItems);
  };

  const handleAddCustomGroceryItem = (label: string) => {
    const next = [...customItems, label].slice(0, 30);
    setCustomItems(next);
    persistGroceryState(activePlan, checkedItems, next);
  };

  const handleRemoveCustomGroceryItem = (index: number) => {
    const nextCustom = customItems.filter((_, i) => i !== index);
    const nextChecked = checkedItems.filter((k) => k !== `custom__${index}`);
    setCustomItems(nextCustom);
    setCheckedItems(nextChecked);
    persistGroceryState(activePlan, nextChecked, nextCustom);
  };

  const handleResetGroceryChecked = () => {
    setCheckedItems([]);
    persistGroceryState(activePlan, [], customItems);
  };

  const isExistingSaved = savedPlans.some((p) => p.id === activePlan.id);
  const activeDrawerRecipe = openRecipeId ? RECIPE_MAP.get(openRecipeId) ?? null : null;
  const currentPickerRecipeId = slotPickerTarget
    ? activePlan.slots[getSlotKey(slotPickerTarget.day, slotPickerTarget.meal)]
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#18221D]">
      <TopBar
        activeView={activeView}
        onSelectView={setActiveView}
        onSavePlan={() => setSaveModalOpen(true)}
        favoritesCount={favoritesCount}
      />

      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeView === 'planner' && (
          <WeeklyPlannerView
            activePlan={activePlan}
            recipeMap={RECIPE_MAP}
            uniqueIngredientCount={uniqueIngredientCount}
            prepReminders={prepReminders}
            isSignedIn={Boolean(user)}
            userEmail={user?.email ?? null}
            syncBusy={syncBusy}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => void handleSignOut()}
            onOpenRecipe={setOpenRecipeId}
            onOpenSlotPicker={(day, meal) => setSlotPickerTarget({ day, meal })}
            onClearSlot={handleClearSlot}
            onServingsChange={(servings) =>
              setActivePlan((prev) => ({ ...prev, servings }))
            }
            onApplyTemplate={handleApplyTemplate}
            onShuffleWeek={handleShuffleWeek}
            onClearWeek={handleClearWeek}
            onGoToGrocery={() => setActiveView('grocery')}
            onOpenSaveModal={() => setSaveModalOpen(true)}
          />
        )}

        {activeView === 'recipes' && (
          <RecipesView
            recipes={RECIPES}
            favoriteRecipeIds={favoriteRecipeSet}
            onOpenRecipe={setOpenRecipeId}
            onToggleFavoriteRecipe={(id) => void handleToggleFavoriteRecipe(id)}
          />
        )}

        {activeView === 'grocery' && (
          <GroceryListView
            activePlan={activePlan}
            groupedItems={groupedGrocery}
            checkedItems={checkedItems}
            customItems={customItems}
            onToggleChecked={handleToggleGroceryChecked}
            onAddCustomItem={handleAddCustomGroceryItem}
            onRemoveCustomItem={handleRemoveCustomGroceryItem}
            onResetChecked={handleResetGroceryChecked}
          />
        )}

        {activeView === 'favorites' && (
          <FavoritesView
            savedPlans={savedPlans}
            activePlanId={activePlan.id}
            favoriteRecipes={favoriteRecipes}
            isSignedIn={Boolean(user)}
            userEmail={user?.email ?? null}
            syncBusy={syncBusy}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => void handleSignOut()}
            onLoadPlan={(plan) => void handleLoadPlan(plan)}
            onTogglePlanFavorite={(plan) => void handleTogglePlanFavorite(plan)}
            onDeletePlan={(plan) => void handleDeletePlan(plan)}
            onOpenSaveModal={() => setSaveModalOpen(true)}
            onOpenRecipe={setOpenRecipeId}
            onToggleFavoriteRecipe={(id) => void handleToggleFavoriteRecipe(id)}
          />
        )}
      </main>

      <footer className="border-t border-[#E2E6E0] py-6 mt-12 no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#68736C]">
          <span>Millennials — Traditional South & North Indian weekly meal planning</span>
          <span>South India · North India · West & East India</span>
        </div>
      </footer>

      <RecipeDetailDrawer
        recipe={activeDrawerRecipe}
        defaultServings={activePlan.servings}
        isFavorite={activeDrawerRecipe ? favoriteRecipeSet.has(activeDrawerRecipe.id) : false}
        onClose={() => setOpenRecipeId(null)}
        onToggleFavorite={(id) => void handleToggleFavoriteRecipe(id)}
        onAssignToPlan={handleAssignSlot}
      />

      <SlotPickerModal
        target={slotPickerTarget}
        recipes={RECIPES}
        currentRecipeId={currentPickerRecipeId}
        onClose={() => setSlotPickerTarget(null)}
        onSelect={(recipeId) => {
          if (slotPickerTarget) {
            handleAssignSlot(recipeId, slotPickerTarget.day, slotPickerTarget.meal);
          }
        }}
      />

      <SavePlanModal
        open={saveModalOpen}
        activePlan={activePlan}
        isExistingSaved={isExistingSaved}
        saving={savingPlan}
        onClose={() => setSaveModalOpen(false)}
        onSave={(payload) => void handleSavePlan(payload)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#18221D] text-white text-sm shadow-lg no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
