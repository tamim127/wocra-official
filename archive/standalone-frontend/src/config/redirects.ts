/**
 * Redirect inventory (brief: "Protect continuity").
 *
 * Record every legacy wocretailalliance.org URL and its new destination
 * here during the Wix audit (week 1). Apply them as permanent (301)
 * redirects in the Wix dashboard or the Headless project's configuration,
 * then test each one. Nothing here is applied automatically.
 *
 * Entries are intentionally empty: the legacy URL list has not been
 * supplied yet, and guessing old paths would create broken redirects.
 */
export interface RedirectEntry {
  from: string;
  to: string;
  status: 301;
  verified: boolean;
  note?: string;
}

export const redirects: RedirectEntry[] = [];
