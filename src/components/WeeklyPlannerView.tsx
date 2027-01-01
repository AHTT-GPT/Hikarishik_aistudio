import React, { useState } from 'react';
import {
  ArrowRightLeft,
  CalendarPlus,
  Clock,
  RefreshCw,
  ShoppingBasket,
  Trash2,
  X,
} from 'lucide-react';
import { PLAN_TEMPLATES } from '../data/recipes';
import { PrepReminder } from '../lib/grocery';
import { computeWeeklyNutrition, getHealthTone, getRecipeNutrition } from '../lib/nutrition';
import {
  DAYS,
  DayKey,
  MEAL_TYPES,
  MealType,
  PlanTemplate,
  Recipe,
  SlotKey,
  WeeklyPlan,
  getSlotKey,
} from '../types/mealPlan';

interface WeeklyPlannerViewProps {
  activePlan: WeeklyPlan;
  recipeMap: Map<string, Recipe>;
  uniqueIngredientCount: number;
  prepReminders: PrepReminder[];
  isSignedIn: boolean;
  userEmail: string | null;
  syncBusy: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenRecipe: (recipeId: string) => void;
  onOpenSlotPicker: (day: DayKey, meal: MealType) => void;
  onClearSlot: (day: DayKey, meal: MealType) => void;
  onServingsChange: (servings: number) => void;
  onApplyTemplate: (template: PlanTemplate) => void;
  onShuffleWeek: () => void;
  onClearWeek: () => void;
  onGoToGrocery: () => void;
  onOpenSaveModal: () => void;
  onSharePlanWhatsApp: () => void;
}

export const WeeklyPlannerView: React.FC<WeeklyPlannerViewProps> = ({
  activePlan,
  recipeMap,
  uniqueIngredientCount,
  prepReminders,
  isSignedIn,
  userEmail,
  syncBusy,
  onSignIn,
  onSignOut,
  onOpenRecipe,
  onOpenSlotPicker,
  onClearSlot,
  onServingsChange,
  onApplyTemplate,
  onShuffleWeek,
  onClearWeek,
  onGoToGrocery,
  onOpenSaveModal,
  onSharePlanWhatsApp,
}) => {
  const [mobileDayFilter, setMobileDayFilter] = useState<'all' | DayKey>('all');
  const weeklyNutrition = computeWeeklyNutrition(activePlan.slots, recipeMap);
  const weeklyTone = getHealthTone(weeklyNutrition.overallLevel);

  const plannedCount = DAYS.reduce((acc, day) => {
    return (
      acc +
      MEAL_TYPES.filter((meal) => {
        const id = activePlan.slots[getSlotKey(day.key, meal.key)];
        return Boolean(id && recipeMap.has(id));
      }).length
    );
  }, 0);

  return (
    <div className="space-y-8 pt-2">
      {/* Focused Weekly Planner Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E6E0] pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#18221D]">
            Weekly meal planner
          </h1>
          <p className="text-sm text-[#48544E] mt-2 max-w-[60ch]">
            Plan 7 days of Indian breakfasts, lunches, dinners, and curries. Changes update your grocery quantities and daily nutrition automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoToGrocery}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBasket className="w-4 h-4" />
            Grocery List
          </button>
          <button
            type="button"
            onClick={onOpenSaveModal}
            className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 text-sm font-medium bg-white border border-[#CFD6CE] text-[#18221D] rounded-lg hover:border-[#14533C] transition-colors whitespace-nowrap cursor-pointer"
          >
            Save Week
          </button>
        </div>
      </section>

      {/* Full-width 4-column summary strip */}
      <section
        aria-label="Weekly summary"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E6E0] divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6E0]"
      >
        <div className="py-4 pr-4">
          <div className="text-xs text-[#68736C]">Planned meals</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {plannedCount}
            <span className="text-sm text-[#68736C] font-normal"> / 21</span>
          </div>
        </div>
        <div className="py-4 lg:px-6">
          <div className="text-xs text-[#68736C]">Household servings</div>
          <div className="flex items-center gap-3 mt-1">
            <span className="font-mono text-2xl font-medium text-[#18221D] tabular-nums">
              {activePlan.servings}
            </span>
            <div className="inline-flex items-center border border-[#D4DAD2] rounded-md bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => onServingsChange(Math.max(1, activePlan.servings - 1))}
                aria-label="Decrease household servings"
                className="w-9 h-9 md:w-7 md:h-7 text-sm text-[#18221D] hover:bg-[#F2F4F1] cursor-pointer"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => onServingsChange(Math.min(12, activePlan.servings + 1))}
                aria-label="Increase household servings"
                className="w-9 h-9 md:w-7 md:h-7 text-sm text-[#18221D] border-l border-[#D4DAD2] hover:bg-[#F2F4F1] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div className="py-4 lg:px-6 pr-4">
          <div className="text-xs text-[#68736C]">Grocery ingredients</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {uniqueIngredientCount}
          </div>
        </div>
        <div className="py-4 lg:pl-6">
          <div className="text-xs text-[#68736C]">Avg daily nutrition</div>
          <div className="text-sm font-semibold text-[#18221D] mt-1.5 tabular-nums">
            {weeklyNutrition.mealsPlanned > 0 ? (
              <>
                <span className={weeklyTone.text}>{weeklyNutrition.overallLevel}</span>
                <span className="text-xs font-normal text-[#68736C] ml-1.5">
                  · {weeklyNutrition.avgDailyCalories} kcal · {weeklyNutrition.avgDailyProtein}g P
                </span>
              </>
            ) : (
              <span className="text-xs font-normal text-[#68736C]">No meals yet</span>
            )}
          </div>
          <div className="text-[11px] text-[#7A847E] mt-0.5 tabular-nums">
            {prepReminders.length} soak & ferment tasks
          </div>
        </div>
      </section>

      {/* Workspace toolbar above the calendar */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#18221D] leading-tight">
              {activePlan.name}
            </h2>
            <p className="text-xs text-[#68736C] mt-1">
              {activePlan.regionFocus}
              <span className="mx-2" aria-hidden="true">·</span>
              {activePlan.dietaryStyle}
              <span className="mx-2" aria-hidden="true">·</span>
              {isSignedIn ? (
                <span>
                  Synced to account ({userEmail || 'Signed in'}){' '}
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="underline hover:text-[#18221D] ml-1 cursor-pointer"
                  >
                    Sign out
                  </button>
                </span>
              ) : (
                <span>
                  Saved locally{' '}
                  <button
                    type="button"
                    disabled={syncBusy}
                    onClick={onSignIn}
                    className="text-[#14533C] font-medium underline underline-offset-2 hover:text-[#0E3D2C] ml-1 cursor-pointer disabled:opacity-60"
                  >
                    {syncBusy ? 'Connecting...' : 'Sign in with Google to sync'}
                  </button>
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Load curated weekly template"
              value=""
              onChange={(e) => {
                const found = PLAN_TEMPLATES.find((t) => t.id === e.target.value);
                if (found) onApplyTemplate(found);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] hover:border-[#14533C] cursor-pointer"
            >
              <option value="" disabled>
                Load weekly template...
              </option>
              {PLAN_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onShuffleWeek}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] hover:border-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Shuffle Week
            </button>

            <button
              type="button"
              onClick={onSharePlanWhatsApp}
              disabled={plannedCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#15803D] text-white rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.2 4.38 4.5-1.18a9.9 9.9 0 1 0 5.19-18.2Zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11a16.8 16.8 0 0 1-1.66-.61c-2.92-1.26-4.82-4.2-4.96-4.39-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
              </svg>
              Share WhatsApp
            </button>

            <button
              type="button"
              onClick={onClearWeek}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#48544E] hover:text-[#991B1B] hover:border-[#E5B8B8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        </div>

        {/* Mobile day-focus strip for smooth thumb scrolling on Android/iOS */}
        <div
          aria-label="Filter day on mobile"
          className="md:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
        >
          <button
            type="button"
            onClick={() => setMobileDayFilter('all')}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              mobileDayFilter === 'all'
                ? 'bg-[#14533C] text-white border-[#14533C]'
                : 'bg-white text-[#48544E] border-[#CFD6CE]'
            }`}
          >
            All Days
          </button>
          {DAYS.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setMobileDayFilter(d.key)}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                mobileDayFilter === d.key
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-white text-[#48544E] border-[#CFD6CE]'
              }`}
            >
              {d.short}
            </button>
          ))}
        </div>

        {/* 7-day x 3-meal clean editorial table grid */}
        <div className="rounded-xl border border-[#E2E6E0] bg-white overflow-hidden">
          <div className="hidden md:grid grid-cols-[120px_1fr_1fr_1fr] bg-[#F2F4F1] border-b border-[#E2E6E0]">
            <div className="px-4 py-3 text-xs font-medium text-[#48544E]">Day</div>
            {MEAL_TYPES.map((meal) => (
              <div
                key={meal.key}
                className="px-4 py-3 text-xs font-medium text-[#48544E] border-l border-[#E2E6E0]"
              >
                {meal.label}
                <span className="text-[#7A847E] font-normal ml-1.5">
                  · {meal.hint}
                </span>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[#E2E6E0]">
            {DAYS.map((day) => {
              const hiddenOnMobile =
                mobileDayFilter !== 'all' && mobileDayFilter !== day.key;
              return (
              <div
                key={day.key}
                className={`${hiddenOnMobile ? 'hidden md:grid' : 'grid'} grid-cols-1 md:grid-cols-[120px_1fr_1fr_1fr]`}
              >
                <div className="px-4 py-3 md:py-4 bg-[#F7F8F6] md:bg-transparent flex md:flex-col justify-between md:justify-start border-b md:border-b-0 border-[#ECEFE9]">
                  <span className="font-display text-base font-medium text-[#18221D]">
                    {day.label}
                  </span>
                </div>

                {MEAL_TYPES.map((meal) => {
                  const slotKey: SlotKey = getSlotKey(day.key, meal.key);
                  const recipeId = activePlan.slots[slotKey];
                  const recipe = recipeId ? recipeMap.get(recipeId) : undefined;

                  return (
                    <div
                      key={meal.key}
                      className="p-3.5 md:p-4 md:border-l border-[#ECEFE9] hover:bg-[#FAFBF9] transition-colors flex flex-col justify-between min-h-[96px] group"
                    >
                      <div className="md:hidden text-[11px] font-medium text-[#68736C] mb-1">
                        {meal.label}
                      </div>

                      {recipe ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenRecipe(recipe.id)}
                            className="text-left cursor-pointer"
                          >
                            <div className="text-sm font-semibold text-[#18221D] group-hover:text-[#14533C] transition-colors leading-snug">
                              {recipe.title}
                            </div>
                            <div className="text-xs text-[#68736C] mt-1 tabular-nums">
                              {recipe.region}
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              {recipe.prepMinutes + recipe.cookMinutes} min
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span className={getHealthTone(getRecipeNutrition(recipe).healthLevel).text}>
                                {getRecipeNutrition(recipe).healthLevel}
                              </span>
                              {recipe.soakHours > 0 && (
                                <>
                                  <span className="mx-1.5" aria-hidden="true">·</span>
                                  <span className="text-[#8A5A12]">
                                    Soak {recipe.soakHours}h
                                  </span>
                                </>
                              )}
                            </div>
                          </button>

                          <div className="flex items-center gap-3 mt-2.5 pt-2 border-t border-[#F0F2EE] opacity-85 md:opacity-0 md:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={() => onOpenSlotPicker(day.key, meal.key)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#48544E] hover:text-[#14533C] cursor-pointer"
                            >
                              <ArrowRightLeft className="w-3 h-3" />
                              Swap
                            </button>
                            <button
                              type="button"
                              onClick={() => onClearSlot(day.key, meal.key)}
                              aria-label={`Remove ${recipe.title} from ${day.label} ${meal.label}`}
                              className="inline-flex items-center gap-1 text-xs text-[#68736C] hover:text-[#991B1B] cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                              Remove
                            </button>
                          </div>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenSlotPicker(day.key, meal.key)}
                          className="w-full h-full flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-[#68736C] hover:text-[#14533C] border border-dashed border-[#D8DDD6] rounded-lg hover:border-[#14533C] transition-colors cursor-pointer"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          Add dish
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            );})}
          </div>
        </div>
      </section>

      {/* Prep notes & soaking/fermentation timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
        <div className="lg:col-span-8">
          <div className="border-b border-[#E2E6E0] pb-3 mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#18221D]">
              Advance prep & soaking schedule
            </h2>
            <span className="text-xs text-[#68736C] tabular-nums">
              {prepReminders.length} reminders
            </span>
          </div>

          {prepReminders.length === 0 ? (
            <div className="rounded-lg border border-[#E2E6E0] bg-white p-6 text-sm text-[#48544E]">
              None of your currently planned dishes require overnight soaking or fermentation.
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E6E0] border-b border-[#E2E6E0]">
              {prepReminders.map((rem, idx) => (
                <li
                  key={`${rem.forDay}-${rem.mealLabel}-${rem.recipeId}-${idx}`}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#8A5A12] mt-0.5 shrink-0" />
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(rem.recipeId)}
                        className="text-sm font-semibold text-[#18221D] hover:text-[#14533C] text-left cursor-pointer"
                      >
                        {rem.recipeTitle}
                      </button>
                      <p className="text-xs text-[#48544E] mt-0.5 leading-relaxed">
                        {rem.task}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-[#68736C] sm:text-right shrink-0 pl-7 sm:pl-0 tabular-nums">
                    Prep {rem.dayBefore}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    For {rem.forDay} {rem.mealLabel}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="border-b border-[#E2E6E0] pb-3 mb-4">
            <h2 className="font-display text-2xl font-semibold text-[#18221D]">
              Plan notes
            </h2>
          </div>
          <div className="rounded-lg border border-[#E2E6E0] bg-white p-5 space-y-4">
            <p className="text-sm text-[#35403B] leading-relaxed">
              {activePlan.notes ||
                'Add batch batter notes, spice adjustments, or family reminders when you save this week.'}
            </p>
            <button
              type="button"
              onClick={onOpenSaveModal}
              className="text-xs font-medium text-[#14533C] underline underline-offset-4 hover:text-[#0E3D2C] cursor-pointer"
            >
              Edit notes or save plan
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
};
