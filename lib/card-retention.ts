// Retention for cards shared without an account. They have no owner who could
// delete them from a dashboard, but they hold personal data (names, message,
// photo, event address, phone numbers), so they are not kept forever: once a
// card's link has gone unopened for this long it is deleted, along with its
// RSVPs and open-notification emails (cascade). Owned cards are never touched.
//
// No imports, so tests/card-retention.test.mjs can load it directly.

export const ANON_CARD_RETENTION_DAYS = 365;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Prisma `where` for anonymous cards whose link hasn't been opened within the
 *  retention period (never-opened cards count from when they were created). */
export function expiredAnonymousCardsWhere(now: Date, days = ANON_CARD_RETENTION_DAYS) {
  const cutoff = new Date(now.getTime() - days * DAY_MS);
  return {
    userId: null,
    OR: [
      { lastOpenedAt: { lt: cutoff } },
      { lastOpenedAt: null, createdAt: { lt: cutoff } },
    ],
  };
}

/** Same rule as a predicate, for tests and anything that has a row in hand. */
export function isExpiredAnonymousCard(
  card: { userId: string | null; lastOpenedAt: Date | null; createdAt: Date },
  now: Date,
  days = ANON_CARD_RETENTION_DAYS,
): boolean {
  if (card.userId !== null) return false;
  const last = card.lastOpenedAt ?? card.createdAt;
  return now.getTime() - last.getTime() > days * DAY_MS;
}
