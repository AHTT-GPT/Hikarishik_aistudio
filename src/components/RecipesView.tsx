import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, Heart, MessageSquare, Search } from 'lucide-react';
import { getHealthTone, getRecipeNutrition } from '../lib/nutrition';
import {
  CuisineTradition,
  CulinaryRegion,
  FEATURED_STATES,
  HealthLevel,
  MealType,
  Recipe,
  RecipeStats,
} from '../types/mealPlan';
import { RecipeVisual } from './RecipeVisual';

interface RecipesViewProps {
  recipes: Recipe[];
  favoriteRecipeIds: Set<string>;
  likedRecipeIds: Set<string>;
  recipeStats: Record<string, RecipeStats>;
  initialRegionFilter?: 'All' | CulinaryRegion;
  onConsumeInitialRegion?: () => void;
  onOpenRecipe: (recipeId: string) => void;
  onToggleFavoriteRecipe: (recipeId: string) => void;
  onToggleLikeRecipe: (recipeId: string) => void;
}

const TRADITION_TABS: ('All' | CuisineTradition)[] = [
  'All',
  'South Indian',
  'East Indian',
  'North Indian',
  'West Indian',
];

type MealOrCurryFilter = 'all' | MealType | 'curries';

const MEAL_FILTERS: { key: MealOrCurryFilter; label: string }[] = [
  { key: 'all', label: 'All dishes' },
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'dinner', label: 'Dinner' },
  { key: 'curries', label: 'Curries' },
];

const SPICE_TEXT: Record<1 | 2 | 3, string> = {
  1: 'Mild',
  2: 'Medium',
  3: 'Fiery',
};

export const RecipesView: React.FC<RecipesViewProps> = ({
  recipes,
  favoriteRecipeIds,
  likedRecipeIds,
  recipeStats,
  initialRegionFilter,
  onConsumeInitialRegion,
  onOpenRecipe,
  onToggleFavoriteRecipe,
  onToggleLikeRecipe,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [traditionFilter, setTraditionFilter] = useState<'All' | CuisineTradition>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | CulinaryRegion>(
    initialRegionFilter ?? 'All'
  );
  const [mealFilter, setMealFilter] = useState<MealOrCurryFilter>('all');
  const [healthFilter, setHealthFilter] = useState<'All' | HealthLevel>('All');
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    if (initialRegionFilter && initialRegionFilter !== 'All') {
      setTraditionFilter('All');
      setRegionFilter(initialRegionFilter);
      onConsumeInitialRegion?.();
    }
  }, [initialRegionFilter, onConsumeInitialRegion]);

  const regionOptions = useMemo(() => {
    const pool =
      traditionFilter === 'All'
        ? recipes
        : recipes.filter((r) => r.tradition === traditionFilter);
    return Array.from(new Set(pool.map((r) => r.region))).sort();
  }, [recipes, traditionFilter]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recipes.filter((r) => {
      if (traditionFilter !== 'All' && r.tradition !== traditionFilter) return false;
      if (regionFilter !== 'All' && r.region !== regionFilter) return false;
      if (mealFilter === 'curries' && !r.isCurry) return false;
      if (
        mealFilter !== 'all' &&
        mealFilter !== 'curries' &&
        !r.mealTypes.includes(mealFilter)
      ) {
        return false;
      }
      if (healthFilter !== 'All' && getRecipeNutrition(r).healthLevel !== healthFilter) {
        return false;
      }
      if (savedOnly && !favoriteRecipeIds.has(r.id)) return false;
      if (q) {
        const hay = `${r.title} ${r.nativeName} ${r.tradition} ${r.region} ${r.summary} ${
          r.isCurry ? 'curry gravy masala dal pulusu' : ''
        } ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [recipes, traditionFilter, regionFilter, mealFilter, healthFilter, savedOnly, searchQuery, favoriteRecipeIds]);

  const handleTraditionChange = (next: 'All' | CuisineTradition) => {
    setTraditionFilter(next);
    setRegionFilter('All');
  };

  const handleFeaturedState = (state: CulinaryRegion) => {
    setTraditionFilter('All');
    setRegionFilter((prev) => (prev === state ? 'All' : state));
  };

  return (
    <div className="space-y-7 pt-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E6E0] pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#18221D]">
            All-India recipe collection
          </h1>
          <p className="text-sm text-[#48544E] mt-2 max-w-[66ch]">
            {recipes.length} authentic Indian dishes across {new Set(recipes.map((r) => r.region)).size} states & regions—spotlighted collections from Odisha, Andhra Pradesh, Telangana, and Tamil Nadu alongside North, West, and East India.
          </p>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#68736C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search states, dishes, curries..."
            aria-label="Search recipes"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] placeholder:text-[#7A847E] focus:border-[#14533C]"
          />
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="space-y-3">
        {/* Quick featured state buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#68736C] mr-1">Featured states:</span>
          {FEATURED_STATES.map((state) => {
            const count = recipes.filter((r) => r.region === state).length;
            const active = regionFilter === state;
            return (
              <button
                key={state}
                type="button"
                onClick={() => handleFeaturedState(state)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14533C] text-white border-[#14533C]'
                    : 'bg-white text-[#18221D] border-[#CFD6CE] hover:border-[#14533C]'
                }`}
              >
                {state} <span className="tabular-nums opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg overflow-x-auto no-scrollbar">
            {TRADITION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTraditionChange(tab)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  traditionFilter === tab
                    ? 'bg-white text-[#18221D] shadow-sm'
                    : 'text-[#48544E] hover:text-[#18221D]'
                }`}
              >
                {tab === 'All' ? 'All India' : tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by state or region"
              value={regionFilter}
              onChange={(e) =>
                setRegionFilter(e.target.value as 'All' | CulinaryRegion)
              }
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] cursor-pointer"
            >
              <option value="All">All states ({regionOptions.length})</option>
              {regionOptions.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by health level"
              value={healthFilter}
              onChange={(e) => setHealthFilter(e.target.value as 'All' | HealthLevel)}
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] cursor-pointer"
            >
              <option value="All">All health levels</option>
              <option value="Excellent">Health: Excellent</option>
              <option value="Balanced">Health: Balanced</option>
              <option value="Indulgent">Health: Indulgent</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedOnly
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-white text-[#48544E] border-[#CFD6CE] hover:border-[#14533C]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={savedOnly ? 'currentColor' : 'none'} />
              Saved only
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg overflow-x-auto no-scrollbar max-w-full">
            {MEAL_FILTERS.map((meal) => (
              <button
                key={meal.key}
                type="button"
                onClick={() => setMealFilter(meal.key)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mealFilter === meal.key
                    ? 'bg-white text-[#18221D] shadow-sm'
                    : 'text-[#48544E] hover:text-[#18221D]'
                }`}
              >
                {meal.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#68736C] tabular-nums">
            Showing {filtered.length} of {recipes.length} recipes
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E2E6E0] bg-white p-12 text-center">
          <p className="text-sm text-[#48544E] mb-4">
            No Indian recipes match your current search and filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setTraditionFilter('All');
              setRegionFilter('All');
              setMealFilter('all');
              setHealthFilter('All');
              setSavedOnly(false);
            }}
            className="px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((recipe) => {
            const isSaved = favoriteRecipeIds.has(recipe.id);
            const isLiked = likedRecipeIds.has(recipe.id);
            const stat = recipeStats[recipe.id];
            const likeCount = stat?.likeCount ?? (isLiked ? 1 : 0);
            const commentCount = stat?.commentCount ?? 0;
            const nutrition = getRecipeNutrition(recipe);
            const tone = getHealthTone(nutrition.healthLevel);

            return (
              <article
                key={recipe.id}
                className="group rounded-xl border border-[#E2E6E0] bg-white overflow-hidden flex flex-col hover:border-[#BFC8BE] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenRecipe(recipe.id)}
                  className="text-left cursor-pointer block"
                >
                  <RecipeVisual recipe={recipe} aspectClass="aspect-[4/3]" />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#68736C] tabular-nums">
                      {recipe.region}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {recipe.prepMinutes + recipe.cookMinutes} min
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {SPICE_TEXT[recipe.spiceLevel]}
                      {recipe.isCurry && (
                        <>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          Curry
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe.id)}
                      className="text-left cursor-pointer"
                    >
                      <h2 className="font-display text-xl font-semibold text-[#18221D] mt-1.5 group-hover:text-[#14533C] transition-colors leading-snug">
                        {recipe.title}
                      </h2>
                    </button>
                    <p className="text-sm text-[#48544E] mt-2 leading-relaxed line-clamp-2">
                      {recipe.summary}
                    </p>
                    <div className="text-xs text-[#68736C] mt-3 tabular-nums">
                      <span className={`font-medium ${tone.text}`}>
                        {nutrition.healthLevel}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {nutrition.calories} kcal
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {nutrition.protein}g protein
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {nutrition.fiber}g fiber
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#F0F2EE] gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe.id)}
                      className="text-xs font-medium text-[#14533C] hover:text-[#0E3D2C] cursor-pointer"
                    >
                      Recipe, share & notes
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleLikeRecipe(recipe.id)}
                        aria-label={isLiked ? `Unlike ${recipe.title}` : `Like ${recipe.title}`}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                          isLiked
                            ? 'text-[#C2410C] bg-[#FFF7ED]'
                            : 'text-[#68736C] hover:text-[#C2410C]'
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5" fill={isLiked ? 'currentColor' : 'none'} />
                        <span className="tabular-nums">{likeCount}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe.id)}
                        aria-label={`View comments for ${recipe.title}`}
                        className="inline-flex items-center gap-1 px-1.5 py-1 rounded-md text-xs text-[#68736C] hover:text-[#18221D] cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="tabular-nums">{commentCount}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteRecipe(recipe.id)}
                        aria-label={isSaved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
                        className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                          isSaved
                            ? 'text-[#14533C]'
                            : 'text-[#7A847E] hover:text-[#18221D]'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
