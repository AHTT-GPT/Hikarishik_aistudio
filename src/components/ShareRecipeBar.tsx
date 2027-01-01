import React, { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { buildRecipeShareLinks } from '../lib/share';
import { Recipe } from '../types/mealPlan';

interface ShareRecipeBarProps {
  recipe: Recipe;
  servings: number;
  onNotify: (msg: string) => void;
}

export const ShareRecipeBar: React.FC<ShareRecipeBarProps> = ({
  recipe,
  servings,
  onNotify,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInsta, setCopiedInsta] = useState(false);
  const links = buildRecipeShareLinks(recipe, servings);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(links.url);
      setCopiedLink(true);
      onNotify('Recipe link copied to clipboard.');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onNotify('Could not copy link automatically.');
    }
  };

  const handleInstagramShare = async () => {
    try {
      await navigator.clipboard.writeText(links.instagramCaption);
      setCopiedInsta(true);
      onNotify('Instagram caption copied — paste into your post, reel, or story.');
      window.setTimeout(() => setCopiedInsta(false), 2500);
    } catch {
      onNotify('Copy the caption manually before posting on Instagram.');
    }
  };

  return (
    <div className="rounded-lg border border-[#E2E6E0] bg-white p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#48544E]">
          <Share2 className="w-3.5 h-3.5 text-[#14533C]" />
          Share this recipe
        </div>
        <button
          type="button"
          onClick={() => void handleCopyLink()}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#14533C] hover:text-[#0E3D2C] cursor-pointer"
        >
          {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
          {copiedLink ? 'Link copied' : 'Copy link'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {/* WhatsApp */}
        <a
          href={links.whatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:border-[#16A34A] hover:text-[#15803D] transition-colors whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.2 4.38 4.5-1.18a9.9 9.9 0 1 0 5.19-18.2Zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11a16.8 16.8 0 0 1-1.66-.61c-2.92-1.26-4.82-4.2-4.96-4.39-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
          </svg>
          WhatsApp
        </a>

        {/* Facebook */}
        <a
          href={links.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:border-[#1877F2] hover:text-[#1877F2] transition-colors whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
            <path d="M13.5 22v-8.5h2.85l.43-3.32H13.5V8.06c0-.96.27-1.62 1.65-1.62h1.76V3.47c-.3-.04-1.35-.13-2.56-.13-2.53 0-4.27 1.54-4.27 4.38v2.46H7.2v3.32h2.88V22h3.42Z" />
          </svg>
          Facebook
        </a>

        {/* Instagram (copy rich caption + hashtags + open link) */}
        <button
          type="button"
          onClick={() => void handleInstagramShare()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:border-[#C13584] hover:text-[#C13584] transition-colors whitespace-nowrap cursor-pointer"
        >
          {copiedInsta ? (
            <Check className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current shrink-0" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
            </svg>
          )}
          {copiedInsta ? 'Copied!' : 'Instagram'}
        </button>

        {/* LinkedIn */}
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
            <path d="M6.94 8.5v11H3.4v-11h3.54ZM5.17 3.5a2.06 2.06 0 1 1 0 4.12 2.06 2.06 0 0 1 0-4.12ZM20.6 19.5h-3.53v-5.8c0-1.38-.03-3.16-1.93-3.16-1.93 0-2.22 1.5-2.22 3.06v5.9H9.39v-11h3.39v1.5h.05c.47-.9 1.63-1.84 3.35-1.84 3.58 0 4.24 2.36 4.24 5.42v5.92Z" />
          </svg>
          LinkedIn
        </a>

        {/* X */}
        <a
          href={links.x}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CFD6CE] bg-[#FAFBF9] text-[#18221D] hover:border-[#18221D] hover:text-[#18221D] transition-colors whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
            <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
          </svg>
          X
        </a>
      </div>

      {copiedInsta && (
        <p className="text-[11px] text-[#48544E]">
          Caption with nutrition details & hashtags copied.{' '}
          <a
            href={links.instagramProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#14533C] font-medium underline underline-offset-2"
          >
            Open Instagram
          </a>{' '}
          to paste and share.
        </p>
      )}
    </div>
  );
};
