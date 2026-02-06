/**
 * Event log stub.
 * Recommended: write into Supabase table `event_log` for audit + analytics.
 */
export async function logEvent(eventType, payload = {}) {
  // TODO: persist to DB (Supabase). For now: console log.
  // eslint-disable-next-line no-console
  console.log('[EVENT]', eventType, payload);
}
