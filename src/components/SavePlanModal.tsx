import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  DIETARY_OPTIONS,
  DietaryStyle,
  REGION_OPTIONS,
  RegionFocus,
  WeeklyPlan,
} from '../types/mealPlan';

interface SavePlanModalProps {
  open: boolean;
  activePlan: WeeklyPlan;
  isExistingSaved: boolean;
  saving: boolean;
  onClose: () => void;
  onSave: (payload: {
    name: string;
    regionFocus: RegionFocus;
    dietaryStyle: DietaryStyle;
    servings: number;
    notes: string;
    isFavorite: boolean;
    saveAsCopy: boolean;
  }) => void;
}

export const SavePlanModal: React.FC<SavePlanModalProps> = ({
  open,
  activePlan,
  isExistingSaved,
  saving,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(activePlan.name);
  const [regionFocus, setRegionFocus] = useState<RegionFocus>(activePlan.regionFocus);
  const [dietaryStyle, setDietaryStyle] = useState<DietaryStyle>(activePlan.dietaryStyle);
  const [servings, setServings] = useState(activePlan.servings);
  const [notes, setNotes] = useState(activePlan.notes);
  const [isFavorite, setIsFavorite] = useState(true);
  const [saveAsCopy, setSaveAsCopy] = useState(!isExistingSaved);

  useEffect(() => {
    if (!open) return;
    setName(activePlan.name);
    setRegionFocus(activePlan.regionFocus);
    setDietaryStyle(activePlan.dietaryStyle);
    setServings(activePlan.servings);
    setNotes(activePlan.notes);
    setIsFavorite(activePlan.isFavorite);
    setSaveAsCopy(!isExistingSaved);
  }, [open, activePlan, isExistingSaved]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;
    onSave({
      name: cleaned.slice(0, 80),
      regionFocus,
      dietaryStyle,
      servings: Math.max(1, Math.min(12, servings)),
      notes: notes.trim().slice(0, 500),
      isFavorite,
      saveAsCopy,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#18221D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Save weekly meal plan"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-[#FAFBF9] border border-[#E2E6E0] shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-[#CFD6CE] mx-auto mt-2.5 shrink-0" />
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#E2E6E0] shrink-0">
          <h2 className="font-display text-xl font-semibold text-[#18221D]">
            Save weekly plan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md text-[#48544E] hover:bg-[#ECEFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-medium text-[#48544E] mb-1.5">
              Plan name
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Monsoon Comfort Week"
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#48544E] mb-1.5">
                Region focus
              </label>
              <select
                value={regionFocus}
                onChange={(e) => setRegionFocus(e.target.value as RegionFocus)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D]"
              >
                {REGION_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#48544E] mb-1.5">
                Style
              </label>
              <select
                value={dietaryStyle}
                onChange={(e) => setDietaryStyle(e.target.value as DietaryStyle)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D]"
              >
                {DIETARY_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#48544E] mb-1.5">
              Household servings
            </label>
            <input
              type="number"
              min={1}
              max={12}
              value={servings}
              onChange={(e) => setServings(Number(e.target.value) || 4)}
              className="w-28 px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#CFD6CE] rounded-lg text-[#18221D]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#48544E] mb-1.5">
              Weekly prep notes
            </label>
            <textarea
              rows={3}
              maxLength={500}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Batter fermentation schedule, spice tweaks, or market reminders..."
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D]"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2.5 text-sm text-[#18221D] cursor-pointer">
              <input
                type="checkbox"
                checked={isFavorite}
                onChange={(e) => setIsFavorite(e.target.checked)}
                className="w-4 h-4 accent-[#14533C]"
              />
              Pin to Favorites for quick access
            </label>

            {isExistingSaved && (
              <label className="flex items-center gap-2.5 text-sm text-[#48544E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveAsCopy}
                  onChange={(e) => setSaveAsCopy(e.target.checked)}
                  className="w-4 h-4 accent-[#14533C]"
                />
                Save as a new copy instead of updating the existing plan
              </label>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2E6E0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#48544E] hover:text-[#18221D] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving...' : saveAsCopy ? 'Save Plan' : 'Update Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
