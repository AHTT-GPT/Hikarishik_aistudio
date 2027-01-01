import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { formatQuantity } from '../lib/grocery';
import {
  AISLE_ORDER,
  ConsolidatedGroceryItem,
  GroceryAisle,
  WeeklyPlan,
} from '../types/mealPlan';

interface GroceryListViewProps {
  activePlan: WeeklyPlan;
  groupedItems: Record<GroceryAisle, ConsolidatedGroceryItem[]>;
  checkedItems: string[];
  customItems: string[];
  onToggleChecked: (itemKey: string) => void;
  onAddCustomItem: (label: string) => void;
  onRemoveCustomItem: (index: number) => void;
  onResetChecked: () => void;
  onSharePlanWhatsApp: () => void;
}

export const GroceryListView: React.FC<GroceryListViewProps> = ({
  activePlan,
  groupedItems,
  checkedItems,
  customItems,
  onToggleChecked,
  onAddCustomItem,
  onRemoveCustomItem,
  onResetChecked,
  onSharePlanWhatsApp,
}) => {
  const [newItemText, setNewItemText] = useState('');
  const [copied, setCopied] = useState(false);

  const checkedSet = useMemo(() => new Set(checkedItems), [checkedItems]);

  const totalCount = useMemo(() => {
    const autoCount = AISLE_ORDER.reduce(
      (sum, aisle) => sum + groupedItems[aisle].length,
      0
    );
    return autoCount + customItems.length;
  }, [groupedItems, customItems]);

  const completedCount = useMemo(() => {
    let done = 0;
    for (const aisle of AISLE_ORDER) {
      for (const item of groupedItems[aisle]) {
        if (checkedSet.has(item.key)) done++;
      }
    }
    customItems.forEach((_, idx) => {
      if (checkedSet.has(`custom__${idx}`)) done++;
    });
    return done;
  }, [groupedItems, customItems, checkedSet]);

  const handleCopy = async () => {
    const lines: string[] = [
      `Millennials — Grocery List (${activePlan.name})`,
      `Servings: ${activePlan.servings}`,
      '',
    ];
    for (const aisle of AISLE_ORDER) {
      const items = groupedItems[aisle];
      if (items.length === 0) continue;
      lines.push(aisle);
      for (const item of items) {
        const mark = checkedSet.has(item.key) ? '[x]' : '[ ]';
        lines.push(`${mark} ${item.name} — ${formatQuantity(item.totalQuantity, item.unit)}`);
      }
      lines.push('');
    }
    if (customItems.length > 0) {
      lines.push('Additional Pantry Items');
      customItems.forEach((label, idx) => {
        const mark = checkedSet.has(`custom__${idx}`) ? '[x]' : '[ ]';
        lines.push(`${mark} ${label}`);
      });
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newItemText.trim();
    if (!trimmed) return;
    onAddCustomItem(trimmed.slice(0, 120));
    setNewItemText('');
  };

  return (
    <div className="space-y-8 pt-2 print-container">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E6E0] pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#18221D]">
            Weekly grocery list
          </h1>
          <p className="text-sm text-[#48544E] mt-2 tabular-nums">
            Automatically consolidated for <span className="font-medium text-[#18221D]">{activePlan.name}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            Scaled to {activePlan.servings} servings
            <span className="mx-2" aria-hidden="true">·</span>
            {completedCount} of {totalCount} checked
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={onSharePlanWhatsApp}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#15803D] text-white rounded-lg hover:bg-[#166534] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
              <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.2 4.38 4.5-1.18a9.9 9.9 0 1 0 5.19-18.2Zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11a16.8 16.8 0 0 1-1.66-.61c-2.92-1.26-4.82-4.2-4.96-4.39-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
            </svg>
            Share WhatsApp
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied list' : 'Copy List'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-white border border-[#CFD6CE] text-[#18221D] rounded-lg hover:border-[#14533C] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetChecked}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-white border border-[#CFD6CE] text-[#48544E] rounded-lg hover:text-[#18221D] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Uncheck All
            </button>
          )}
        </div>
      </div>

      {/* Add custom grocery item */}
      <form
        onSubmit={handleAddCustom}
        className="flex flex-col sm:flex-row gap-2.5 max-w-xl no-print"
      >
        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          placeholder="Add extra item (e.g., Filter coffee powder · 250g)"
          aria-label="Add custom grocery item"
          maxLength={120}
          className="flex-1 px-3.5 py-2 text-sm bg-white border border-[#CFD6CE] rounded-lg text-[#18221D] placeholder:text-[#7A847E] focus:border-[#14533C]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium bg-white border border-[#14533C] text-[#14533C] rounded-lg hover:bg-[#14533C] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add item
        </button>
      </form>

      {totalCount === 0 ? (
        <div className="rounded-xl border border-[#E2E6E0] bg-white p-12 text-center text-sm text-[#48544E]">
          Your weekly meal plan has no dishes yet. Add Indian recipes in the Weekly Plan view to generate your grocery list automatically.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {AISLE_ORDER.map((aisle) => {
            const items = groupedItems[aisle];
            if (items.length === 0) return null;
            const aisleChecked = items.filter((i) => checkedSet.has(i.key)).length;

            return (
              <section key={aisle} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-[#E2E6E0] pb-2">
                  <h2 className="font-display text-xl font-semibold text-[#18221D]">
                    {aisle}
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-[#68736C]">
                    {aisleChecked}/{items.length}
                  </span>
                </div>

                <ul className="divide-y divide-[#ECEFE9]">
                  {items.map((item) => {
                    const checked = checkedSet.has(item.key);
                    return (
                      <li key={item.key} className="py-2.5 flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleChecked(item.key)}
                          aria-label={`Toggle ${item.name}`}
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            checked
                              ? 'bg-[#14533C] border-[#14533C] text-white'
                              : 'border-[#BFC8BE] bg-white hover:border-[#14533C]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-3">
                            <span
                              className={`text-sm font-medium ${
                                checked
                                  ? 'line-through text-[#7A847E]'
                                  : 'text-[#18221D]'
                              }`}
                            >
                              {item.name}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#48544E] shrink-0">
                              {formatQuantity(item.totalQuantity, item.unit)}
                            </span>
                          </div>
                          <div className="text-xs text-[#68736C] mt-0.5 truncate">
                            {item.recipes.join(', ')}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          {customItems.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-[#E2E6E0] pb-2">
                <h2 className="font-display text-xl font-semibold text-[#18221D]">
                  Additional pantry items
                </h2>
                <span className="text-xs font-mono tabular-nums text-[#68736C]">
                  {customItems.length}
                </span>
              </div>
              <ul className="divide-y divide-[#ECEFE9]">
                {customItems.map((label, idx) => {
                  const key = `custom__${idx}`;
                  const checked = checkedSet.has(key);
                  return (
                    <li
                      key={`${label}-${idx}`}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleChecked(key)}
                        className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#14533C] border-[#14533C] text-white'
                              : 'border-[#BFC8BE] bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-sm truncate ${
                            checked
                              ? 'line-through text-[#7A847E]'
                              : 'text-[#18221D]'
                          }`}
                        >
                          {label}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveCustomItem(idx)}
                        aria-label={`Remove ${label}`}
                        className="p-1 text-[#7A847E] hover:text-[#991B1B] no-print cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
