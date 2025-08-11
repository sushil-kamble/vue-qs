import { createQuerySync } from '@/querySync';
import type { QueryAdapter } from '@/types';

export type HistoryStrategy = 'replace' | 'push';

/**
 * Write query param changes to the URL using History API.
 * - Uses internal adapter for SSR-safety and proper merging of query params
 */
export function saveHistory(
  next: Record<string, string | undefined>,
  options?: { history?: HistoryStrategy }
): void {
  const adapter: QueryAdapter = createQuerySync().adapter;
  adapter.setQuery(next, { history: options?.history ?? 'replace' });
}