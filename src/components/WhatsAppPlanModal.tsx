import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  buildWeeklyPlanWhatsAppMessage,
  buildWhatsAppHref,
} from '../lib/share';
import { Recipe, WeeklyPlan } from '../types/mealPlan';

interface WhatsAppPlanModalProps {
  plan: WeeklyPlan | null;
  recipeMap: Map<string, Recipe>;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const WhatsAppPlanModal: React.FC<WhatsAppPlanModalProps> = ({
  plan,
  recipeMap,
  onClose,
  onNotify,
}) => {
  const [servings, setServings] = useState(plan?.servings ?? 4);
  const [includeDishDetails, setIncludeDishDetails] = useState(true);
  const [includePerDishQuantities, setIncludePerDishQuantities] = useState(true);
  const [includeGroceryTotals, setIncludeGroceryTotals] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!plan) return;
    setServings(plan.servings);
    setCopied(false);
  }, [plan]);

  useEffect(() => {
    if (!plan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan, onClose]);

  const message = useMemo(() => {
    if (!plan) return '';
    return buildWeeklyPlanWhatsAppMessage(plan, recipeMap, {
      servings,
      includeDishDetails,
      includePerDishQuantities,
      includeGroceryTotals,
    });
  }, [
    plan,
    recipeMap,
    servings,
    includeDishDetails,
    includePerDishQuantities,
    includeGroceryTotals,
  ]);

  if (!plan) return null;

  const waHref = buildWhatsAppHref(message);
  const plannedCount = Object.values(plan.slots).filter(
    (id) => id && recipeMap.has(id)
  ).length;
  const isLong = message.length > 3800;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      onNotify('Weekly menu copied — paste it into any WhatsApp chat.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Could not copy automatically. Select the text below to copy.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#18221D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Share weekly menu on WhatsApp"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] flex flex-col bg-[#FAFBF9] rounded-t-2xl sm:rounded-xl border border-[#E2E6E0] shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-[#CFD6CE] mx-auto mt-2.5 shrink-0" />
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#E2E6E0] bg-white">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#18221D]">
              Share weekly menu on WhatsApp
            </h2>
            <p className="text-xs text-[#68736C] mt-0.5 tabular-nums">
              {plan.name} · {plannedCount} meals scheduled
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp share modal"
            className="p-2 rounded-lg text-[#48544E] hover:bg-[#ECEFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Number of persons selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#E2E6E0] bg-white p-4">
            <div>
              <div className="text-sm font-medium text-[#18221D]">
                Number of persons
              </div>
              <div className="text-xs text-[#68736C] mt-0.5">
                All ingredient quantities scale automatically for your group.
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setServings((s) => Math.max(1, s - 1))}
                aria-label="Decrease number of persons"
                className="w-8 h-8 rounded-md border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:bg-[#ECEFE9] cursor-pointer"
              >
                −
              </button>
              <span className="w-10 text-center font-mono text-base font-semibold tabular-nums text-[#18221D]">
                {servings}
              </span>
              <button
                type="button"
                onClick={() => setServings((s) => Math.min(12, s + 1))}
                aria-label="Increase number of persons"
                className="w-8 h-8 rounded-md border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:bg-[#ECEFE9] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Content checkboxes */}
          <div className="space-y-2.5">
            <div className="text-xs font-medium text-[#48544E]">
              Include in message
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E6E0] bg-white cursor-pointer text-xs text-[#18221D]">
                <input
                  type="checkbox"
                  checked={includeDishDetails}
                  onChange={(e) => setIncludeDishDetails(e.target.checked)}
                  className="mt-0.5 accent-[#14533C]"
                />
                <span>Dish details, time & health score</span>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E6E0] bg-white cursor-pointer text-xs text-[#18221D]">
                <input
                  type="checkbox"
                  checked={includePerDishQuantities}
                  onChange={(e) => setIncludePerDishQuantities(e.target.checked)}
                  className="mt-0.5 accent-[#14533C]"
                />
                <span>Key ingredient quantities per dish</span>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E6E0] bg-white cursor-pointer text-xs text-[#18221D]">
                <input
                  type="checkbox"
                  checked={includeGroceryTotals}
                  onChange={(e) => setIncludeGroceryTotals(e.target.checked)}
                  className="mt-0.5 accent-[#14533C]"
                />
                <span>Consolidated grocery totals</span>
              </label>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#68736C]">
              <span>Message preview</span>
              <span className="font-mono tabular-nums">{message.length} chars</span>
            </div>
            <textarea
              readOnly
              value={message}
              aria-label="WhatsApp message preview"
              rows={9}
              className="w-full rounded-lg border border-[#D4DAD2] bg-white p-3.5 text-xs font-mono text-[#18221D] leading-relaxed focus:outline-none focus:border-[#14533C]"
            />
            {isLong && (
              <p className="text-[11px] text-[#8A5A12]">
                This message is long for a direct WhatsApp link. Click Copy Message to paste the complete list, or open WhatsApp for a shortened preview.
              </p>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E2E6E0] bg-white flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-[#CFD6CE] bg-white text-[#18221D] hover:border-[#14533C] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#14533C]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy Message'}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#15803D] text-white hover:bg-[#166534] transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
              <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.2 4.38 4.5-1.18a9.9 9.9 0 1 0 5.19-18.2Zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11a16.8 16.8 0 0 1-1.66-.61c-2.92-1.26-4.82-4.2-4.96-4.39-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
            </svg>
            Send on WhatsApp
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
};
