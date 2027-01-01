import React from 'react';
import { getHealthTone, getRecipeNutrition } from '../lib/nutrition';
import { Recipe } from '../types/mealPlan';

interface NutritionPanelProps {
  recipe: Recipe;
}

export const NutritionPanel: React.FC<NutritionPanelProps> = ({ recipe }) => {
  const n = getRecipeNutrition(recipe);
  const tone = getHealthTone(n.healthLevel);

  return (
    <section className="rounded-lg border border-[#E2E6E0] bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F0F2EE] pb-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#18221D]">
            Health level & nutrition
          </h3>
          <p className="text-xs text-[#68736C] mt-0.5">
            Estimated per serving · {n.highlights.join(' · ')}
          </p>
        </div>
        <div className="text-right">
          <div className={`text-sm font-semibold ${tone.text}`}>
            {n.healthLevel}
          </div>
          <div className="font-mono text-xs tabular-nums text-[#68736C]">
            Score {n.healthScore} / 100
          </div>
        </div>
      </div>

      {/* Linear health score gauge */}
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded-full bg-[#ECEFE9] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${tone.bar}`}
            style={{ width: `${n.healthScore}%` }}
          />
        </div>
        <p className="text-xs text-[#48544E] leading-relaxed">{n.healthSummary}</p>
      </div>

      {/* Macro grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-1">
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Calories</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.calories}
          </div>
          <div className="text-[10px] text-[#7A847E]">kcal</div>
        </div>
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Protein</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.protein}g
          </div>
          <div className="text-[10px] text-[#7A847E]">per serv</div>
        </div>
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Carbs</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.carbs}g
          </div>
          <div className="text-[10px] text-[#7A847E]">energy</div>
        </div>
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Fat</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.fat}g
          </div>
          <div className="text-[10px] text-[#7A847E]">total</div>
        </div>
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Fiber</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.fiber}g
          </div>
          <div className="text-[10px] text-[#7A847E]">dietary</div>
        </div>
        <div className="rounded-md bg-[#FAFBF9] border border-[#ECEFE9] px-3 py-2">
          <div className="text-[11px] text-[#68736C]">Sodium</div>
          <div className="font-mono text-sm font-semibold text-[#18221D] tabular-nums mt-0.5">
            {n.sodiumMg}
          </div>
          <div className="text-[10px] text-[#7A847E]">mg</div>
        </div>
      </div>

      <div className="text-[11px] text-[#68736C] tabular-nums pt-1 border-t border-[#F0F2EE]">
        Micronutrients approx. per serving: Iron {n.ironDvPercent}% DV · Calcium {n.calciumDvPercent}% DV
      </div>
    </section>
  );
};
