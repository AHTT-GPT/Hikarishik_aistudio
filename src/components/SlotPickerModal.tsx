import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  DAYS,
  DayKey,
  MEAL_TYPES,
  MealType,
  Recipe,
} from '../types/mealPlan';

interface SlotPickerModalProps {
  target: { day: DayKey; meal: MealType } | null;
  recipes: Recipe[];
  currentRecipeId?: string;
  onClose: () => void;
  onSelect: (recipeId: string) => void;
}

export const SlotPickerModal: React.FC<SlotPickerModalProps> = ({
  target,
  recipes,
  currentRecipeId,
  onClose,
  onSelect,
}) => {
  const [search, setSearch] = useState('');
  const [matchMealOnly, setMatchMealOnly] = useState(true);
  const [tradition, setTradition] = useState<'All' | 'South Indian' | 'East Indian' | 'North Indian' | 'West Indian'>('All');

  const filtered = useMemo(() => {
    if (!target) return [];
    const q = search.trim().toLowerCase();
    return recipes.filter((r) => {
      if (matchMealOnly && !r.mealTypes.includes(target.meal)) return false;
      if (tradition !== 'All' && r.tradition !== tradition) return false;
      if (q) {
        return `${r.title} ${r.nativeName} ${r.region} ${r.tradition} ${
          r.isCurry ? 'curry' : ''
        }`
          .toLowerCase()
          .includes(q);
      }
      return true;
    });
  }, [recipes, target, search, matchMealOnly, tradition]);

  if (!target) return null;

  const dayLabel = DAYS.find((d) => d.key === target.day)?.label ?? '';
  const mealLabel = MEAL_TYPES.find((m) => m.key === target.meal)?.label ?? '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#18221D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Choose dish for ${dayLabel} ${mealLabel}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[88dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-[#FAFBF9] border border-[#E2E6E0] shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-[#CFD6CE] mx-auto mt-2.5 shrink-0" />
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#E2E6E0]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#18221D]">
              Choose dish for {dayLabel}
            </h2>
            <div className="text-xs text-[#68736C] mt-0.5">{mealLabel}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish picker"
            className="p-1.5 rounded-md text-[#48544E] hover:bg-[#ECEFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-[#E2E6E0] space-y-2.5 bg-white">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#68736C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Odisha, Andhra, Telangana, Tamil Nadu, North dishes..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAFBF9] border border-[#CFD6CE] rounded-lg text-[#18221D]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#F2F4F1] rounded-md overflow-x-auto no-scrollbar max-w-full">
              {(['All', 'South Indian', 'East Indian', 'North Indian', 'West Indian'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTradition(tab)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tradition === tab
                      ? 'bg-white text-[#18221D] shadow-sm'
                      : 'text-[#48544E] hover:text-[#18221D]'
                  }`}
                >
                  {tab === 'All' ? 'All India' : tab.replace(' Indian', '')}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMatchMealOnly((v) => !v)}
              className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                matchMealOnly
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-white text-[#48544E] border-[#CFD6CE]'
              }`}
            >
              {matchMealOnly ? `${mealLabel} dishes` : 'All meals'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#ECEFE9] px-2">
          {filtered.map((recipe) => {
            const selected = recipe.id === currentRecipeId;
            return (
              <button
                key={recipe.id}
                type="button"
                onClick={() => {
                  onSelect(recipe.id);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3.5 hover:bg-[#F2F4F1] transition-colors flex items-center justify-between gap-4 cursor-pointer rounded-lg my-0.5 ${
                  selected ? 'bg-[#EEF3F0]' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#18221D] truncate">
                    {recipe.title}
                  </div>
                  <div className="text-xs text-[#68736C] mt-0.5 tabular-nums">
                    {recipe.region} · {recipe.prepMinutes + recipe.cookMinutes} min · {recipe.proteinGrams}g protein
                    {recipe.soakHours > 0 ? ` · Soak ${recipe.soakHours}h` : ''}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#14533C] shrink-0">
                  {selected ? 'Selected' : 'Select'}
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-[#48544E]">
              No dishes match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
