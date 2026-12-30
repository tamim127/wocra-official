const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'America/New_York',
});

/** Formats an ISO date, or returns the fallback when the date is not confirmed. */
export function formatDate(iso: string | null, fallback = 'Date to be confirmed'): string {
  if (!iso) return fallback;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? fallback : dateFormatter.format(date);
}

export function formatDateRange(start: string | null, end: string | null, fallback = 'Dates to come'): string {
  if (!start) return fallback;
  if (!end || end === start) return formatDate(start, fallback);
  return `${formatDate(start)} – ${formatDate(end)}`;
}
