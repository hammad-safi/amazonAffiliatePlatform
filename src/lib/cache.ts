/**
 * Server-side in-memory cache for products and categories.
 *
 * Why: Neon Postgres (serverless) "auto-suspends" after a period of
 * inactivity. The first query after a cold-start can take 3-8 seconds.
 * Caching the results in-process eliminates repeated round-trips for
 * every page load and greatly improves perceived performance.
 *
 * TTL: 60 seconds. Cache is also invalidated immediately on any
 * mutation (POST / PUT / DELETE) so data stays consistent.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

interface CacheEntry<T> {
  data: T;
  expiresAt: number; // Unix ms
}

// ─── Cache stores (module-level singletons) ───────────────────────────────────

const CACHE_TTL_MS = 60_000; // 60 seconds

let productsCache: CacheEntry<any[]> | null = null;
let categoriesCache: CacheEntry<any[]> | null = null;

// ─── Products cache helpers ───────────────────────────────────────────────────

export function getCachedProducts(): any[] | null {
  if (!productsCache) return null;
  if (Date.now() > productsCache.expiresAt) {
    productsCache = null;
    return null;
  }
  return productsCache.data;
}

export function setCachedProducts(data: any[]) {
  productsCache = { data, expiresAt: Date.now() + CACHE_TTL_MS };
}

export function invalidateProductsCache() {
  productsCache = null;
}

// ─── Categories cache helpers ─────────────────────────────────────────────────

export function getCachedCategories(): any[] | null {
  if (!categoriesCache) return null;
  if (Date.now() > categoriesCache.expiresAt) {
    categoriesCache = null;
    return null;
  }
  return categoriesCache.data;
}

export function setCachedCategories(data: any[]) {
  categoriesCache = { data, expiresAt: Date.now() + CACHE_TTL_MS };
}

export function invalidateCategoriesCache() {
  categoriesCache = null;
}

// ─── Database timeout helper ──────────────────────────────────────────────────

/**
 * Wraps a Prisma query promise with a timeout.
 * If the query takes longer than `timeoutMs` (default 2500 ms) — which often
 * happens on Neon cold-starts — it rejects so we can serve mock-data instead
 * of letting the user stare at a blank screen.
 */
export async function withDbTimeout<T>(
  queryPromise: Promise<T>,
  timeoutMs = 2500
): Promise<T> {
  let timeoutHandle: ReturnType<typeof setTimeout>;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutHandle = setTimeout(() => {
      reject(new Error(`DB_TIMEOUT: query exceeded ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    const result = await Promise.race([queryPromise, timeoutPromise]);
    clearTimeout(timeoutHandle!);
    return result;
  } catch (err) {
    clearTimeout(timeoutHandle!);
    throw err;
  }
}
