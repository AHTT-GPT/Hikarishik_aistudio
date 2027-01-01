import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { RecipeComment, RecipeStats } from '../types/mealPlan';
import {
  OperationType,
  db,
  handleFirestoreError,
  sanitizeId,
} from './firebase';

const LOCAL_LIKED_RECIPES_KEY = 'millennials_liked_recipes_v1';

export function loadLocalLikedRecipes(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_LIKED_RECIPES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveLocalLikedRecipes(ids: string[]): void {
  try {
    localStorage.setItem(LOCAL_LIKED_RECIPES_KEY, JSON.stringify(ids.slice(0, 200)));
  } catch {
    // ignore storage quota errors
  }
}

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return Date.now();
}

export async function fetchAllRecipeStats(): Promise<Record<string, RecipeStats>> {
  const path = 'recipeStats';
  try {
    const q = query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    const out: Record<string, RecipeStats> = {};
    snap.docs.forEach((docSnap) => {
      const data = docSnap.data();
      const recipeId = String(data.recipeId ?? docSnap.id);
      out[recipeId] = {
        recipeId,
        likeCount: Math.max(0, Math.round(Number(data.likeCount ?? 0))),
        commentCount: Math.max(0, Math.round(Number(data.commentCount ?? 0))),
      };
    });
    return out;
  } catch {
    // Public stats read should gracefully degrade when offline or uninitialized
    return {};
  }
}

export async function fetchUserLikedRecipeIds(uid: string): Promise<string[]> {
  const path = `users/${uid}/likedRecipes`;
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => String(d.data().recipeId ?? d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleCloudRecipeLike(
  uid: string,
  recipeId: string,
  shouldLike: boolean
): Promise<number> {
  const safeRecipeId = sanitizeId(recipeId);
  const likeRef = doc(db, `users/${uid}/likedRecipes`, safeRecipeId);
  const statsRef = doc(db, 'recipeStats', safeRecipeId);

  try {
    return await runTransaction(db, async (tx) => {
      const [likeSnap, statsSnap] = await Promise.all([
        tx.get(likeRef),
        tx.get(statsRef),
      ]);

      const currentLikeCount = statsSnap.exists()
        ? Math.max(0, Math.round(Number(statsSnap.data().likeCount ?? 0)))
        : 0;

      if (shouldLike) {
        if (likeSnap.exists()) {
          return currentLikeCount;
        }
        tx.set(likeRef, {
          recipeId: safeRecipeId,
          ownerId: uid,
          createdAt: serverTimestamp(),
        });
        if (statsSnap.exists()) {
          tx.update(statsRef, {
            likeCount: increment(1),
            updatedAt: serverTimestamp(),
          });
        } else {
          tx.set(statsRef, {
            recipeId: safeRecipeId,
            likeCount: 1,
            commentCount: 0,
            updatedAt: serverTimestamp(),
          });
        }
        return currentLikeCount + 1;
      } else {
        if (!likeSnap.exists()) {
          return currentLikeCount;
        }
        tx.delete(likeRef);
        const nextCount = Math.max(0, currentLikeCount - 1);
        if (statsSnap.exists()) {
          tx.update(statsRef, {
            likeCount: nextCount,
            updatedAt: serverTimestamp(),
          });
        }
        return nextCount;
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `recipeStats/${safeRecipeId}`);
  }
}

export async function fetchRecipeComments(recipeId: string): Promise<RecipeComment[]> {
  const safeRecipeId = sanitizeId(recipeId);
  const path = `recipes/${safeRecipeId}/comments`;
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    const items: RecipeComment[] = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id ?? docSnap.id),
        recipeId: String(data.recipeId ?? safeRecipeId),
        authorId: String(data.authorId ?? ''),
        authorName: String(data.authorName ?? 'Home Cook'),
        text: String(data.text ?? ''),
        rating: Math.max(1, Math.min(5, Math.round(Number(data.rating ?? 5)))),
        createdAtMs: toMillis(data.createdAt),
      };
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch {
    return [];
  }
}

export async function postRecipeComment(
  uid: string,
  displayName: string,
  recipeId: string,
  text: string,
  rating: number
): Promise<RecipeComment> {
  const safeRecipeId = sanitizeId(recipeId);
  const commentId = `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const cleanName = (displayName || 'Home Cook').trim().slice(0, 60) || 'Home Cook';
  const cleanText = text.trim().slice(0, 600);
  const cleanRating = Math.max(1, Math.min(5, Math.round(rating)));

  const commentRef = doc(db, `recipes/${safeRecipeId}/comments`, commentId);
  const statsRef = doc(db, 'recipeStats', safeRecipeId);

  try {
    await runTransaction(db, async (tx) => {
      const statsSnap = await tx.get(statsRef);
      tx.set(commentRef, {
        id: commentId,
        recipeId: safeRecipeId,
        authorId: uid,
        authorName: cleanName,
        text: cleanText,
        rating: cleanRating,
        createdAt: serverTimestamp(),
      });
      if (statsSnap.exists()) {
        tx.update(statsRef, {
          commentCount: increment(1),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(statsRef, {
          recipeId: safeRecipeId,
          likeCount: 0,
          commentCount: 1,
          updatedAt: serverTimestamp(),
        });
      }
    });

    return {
      id: commentId,
      recipeId: safeRecipeId,
      authorId: uid,
      authorName: cleanName,
      text: cleanText,
      rating: cleanRating,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `recipes/${safeRecipeId}/comments/${commentId}`
    );
  }
}

export async function deleteRecipeComment(
  recipeId: string,
  commentId: string
): Promise<void> {
  const safeRecipeId = sanitizeId(recipeId);
  const safeCommentId = sanitizeId(commentId);
  const commentRef = doc(db, `recipes/${safeRecipeId}/comments`, safeCommentId);
  const statsRef = doc(db, 'recipeStats', safeRecipeId);

  try {
    await runTransaction(db, async (tx) => {
      const [commentSnap, statsSnap] = await Promise.all([
        tx.get(commentRef),
        tx.get(statsRef),
      ]);
      if (!commentSnap.exists()) return;
      tx.delete(commentRef);
      if (statsSnap.exists()) {
        const current = Math.max(0, Math.round(Number(statsSnap.data().commentCount ?? 0)));
        tx.update(statsRef, {
          commentCount: Math.max(0, current - 1),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `recipes/${safeRecipeId}/comments/${safeCommentId}`
    );
  }
}

export async function removeOrphanedCommentFallback(
  recipeId: string,
  commentId: string
): Promise<void> {
  await deleteDoc(doc(db, `recipes/${sanitizeId(recipeId)}/comments`, sanitizeId(commentId)));
}
