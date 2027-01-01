import React from 'react';
import {
  BookOpen,
  CalendarDays,
  Heart,
  Home,
  ShoppingBasket,
} from 'lucide-react';
import { AppView } from '../types/mealPlan';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onSavePlan: () => void;
  favoritesCount: number;
}

const NAV_ITEMS: {
  key: AppView;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string; fill?: string }>;
}[] = [
  { key: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
  { key: 'planner', label: 'Weekly Plan', mobileLabel: 'Plan', icon: CalendarDays },
  { key: 'recipes', label: 'Recipes', mobileLabel: 'Recipes', icon: BookOpen },
  { key: 'grocery', label: 'Grocery List', mobileLabel: 'Grocery', icon: ShoppingBasket },
  { key: 'favorites', label: 'Favorites', mobileLabel: 'Saved', icon: Heart },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onSelectView,
  onSavePlan,
  favoritesCount,
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#E2E6E0] pt-safe">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => onSelectView('home')}
            className="font-display text-xl font-semibold tracking-tight text-[#18221D] whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center"
          >
            Millennials
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.key;
              const suffix =
                item.key === 'favorites' && favoritesCount > 0
                  ? ` (${favoritesCount})`
                  : '';
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectView(item.key)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#14533C]'
                      : 'text-[#48544E] hover:text-[#18221D]'
                  }`}
                >
                  {item.label}
                  {suffix && (
                    <span className="tabular-nums text-xs ml-0.5 opacity-80">
                      {suffix}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-[#14533C]" />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onSavePlan}
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Save Plan
          </button>
        </div>
      </header>

      {/* Native-feel Android & iOS fixed bottom tab bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-md border-t border-[#E2E6E0] pb-safe no-print"
      >
        <div className="grid grid-cols-5 h-[56px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectView(item.key)}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#14533C]'
                    : 'text-[#68736C] active:text-[#18221D]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#14533C] rounded-b-full" />
                )}
                <Icon
                  className="w-[19px] h-[19px]"
                  fill={isActive && item.key === 'favorites' ? 'currentColor' : 'none'}
                />
                <span className="text-[10px] font-medium leading-none tracking-tight">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
