import React, { useState } from 'react';
import {
  ArrowRightLeft,
  CalendarPlus,
  ChefHat,
  Clock,
  RefreshCw,
  ShoppingBasket,
  Trash2,
  X,
} from 'lucide-react';
import { HERO_IMAGE_URL, PLAN_TEMPLATES } from '../data/recipes';
import { PrepReminder } from '../lib/grocery';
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
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
    <div className="space-y-10">
      {/* Editorial 2-column split hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="text-xs font-medium text-[#14533C] tracking-wide mb-3">
            Indian kitchen planner
          </div>
          <h1 className="font-display text-4xl sm:text-[2.75rem] font-semibold text-[#18221D] leading-[1.12] tracking-tight">
            Weekly Indian meals, South & North traditions.
          </h1>
          <p className="text-[15px] text-[#48544E] leading-relaxed mt-4 max-w-[46ch]">
            Plan seven days of breakfasts, lunches, dinners, and regional curries across all Indian states—featuring Odisha, Andhra Pradesh, Telangana, Tamil Nadu, and North India—with scaled grocery lists and soaking reminders.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <button
              type="button"
              onClick={onGoToGrocery}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBasket className="w-4 h-4" />
              View Grocery List
            </button>
            <button
              type="button"
              onClick={onOpenSaveModal}
              className="text-sm font-medium text-[#18221D] underline underline-offset-4 decoration-[#BFC8BE] hover:decoration-[#14533C] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Save week to Favorites
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          {!heroImgFailed ? (
            <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-[340px] rounded-xl overflow-hidden bg-[#ECEFE9]">
              <img
                src={HERO_IMAGE_URL}
                alt="Traditional Indian meal spread featuring rice, sambar, avial, rasam, coconut chutney, and brass filter coffee"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-64 sm:h-80 lg:h-full lg:min-h-[340px] rounded-xl bg-[#EEF3F0] flex items-center justify-center p-8 text-center">
              <div>
                <ChefHat className="w-10 h-10 text-[#14533C] mx-auto mb-3" />
                <div className="font-display text-2xl text-[#18221D]">
                  Millennials Indian Kitchen
                </div>
              </div>
            </div>
          )}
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
                className="w-7 h-7 text-sm text-[#18221D] hover:bg-[#F2F4F1] cursor-pointer"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => onServingsChange(Math.min(12, activePlan.servings + 1))}
                aria-label="Increase household servings"
                className="w-7 h-7 text-sm text-[#18221D] border-l border-[#D4DAD2] hover:bg-[#F2F4F1] cursor-pointer"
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
          <div className="text-xs text-[#68736C]">Soak & ferment tasks</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {prepReminders.length}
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
              onClick={onClearWeek}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#48544E] hover:text-[#991B1B] hover:border-[#E5B8B8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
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
            {DAYS.map((day) => (
              <div
                key={day.key}
                className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr_1fr]"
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
            ))}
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
