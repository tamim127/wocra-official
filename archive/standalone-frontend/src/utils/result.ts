/**
 * Wraps a service call for use in Astro page frontmatter so a failing data
 * source renders an error state instead of breaking the whole page.
 */
export type LoadResult<T> = { ok: true; data: T } | { ok: false; error: string };

export async function load<T>(fn: () => Promise<T>): Promise<LoadResult<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    // Server-side log only; visitors see a friendly message.
    console.error('[wocra] data load failed:', message);
    return { ok: false, error: message };
  }
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
