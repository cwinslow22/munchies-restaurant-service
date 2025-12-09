type CacheEntry<T> = { data: T; expiresAt: number };

interface MunchiesGlobal {
  __MUNCHIES_CACHE?: Map<string, CacheEntry<unknown>>;
}

const globalWithCache = global as typeof global & MunchiesGlobal;

// Initialize cache if it doesn't exist
if (!globalWithCache.__MUNCHIES_CACHE) {
  globalWithCache.__MUNCHIES_CACHE = new Map<string, CacheEntry<unknown>>();
}

const cache: Map<
  string,
  CacheEntry<unknown>
> = globalWithCache.__MUNCHIES_CACHE;

/**
 * Get from cache if not expired
 */
export function getCache<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

/**
 * Set cache with TTL in ms (default 5 minutes)
 */
export function setCache<T>(key: string, data: T, ttlMs = 1000 * 60 * 5): void {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}
