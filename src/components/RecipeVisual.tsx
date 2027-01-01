import React, { useState } from 'react';
import { Recipe } from '../types/mealPlan';

interface RecipeVisualProps {
  recipe: Recipe;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
}

const SURFACE_PALETTES: Record<
  Recipe['accentHue'],
  { bg: string; stroke: string; label: string }
> = {
  emerald: {
    bg: 'bg-[#EEF3F0]',
    stroke: '#14533C',
    label: 'text-[#14533C]',
  },
  forest: {
    bg: 'bg-[#EAF1EC]',
    stroke: '#1B4D3A',
    label: 'text-[#1B4D3A]',
  },
  amber: {
    bg: 'bg-[#F6F2E8]',
    stroke: '#8A5A12',
    label: 'text-[#784E10]',
  },
  slate: {
    bg: 'bg-[#F0F2F1]',
    stroke: '#3A4A43',
    label: 'text-[#3A4A43]',
  },
};

export const RecipeVisual: React.FC<RecipeVisualProps> = ({
  recipe,
  className = '',
  aspectClass = 'aspect-[4/3]',
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = SURFACE_PALETTES[recipe.accentHue];

  if (recipe.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#ECEFE9] ${aspectClass} ${className}`}>
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${palette.bg} ${aspectClass} ${className} flex flex-col justify-between ${
        compact ? 'p-3' : 'p-5'
      }`}
    >
      <svg
        viewBox="0 0 120 80"
        fill="none"
        aria-hidden="true"
        className={`absolute -right-4 -bottom-4 opacity-[0.13] ${
          compact ? 'w-20 h-20' : 'w-36 h-36'
        }`}
      >
        <path
          d="M12 68C28 24 66 8 108 12C102 52 72 72 12 68Z"
          stroke={palette.stroke}
          strokeWidth="1.6"
        />
        <path
          d="M12 68C44 48 74 30 108 12"
          stroke={palette.stroke}
          strokeWidth="1.2"
        />
        <path d="M40 50L34 32" stroke={palette.stroke} strokeWidth="1" />
        <path d="M58 40L52 20" stroke={palette.stroke} strokeWidth="1" />
        <path d="M76 29L74 14" stroke={palette.stroke} strokeWidth="1" />
        <path d="M52 44L72 48" stroke={palette.stroke} strokeWidth="1" />
        <path d="M70 33L89 37" stroke={palette.stroke} strokeWidth="1" />
      </svg>

      <div className={`text-[11px] font-medium tracking-wide ${palette.label} truncate`}>
        {recipe.region}
      </div>

      <div className="relative z-10 max-w-[90%]">
        <div
          className={`font-display font-medium text-[#18221D] leading-tight ${
            compact ? 'text-sm' : 'text-xl'
          }`}
        >
          {recipe.nativeName}
        </div>
        {!compact && (
          <div className="text-xs text-[#48544E] mt-1">
            {recipe.prepMinutes + recipe.cookMinutes} min · {recipe.proteinGrams}g protein
          </div>
        )}
      </div>
    </div>
  );
};
