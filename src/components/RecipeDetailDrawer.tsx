import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Clock,
  Heart,
  Pause,
  Play,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { formatQuantity } from '../lib/grocery';
import { getHealthTone, getRecipeNutrition } from '../lib/nutrition';
import {
  DAYS,
  DayKey,
  MEAL_TYPES,
  MealType,
  Recipe,
} from '../types/mealPlan';
import { NutritionPanel } from './NutritionPanel';
import { RecipeCommentsSection } from './RecipeCommentsSection';
import { RecipeVisual } from './RecipeVisual';
import { ShareRecipeBar } from './ShareRecipeBar';

interface RecipeDetailDrawerProps {
  recipe: Recipe | null;
  defaultServings: number;
  isFavorite: boolean;
  isLiked: boolean;
  likeCount: number;
  isSignedIn: boolean;
  currentUserId: string | null;
  currentUserName: string | null;
  onClose: () => void;
  onToggleFavorite: (recipeId: string) => void;
  onToggleLike: (recipeId: string) => void;
  onAssignToPlan: (recipeId: string, day: DayKey, meal: MealType) => void;
  onSignIn: () => void;
  onCommentCountChange: (recipeId: string, delta: number) => void;
  onNotify: (msg: string) => void;
}

const SPICE_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Mild spice',
  2: 'Medium spice',
  3: 'Fiery spice',
};

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const RecipeDetailDrawer: React.FC<RecipeDetailDrawerProps> = ({
  recipe,
  defaultServings,
  isFavorite,
  isLiked,
  likeCount,
  isSignedIn,
  currentUserId,
  currentUserName,
  onClose,
  onToggleFavorite,
  onToggleLike,
  onAssignToPlan,
  onSignIn,
  onCommentCountChange,
  onNotify,
}) => {
  const [servings, setServings] = useState(defaultServings);
  const [checkedIngs, setCheckedIngs] = useState<Record<string, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [activeTimerStep, setActiveTimerStep] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const [targetDay, setTargetDay] = useState<DayKey>('mon');
  const [targetMeal, setTargetMeal] = useState<MealType>('breakfast');
  const [assignedFeedback, setAssignedFeedback] = useState(false);

  useEffect(() => {
    if (!recipe) return;
    setServings(defaultServings);
    setCheckedIngs({});
    setCompletedSteps({});
    setActiveTimerStep(null);
    setRemainingSeconds(0);
    setTimerRunning(false);
    setTargetMeal(recipe.mealTypes[0] ?? 'lunch');
    setAssignedFeedback(false);
  }, [recipe, defaultServings]);

  useEffect(() => {
    if (!timerRunning || remainingSeconds <= 0) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, remainingSeconds]);

  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const scale = servings / recipe.baseServings;
  const nutrition = getRecipeNutrition(recipe);
  const healthTone = getHealthTone(nutrition.healthLevel);

  const handleStartStepTimer = (idx: number, durationMinutes: number) => {
    if (activeTimerStep === idx) {
      if (remainingSeconds === 0) {
        setRemainingSeconds(durationMinutes * 60);
        setTimerRunning(true);
      } else {
        setTimerRunning((r) => !r);
      }
      return;
    }
    setActiveTimerStep(idx);
    setRemainingSeconds(durationMinutes * 60);
    setTimerRunning(true);
  };

  const handleResetStepTimer = (durationMinutes: number) => {
    setTimerRunning(false);
    setRemainingSeconds(durationMinutes * 60);
  };

  const handleAdd = () => {
    onAssignToPlan(recipe.id, targetDay, targetMeal);
    setAssignedFeedback(true);
    window.setTimeout(() => setAssignedFeedback(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#18221D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={recipe.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-[100dvh] bg-[#FAFBF9] overflow-y-auto shadow-2xl border-l border-[#E2E6E0] pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer sticky top actions */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-3 pt-safe bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#E2E6E0]">
          <div className="text-xs text-[#48544E] truncate">
            {recipe.region} <span aria-hidden="true">·</span> {recipe.nativeName}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLike(recipe.id)}
              aria-label={isLiked ? 'Unlike dish' : 'Like dish'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                isLiked
                  ? 'border-[#C2410C] bg-[#FFF7ED] text-[#C2410C]'
                  : 'border-[#CFD6CE] bg-white text-[#18221D] hover:border-[#C2410C] hover:text-[#C2410C]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" fill={isLiked ? 'currentColor' : 'none'} />
              <span className="tabular-nums">{likeCount}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#14533C] bg-[#14533C] text-white'
                  : 'border-[#CFD6CE] bg-white text-[#18221D] hover:border-[#14533C]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
              {isFavorite ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close recipe"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#48544E] hover:bg-[#ECEFE9] hover:text-[#18221D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <RecipeVisual recipe={recipe} aspectClass="aspect-[16/9]" />

        <div className="p-6 sm:p-8 space-y-8">
          {/* Header prose */}
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#18221D] leading-tight">
              {recipe.title}
            </h2>
            <p className="text-xs text-[#68736C] mt-2 tabular-nums">
              {SPICE_LABELS[recipe.spiceLevel]}
              <span className="mx-2" aria-hidden="true">·</span>
              {recipe.dietaryStyle}
              <span className="mx-2" aria-hidden="true">·</span>
              Prep {recipe.prepMinutes}m
              <span className="mx-2" aria-hidden="true">·</span>
              Cook {recipe.cookMinutes}m
              {recipe.soakHours > 0 && (
                <>
                  <span className="mx-2" aria-hidden="true">·</span>
                  Soak {recipe.soakHours}h
                </>
              )}
              <span className="mx-2" aria-hidden="true">·</span>
              {nutrition.calories} kcal
              <span className="mx-2" aria-hidden="true">·</span>
              <span className={`font-medium ${healthTone.text}`}>
                {nutrition.healthLevel} ({nutrition.healthScore}/100)
              </span>
            </p>
            <p className="text-[15px] text-[#35403B] leading-relaxed mt-4">
              {recipe.summary}
            </p>
            <p className="text-sm text-[#48544E] leading-relaxed mt-3 italic">
              {recipe.heritageNote}
            </p>
          </div>

          <ShareRecipeBar recipe={recipe} servings={servings} onNotify={onNotify} />

          <NutritionPanel recipe={recipe} />

          {recipe.prepAlert && (
            <div className="rounded-lg border border-[#E5D5B5] bg-[#FCF8EE] px-4 py-3 text-sm text-[#6B470D]">
              <span className="font-semibold">Advance prep: </span>
              {recipe.prepAlert}
            </div>
          )}

          {/* Add directly to Weekly Plan */}
          <div className="rounded-lg border border-[#E2E6E0] bg-white p-4">
            <div className="text-xs font-medium text-[#48544E] mb-3">
              Add this dish to your weekly plan
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={targetDay}
                onChange={(e) => setTargetDay(e.target.value as DayKey)}
                aria-label="Choose day"
                className="px-3 py-2 text-sm bg-[#FAFBF9] border border-[#D4DAD2] rounded-lg text-[#18221D]"
              >
                {DAYS.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.label}
                  </option>
                ))}
              </select>
              <select
                value={targetMeal}
                onChange={(e) => setTargetMeal(e.target.value as MealType)}
                aria-label="Choose meal"
                className="px-3 py-2 text-sm bg-[#FAFBF9] border border-[#D4DAD2] rounded-lg text-[#18221D]"
              >
                {MEAL_TYPES.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors cursor-pointer"
              >
                {assignedFeedback ? (
                  <>
                    <Check className="w-4 h-4" /> Added to plan
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" /> Add to Plan
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Ingredients section with live serving scaler */}
          <section>
            <div className="flex items-center justify-between border-b border-[#E2E6E0] pb-3 mb-4">
              <h3 className="font-display text-xl font-semibold text-[#18221D]">
                Ingredients
              </h3>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-[#48544E] text-xs">Servings</span>
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  className="w-8 h-8 rounded-md border border-[#CFD6CE] bg-white text-[#18221D] hover:bg-[#F2F4F1] cursor-pointer"
                  aria-label="Decrease servings"
                >
                  −
                </button>
                <span className="w-6 text-center font-mono tabular-nums font-medium">
                  {servings}
                </span>
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.min(12, s + 1))}
                  className="w-8 h-8 rounded-md border border-[#CFD6CE] bg-white text-[#18221D] hover:bg-[#F2F4F1] cursor-pointer"
                  aria-label="Increase servings"
                >
                  +
                </button>
              </div>
            </div>

            <ul className="divide-y divide-[#ECEFE9]">
              {recipe.ingredients.map((ing) => {
                const checked = Boolean(checkedIngs[ing.name]);
                return (
                  <li key={ing.name} className="py-2.5 flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedIngs((prev) => ({
                          ...prev,
                          [ing.name]: !prev[ing.name],
                        }))
                      }
                      aria-label={`Mark ${ing.name}`}
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#14533C] border-[#14533C] text-white'
                          : 'border-[#BFC8BE] bg-white hover:border-[#14533C]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </button>
                    <div
                      className={`flex-1 flex flex-wrap justify-between gap-2 text-sm ${
                        checked ? 'line-through text-[#7A847E]' : 'text-[#18221D]'
                      }`}
                    >
                      <span>
                        {ing.name}
                        {ing.prepNote && (
                          <span className="text-xs text-[#68736C] ml-1.5">
                            — {ing.prepNote}
                          </span>
                        )}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#48544E] shrink-0">
                        {formatQuantity(ing.quantity * scale, ing.unit)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Step-by-step instructions with interactive timers */}
          <section>
            <div className="border-b border-[#E2E6E0] pb-3 mb-5">
              <h3 className="font-display text-xl font-semibold text-[#18221D]">
                Step-by-step cooking instructions
              </h3>
            </div>

            <ol className="space-y-5">
              {recipe.steps.map((step, idx) => {
                const done = Boolean(completedSteps[idx]);
                const isTimerHere = activeTimerStep === idx;
                return (
                  <li
                    key={step.title}
                    className={`rounded-lg border p-4 transition-colors ${
                      done
                        ? 'border-[#E2E6E0] bg-[#F2F4F1]/60'
                        : 'border-[#E2E6E0] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setCompletedSteps((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="flex items-start gap-3 text-left cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-full text-xs font-mono tabular-nums font-medium flex items-center justify-center shrink-0 transition-colors ${
                            done
                              ? 'bg-[#14533C] text-white'
                              : 'bg-[#ECEFE9] text-[#18221D]'
                          }`}
                        >
                          {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                        </span>
                        <span
                          className={`font-medium text-[15px] ${
                            done ? 'line-through text-[#68736C]' : 'text-[#18221D]'
                          }`}
                        >
                          {step.title}
                        </span>
                      </button>

                      {step.durationMinutes && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleStartStepTimer(idx, step.durationMinutes!)
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors cursor-pointer ${
                              isTimerHere && timerRunning
                                ? 'bg-[#14533C] text-white border-[#14533C]'
                                : 'bg-[#FAFBF9] text-[#18221D] border-[#CFD6CE] hover:border-[#14533C]'
                            }`}
                          >
                            {isTimerHere && timerRunning ? (
                              <Pause className="w-3 h-3" />
                            ) : isTimerHere ? (
                              <Play className="w-3 h-3" />
                            ) : (
                              <Clock className="w-3 h-3" />
                            )}
                            {isTimerHere
                              ? formatTimer(remainingSeconds)
                              : `${step.durationMinutes}:00`}
                          </button>
                          {isTimerHere && (
                            <button
                              type="button"
                              aria-label="Reset timer"
                              onClick={() =>
                                handleResetStepTimer(step.durationMinutes!)
                              }
                              className="p-1 text-[#68736C] hover:text-[#18221D] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <p
                      className={`text-sm leading-relaxed mt-2.5 pl-9 ${
                        done ? 'text-[#68736C]' : 'text-[#35403B]'
                      }`}
                    >
                      {step.instruction}
                    </p>

                    {step.tip && (
                      <p className="text-xs text-[#48544E] mt-2 pl-9">
                        <span className="font-semibold text-[#18221D]">
                          Kitchen note:{' '}
                        </span>
                        {step.tip}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Traditional pairings */}
          <section className="border-t border-[#E2E6E0] pt-5">
            <div className="text-xs font-medium text-[#68736C] mb-1.5">
              Traditional pairings
            </div>
            <div className="text-sm text-[#18221D]">
              {recipe.pairings.join(' · ')}
            </div>
          </section>

          <RecipeCommentsSection
            recipeId={recipe.id}
            recipeTitle={recipe.title}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            isSignedIn={isSignedIn}
            onSignIn={onSignIn}
            onCommentCountChange={onCommentCountChange}
            onNotify={onNotify}
          />
        </div>
      </div>
    </div>
  );
};
