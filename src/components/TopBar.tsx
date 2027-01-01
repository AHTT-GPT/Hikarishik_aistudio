import React from 'react';
import { AppView } from '../types/mealPlan';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onSavePlan: () => void;
  favoritesCount: number;
}

const NAV_ITEMS: { key: AppView; label: string }[] = [
  { key: 'planner', label: 'Weekly Plan' },
  { key: 'recipes', label: 'Recipes' },
  { key: 'grocery', label: 'Grocery List' },
  { key: 'favorites', label: 'Favorites' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onSelectView,
  onSavePlan,
  favoritesCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#E2E6E0]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectView('planner')}
          className="font-display text-xl font-semibold tracking-tight text-[#18221D] whitespace-nowrap shrink-0 cursor-pointer"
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
          className="px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Save Plan
        </button>
      </div>

      {/* Compact mobile navigation row — stays well under 15% viewport height */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden flex items-center gap-5 px-4 overflow-x-auto border-t border-[#E8ECE6]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectView(item.key)}
              className={`py-2.5 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[#14533C] text-[#14533C]'
                  : 'border-transparent text-[#48544E]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
