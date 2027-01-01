import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChefHat,
  Heart,
  Share2,
  ShoppingBasket,
} from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/recipes';
import {
  AppView,
  CulinaryRegion,
  FEATURED_STATES,
  Recipe,
} from '../types/mealPlan';

interface HomeViewProps {
  recipes: Recipe[];
  favoritesCount: number;
  plannedMealCount: number;
  onNavigate: (view: AppView) => void;
  onExploreState: (state: CulinaryRegion) => void;
  onOpenWhatsAppShare: () => void;
}

const STATE_SHOWCASE_META: Record<
  CulinaryRegion,
  { image: string; tagline: string }
> = {
  Odisha: {
    image: '/src/assets/images/dish_odisha_dalma_1798829334611.jpg',
    tagline: 'Dalma, pakhala bhata, santula & temple-style curries',
  },
  'Andhra Pradesh': {
    image: '/src/assets/images/dish_andhra_pulusu_1798829334317.jpg',
    tagline: 'Gongura pulusu, tomato pappu, pesarattu & punugulu',
  },
  Telangana: {
    image: '/src/assets/images/dish_telangana_sarva_pindi_1798829334196.jpg',
    tagline: 'Sarva pindi, baghara baingan, jonna rotte & pachi pulusu',
  },
  'Tamil Nadu': {
    image: '/src/assets/images/dish_tamil_chettinad_feast_1798829333722.jpg',
    tagline: 'Kothu parotta, rava dosa, arisi paruppu & Chettinad feasts',
  },
  Kerala: { image: '', tagline: '' },
  Karnataka: { image: '', tagline: '' },
  'West Bengal': { image: '', tagline: '' },
  'Bihar & Jharkhand': { image: '', tagline: '' },
  'Assam & Northeast': { image: '', tagline: '' },
  'Punjab & Haryana': { image: '', tagline: '' },
  'Uttar Pradesh': { image: '', tagline: '' },
  'Kashmir & Himachal': { image: '', tagline: '' },
  'Madhya Pradesh': { image: '', tagline: '' },
  Rajasthan: { image: '', tagline: '' },
  Gujarat: { image: '', tagline: '' },
  Maharashtra: { image: '', tagline: '' },
  Goa: { image: '', tagline: '' },
};

export const HomeView: React.FC<HomeViewProps> = ({
  recipes,
  favoritesCount,
  plannedMealCount,
  onNavigate,
  onExploreState,
  onOpenWhatsAppShare,
}) => {
  const [heroFailed, setHeroFailed] = useState(false);
  const [failedStateImgs, setFailedStateImgs] = useState<Record<string, boolean>>({});
  const stateCount = new Set(recipes.map((r) => r.region)).size;

  const features = [
    {
      icon: CalendarDays,
      title: 'Weekly Meal Planner',
      description:
        'Organize Monday to Sunday across breakfast, lunch, and dinner. Load ready-made regional templates, shuffle a balanced week, or swap any meal in one tap.',
      cta: 'Open planner',
      action: () => onNavigate('planner'),
    },
    {
      icon: BookOpen,
      title: 'All-India Recipe Library',
      description:
        `Browse ${recipes.length} traditional dishes across ${stateCount} Indian states—with Odisha, Andhra Pradesh, Telangana, and Tamil Nadu collections, scaled ingredients, and step timers.`,
      cta: 'Browse recipes',
      action: () => onNavigate('recipes'),
    },
    {
      icon: ShoppingBasket,
      title: 'Scaled Grocery Lists',
      description:
        'Every planned meal automatically consolidates ingredients by aisle and scales quantities for 1 to 12 household members. Check items off, print, or copy in seconds.',
      cta: 'View grocery list',
      action: () => onNavigate('grocery'),
    },
    {
      icon: Activity,
      title: 'Health Level & Nutrition',
      description:
        'See estimated calories, protein, carbs, fat, fiber, sodium, iron, calcium, and an overall health rating (Excellent, Balanced, or Indulgent) on every dish and weekly plan.',
      cta: 'Explore nutrition',
      action: () => onNavigate('recipes'),
    },
    {
      icon: Share2,
      title: 'Social & WhatsApp Sharing',
      description:
        'Share individual recipes to WhatsApp, Facebook, Instagram, LinkedIn, and X. Export your entire weekly menu to WhatsApp with dish details, quantities, and number of persons.',
      cta: 'Share weekly menu',
      action: onOpenWhatsAppShare,
    },
    {
      icon: Heart,
      title: 'Favorites, Likes & Comments',
      description:
        'Pin your favorite weekly plans, bookmark go-to dishes, like recipes, and share star-rated cooking notes with family and friends—synced securely with Google sign-in.',
      cta: favoritesCount > 0 ? `Open favorites (${favoritesCount})` : 'Open favorites',
      action: () => onNavigate('favorites'),
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Pick your weekly menu',
      detail:
        'Choose from curated templates like Odisha Heritage Week or Andhra & Telangana Spice Week, or build your own 21-meal plan.',
    },
    {
      num: '02',
      title: 'Check nutrition & prep tasks',
      detail:
        'Review daily average calories, protein, health scores, and overnight soaking or fermentation reminders before you cook.',
    },
    {
      num: '03',
      title: 'Shop, save, or share on WhatsApp',
      detail:
        'Scale groceries for your exact household size, save the week to Favorites, and send the complete menu straight to WhatsApp.',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pt-2">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="text-xs font-medium text-[#14533C] tracking-wide mb-3">
            Millennials · Indian meal planning
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#18221D] leading-[1.1] tracking-tight">
            Traditional Indian meals, planned for the whole week.
          </h1>
          <p className="text-[15px] text-[#48544E] leading-relaxed mt-4 max-w-[46ch]">
            Plan authentic breakfasts, lunches, dinners, and curries from Odisha, Andhra Pradesh, Telangana, Tamil Nadu, and every Indian state—complete with health ratings, scaled grocery lists, community comments, and one-tap WhatsApp sharing.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mt-7">
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              Open Weekly Planner
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recipes')}
              className="inline-flex items-center justify-center min-h-[44px] text-sm font-medium text-[#18221D] underline underline-offset-4 decoration-[#BFC8BE] hover:decoration-[#14533C] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore {recipes.length} recipes
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          {!heroFailed ? (
            <div className="relative h-60 sm:h-80 lg:h-full lg:min-h-[360px] rounded-xl overflow-hidden bg-[#ECEFE9]">
              <img
                src={HERO_IMAGE_URL}
                alt="Traditional Indian meal spread featuring rice, sambar, curries, chutney, and regional dishes"
                referrerPolicy="no-referrer"
                onError={() => setHeroFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-60 sm:h-80 lg:h-full lg:min-h-[360px] rounded-xl bg-[#EEF3F0] flex items-center justify-center p-8 text-center">
              <div>
                <ChefHat className="w-10 h-10 text-[#14533C] mx-auto mb-3" />
                <div className="font-display text-2xl text-[#18221D]">
                  Millennials Kitchen
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Full-width 4-column summary strip */}
      <section
        aria-label="App highlights"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E6E0] divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6E0]"
      >
        <div className="py-4 pr-4">
          <div className="text-xs text-[#68736C]">Traditional dishes</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {recipes.length}
          </div>
        </div>
        <div className="py-4 pl-4 lg:px-6 border-l border-[#E2E6E0] lg:border-l-0">
          <div className="text-xs text-[#68736C]">States & regions</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {stateCount}
          </div>
        </div>
        <div className="py-4 pr-4 lg:px-6">
          <div className="text-xs text-[#68736C]">Meals planned now</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            {plannedMealCount}
            <span className="text-sm text-[#68736C] font-normal"> / 21</span>
          </div>
        </div>
        <div className="py-4 pl-4 lg:pl-6 border-l border-[#E2E6E0] lg:border-l-0">
          <div className="text-xs text-[#68736C]">Share platforms</div>
          <div className="font-mono text-2xl font-medium text-[#18221D] tabular-nums mt-1">
            5
            <span className="text-xs text-[#68736C] font-normal ml-1.5">
              WA · FB · IG · IN · X
            </span>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="space-y-6">
        <div className="border-b border-[#E2E6E0] pb-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18221D]">
            Everything inside Millennials
          </h2>
          <p className="text-sm text-[#48544E] mt-1.5 max-w-[62ch]">
            Designed for desktop, Android, and iOS so you can plan meals on the sofa, check off groceries in the market, and share menus with family.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.title}
                className="rounded-xl border border-[#E2E6E0] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#BFC8BE] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#EEF3F0] text-[#14533C] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#18221D]">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#48544E] leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={feat.action}
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium text-[#14533C] hover:text-[#0E3D2C] self-start cursor-pointer"
                >
                  {feat.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Spotlighted Regional Collections */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2E6E0] pb-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18221D]">
              Featured state kitchens
            </h2>
            <p className="text-sm text-[#48544E] mt-1.5">
              Tap any state to jump straight into its traditional recipes, curries, and nutrition details.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('recipes')}
            className="text-sm font-medium text-[#14533C] hover:text-[#0E3D2C] whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            View all {stateCount} states
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_STATES.map((state) => {
            const count = recipes.filter((r) => r.region === state).length;
            const meta = STATE_SHOWCASE_META[state];
            const imgBroken = Boolean(failedStateImgs[state]);
            return (
              <button
                key={state}
                type="button"
                onClick={() => onExploreState(state)}
                className="group text-left rounded-xl border border-[#E2E6E0] bg-white overflow-hidden hover:border-[#14533C] transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-[#ECEFE9] overflow-hidden">
                  {!imgBroken && meta.image ? (
                    <img
                      src={meta.image}
                      alt={`${state} traditional Indian dish`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedStateImgs((prev) => ({ ...prev, [state]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#EEF3F0]">
                      <ChefHat className="w-8 h-8 text-[#14533C]/60" />
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-xs text-[#68736C] tabular-nums">
                      {count} recipes
                    </div>
                    <div className="font-display text-lg font-semibold text-[#18221D] mt-0.5 group-hover:text-[#14533C] transition-colors">
                      {state}
                    </div>
                    <p className="text-xs text-[#48544E] mt-1 leading-relaxed">
                      {meta.tagline}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-xl border border-[#E2E6E0] bg-white p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#ECEFE9] pb-4">
          <h2 className="font-display text-2xl font-semibold text-[#18221D]">
            How it works in three steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="space-y-2">
              <div className="font-mono text-xs font-medium text-[#14533C] tabular-nums">
                {step.num}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18221D]">
                {step.title}
              </h3>
              <p className="text-sm text-[#48544E] leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors cursor-pointer"
          >
            Start Planning Your Week
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('grocery')}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-medium border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] rounded-lg hover:border-[#14533C] transition-colors cursor-pointer"
          >
            Preview Grocery List
          </button>
        </div>
      </section>
    </div>
  );
};
