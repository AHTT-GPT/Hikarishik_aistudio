import React, { useState } from 'react';
import {
  Bookmark,
  FolderOpen,
  Heart,
  Plus,
  Trash2,
} from 'lucide-react';
import { Recipe, WeeklyPlan } from '../types/mealPlan';
import { RecipeVisual } from './RecipeVisual';

interface FavoritesViewProps {
  savedPlans: WeeklyPlan[];
  activePlanId: string;
  favoriteRecipes: Recipe[];
  isSignedIn: boolean;
  userEmail: string | null;
  syncBusy: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onLoadPlan: (plan: WeeklyPlan) => void;
  onTogglePlanFavorite: (plan: WeeklyPlan) => void;
  onDeletePlan: (plan: WeeklyPlan) => void;
  onOpenSaveModal: () => void;
  onOpenRecipe: (recipeId: string) => void;
  onToggleFavoriteRecipe: (recipeId: string) => void;
  onSharePlanWhatsApp: (plan: WeeklyPlan) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  savedPlans,
  activePlanId,
  favoriteRecipes,
  isSignedIn,
  userEmail,
  syncBusy,
  onSignIn,
  onSignOut,
  onLoadPlan,
  onTogglePlanFavorite,
  onDeletePlan,
  onOpenSaveModal,
  onOpenRecipe,
  onToggleFavoriteRecipe,
  onSharePlanWhatsApp,
}) => {
  const [filterFavoritesOnly, setFilterFavoritesOnly] = useState(false);

  const visiblePlans = filterFavoritesOnly
    ? savedPlans.filter((p) => p.isFavorite)
    : savedPlans;

  return (
    <div className="space-y-10 pt-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E6E0] pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#18221D]">
            Saved weekly plans & favorites
          </h1>
          <p className="text-sm text-[#48544E] mt-2 max-w-[60ch]">
            Reopen your favorite weekly South and North Indian menus anytime, switch household servings, or revisit bookmarked family recipes.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSaveModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          Save Current Week
        </button>
      </div>

      {/* Sync status bar */}
      <div className="rounded-xl border border-[#E2E6E0] bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-[#18221D]">
            {isSignedIn
              ? 'Account sync active'
              : 'Sign in to keep favorites across devices'}
          </div>
          <div className="text-xs text-[#68736C] mt-0.5">
            {isSignedIn
              ? `Signed in as ${userEmail || 'your Google account'}. Saved weekly plans and grocery checklists persist securely in your cloud account.`
              : 'Your plans are saved on this browser right now. Sign in with Google to save and reopen them from any device.'}
          </div>
        </div>
        {isSignedIn ? (
          <button
            type="button"
            onClick={onSignOut}
            className="px-4 py-2 text-xs font-medium bg-white border border-[#CFD6CE] text-[#18221D] rounded-lg hover:border-[#14533C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign Out
          </button>
        ) : (
          <button
            type="button"
            disabled={syncBusy}
            onClick={onSignIn}
            className="px-4 py-2 text-xs font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {syncBusy ? 'Signing in...' : 'Sign in with Google'}
          </button>
        )}
      </div>

      {/* Saved Weekly Plans */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#18221D]">
            Weekly meal plans ({savedPlans.length})
          </h2>

          <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg">
            <button
              type="button"
              onClick={() => setFilterFavoritesOnly(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                !filterFavoritesOnly
                  ? 'bg-white text-[#18221D] shadow-sm'
                  : 'text-[#48544E] hover:text-[#18221D]'
              }`}
            >
              All Saved
            </button>
            <button
              type="button"
              onClick={() => setFilterFavoritesOnly(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filterFavoritesOnly
                  ? 'bg-white text-[#18221D] shadow-sm'
                  : 'text-[#48544E] hover:text-[#18221D]'
              }`}
            >
              Pinned Favorites
            </button>
          </div>
        </div>

        {visiblePlans.length === 0 ? (
          <div className="rounded-xl border border-[#E2E6E0] bg-white p-10 text-center">
            <p className="text-sm text-[#48544E] mb-4">
              {filterFavoritesOnly
                ? 'No pinned favorite plans yet. Pin any saved week with the heart icon.'
                : 'You have not saved a custom weekly plan yet. Save your active menu for quick reuse later.'}
            </p>
            <button
              type="button"
              onClick={onOpenSaveModal}
              className="px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] cursor-pointer"
            >
              Save Current Week
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePlans.map((plan) => {
              const mealCount = Object.values(plan.slots).filter(Boolean).length;
              const isCurrent = plan.id === activePlanId;
              const dateLabel = new Date(plan.updatedAtMs).toLocaleDateString(
                'en-US',
                { month: 'short', day: 'numeric', year: 'numeric' }
              );

              return (
                <article
                  key={plan.id}
                  className={`rounded-xl border p-5 bg-white flex flex-col justify-between gap-5 transition-colors ${
                    isCurrent ? 'border-[#14533C]' : 'border-[#E2E6E0]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs text-[#68736C] tabular-nums">
                        {plan.regionFocus}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {plan.dietaryStyle}
                      </div>
                      <button
                        type="button"
                        onClick={() => onTogglePlanFavorite(plan)}
                        aria-label={
                          plan.isFavorite
                            ? `Unpin ${plan.name} from favorites`
                            : `Pin ${plan.name} to favorites`
                        }
                        className={`p-1 rounded-md transition-colors cursor-pointer ${
                          plan.isFavorite
                            ? 'text-[#B45309]'
                            : 'text-[#8C9690] hover:text-[#18221D]'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={plan.isFavorite ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#18221D] mt-1.5 leading-snug">
                      {plan.name}
                    </h3>

                    <div className="text-xs text-[#48544E] mt-2 tabular-nums">
                      {mealCount} meals · {plan.servings} servings · Updated {dateLabel}
                      {isCurrent && (
                        <span className="text-[#14533C] font-medium ml-2">
                          · Active
                        </span>
                      )}
                    </div>

                    {plan.notes && (
                      <p className="text-xs text-[#68736C] mt-3 leading-relaxed line-clamp-2">
                        {plan.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#F0F2EE] gap-2">
                    <button
                      type="button"
                      onClick={() => onLoadPlan(plan)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14533C] hover:text-[#0E3D2C] cursor-pointer"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      {isCurrent ? 'Open planner' : 'Load into planner'}
                    </button>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSharePlanWhatsApp(plan)}
                        aria-label={`Share ${plan.name} on WhatsApp`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D] hover:text-[#166534] cursor-pointer"
                      >
                        WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePlan(plan)}
                        aria-label={`Delete ${plan.name}`}
                        className="inline-flex items-center gap-1 text-xs text-[#68736C] hover:text-[#991B1B] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bookmarked Traditional Recipes */}
      <section className="space-y-5">
        <div className="border-b border-[#E2E6E0] pb-3">
          <h2 className="font-display text-2xl font-semibold text-[#18221D]">
            Saved traditional recipes ({favoriteRecipes.length})
          </h2>
        </div>

        {favoriteRecipes.length === 0 ? (
          <p className="text-sm text-[#48544E]">
            Bookmark individual dishes from the Recipes archive to keep them close at hand.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favoriteRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="rounded-xl border border-[#E2E6E0] bg-white overflow-hidden flex items-center gap-4 pr-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenRecipe(recipe.id)}
                  className="w-24 shrink-0 cursor-pointer"
                >
                  <RecipeVisual recipe={recipe} aspectClass="aspect-square" compact />
                </button>
                <div className="flex-1 min-w-0 py-3">
                  <button
                    type="button"
                    onClick={() => onOpenRecipe(recipe.id)}
                    className="text-left cursor-pointer block w-full"
                  >
                    <div className="text-sm font-semibold text-[#18221D] truncate hover:text-[#14533C]">
                      {recipe.title}
                    </div>
                    <div className="text-xs text-[#68736C] mt-0.5 tabular-nums">
                      {recipe.region} · {recipe.prepMinutes + recipe.cookMinutes} min
                    </div>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavoriteRecipe(recipe.id)}
                  aria-label={`Remove ${recipe.title} from saved`}
                  className="p-1.5 text-[#14533C] hover:text-[#991B1B] cursor-pointer"
                >
                  <Bookmark className="w-4 h-4" fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
