import React, { useEffect, useState } from 'react';
import { MessageSquare, Send, Star, Trash2 } from 'lucide-react';
import {
  deleteRecipeComment,
  fetchRecipeComments,
  postRecipeComment,
} from '../lib/communityService';
import { RecipeComment } from '../types/mealPlan';

interface RecipeCommentsSectionProps {
  recipeId: string;
  recipeTitle: string;
  currentUserId: string | null;
  currentUserName: string | null;
  isSignedIn: boolean;
  onSignIn: () => void;
  onCommentCountChange: (recipeId: string, delta: number) => void;
  onNotify: (msg: string) => void;
}

export const RecipeCommentsSection: React.FC<RecipeCommentsSectionProps> = ({
  recipeId,
  recipeTitle,
  currentUserId,
  currentUserName,
  isSignedIn,
  onSignIn,
  onCommentCountChange,
  onNotify,
}) => {
  const [comments, setComments] = useState<RecipeComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setText('');
    setRating(5);
    void fetchRecipeComments(recipeId).then((items) => {
      if (!cancelled) {
        setComments(items);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [recipeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || !isSignedIn || !currentUserId) return;

    setSubmitting(true);
    try {
      const created = await postRecipeComment(
        currentUserId,
        currentUserName || 'Home Cook',
        recipeId,
        trimmed,
        rating
      );
      setComments((prev) => [created, ...prev]);
      setText('');
      setRating(5);
      onCommentCountChange(recipeId, 1);
      onNotify('Comment posted.');
    } catch {
      onNotify('Could not post your comment right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    try {
      await deleteRecipeComment(recipeId, commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCommentCountChange(recipeId, -1);
      onNotify('Comment deleted.');
    } catch {
      onNotify('Could not delete comment.');
    }
  };

  const avgRating =
    comments.length > 0
      ? (comments.reduce((acc, c) => acc + c.rating, 0) / comments.length).toFixed(1)
      : null;

  return (
    <section className="border-t border-[#E2E6E0] pt-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#14533C]" />
          <h3 className="font-display text-xl font-semibold text-[#18221D]">
            Comments & cooking notes ({comments.length})
          </h3>
        </div>
        {avgRating && (
          <div className="inline-flex items-center gap-1 text-xs font-medium text-[#18221D] tabular-nums">
            <Star className="w-3.5 h-3.5 text-[#B45309]" fill="currentColor" />
            {avgRating} / 5
          </div>
        )}
      </div>

      {/* Add comment form */}
      {isSignedIn ? (
        <form onSubmit={(e) => void handleSubmit(e)} className="rounded-lg border border-[#E2E6E0] bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#48544E]">
              Rate {recipeTitle}
            </span>
            <div className="flex items-center gap-1" role="group" aria-label="Dish rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  className="p-0.5 cursor-pointer text-[#B45309]"
                >
                  <Star
                    className="w-4 h-4"
                    fill={star <= rating ? 'currentColor' : 'none'}
                  />
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={600}
            rows={3}
            placeholder="Share spice tweaks, tempering tips, or how your family liked it..."
            aria-label="Write a comment"
            className="w-full rounded-lg border border-[#D4DAD2] bg-[#FAFBF9] px-3 py-2 text-sm text-[#18221D] placeholder:text-[#7A847E] focus:border-[#14533C]"
          />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono tabular-nums text-[#7A847E]">
              {text.length}/600
            </span>
            <button
              type="submit"
              disabled={submitting || text.trim().length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#14533C] text-white hover:bg-[#0E3D2C] transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-lg border border-[#E2E6E0] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#48544E]">
            Sign in with Google to share your rating and cooking notes on this dish.
          </p>
          <button
            type="button"
            onClick={onSignIn}
            className="px-3.5 py-2 text-xs font-medium rounded-lg bg-[#14533C] text-white hover:bg-[#0E3D2C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign in to comment
          </button>
        </div>
      )}

      {/* Comments list */}
      {loading ? (
        <div className="text-xs text-[#68736C] py-3">Loading comments...</div>
      ) : comments.length === 0 ? (
        <div className="text-sm text-[#68736C] py-2">
          No comments yet. Be the first to share a tip or variation for this dish.
        </div>
      ) : (
        <ul className="space-y-3">
          {comments.map((cmt) => {
            const isAuthor = Boolean(currentUserId && cmt.authorId === currentUserId);
            const dateStr = new Date(cmt.createdAtMs).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            return (
              <li
                key={cmt.id}
                className="rounded-lg border border-[#E2E6E0] bg-white p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#18221D]">
                        {cmt.authorName}
                      </span>
                      <span className="text-[11px] text-[#7A847E]">{dateStr}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-0.5 text-[#B45309]" aria-label={`${cmt.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-3 h-3"
                          fill={s <= cmt.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                  </div>
                  {isAuthor && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(cmt.id)}
                      aria-label="Delete comment"
                      className="p-1 text-[#7A847E] hover:text-[#991B1B] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-[#35403B] leading-relaxed whitespace-pre-wrap">
                  {cmt.text}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
