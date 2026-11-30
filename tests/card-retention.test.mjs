import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./load-ts.mjs";

const { expiredAnonymousCardsWhere, isExpiredAnonymousCard, ANON_CARD_RETENTION_DAYS } = loadTs("lib/card-retention.ts");

const now = new Date("2027-08-01T00:00:00Z");
const daysAgo = (d) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);

test("retention is a full year", () => {
  assert.equal(ANON_CARD_RETENTION_DAYS, 365);
});

test("owned cards are never expired, however old", () => {
  assert.equal(isExpiredAnonymousCard({ userId: "u1", lastOpenedAt: null, createdAt: daysAgo(2000) }, now), false);
});

test("an anonymous card opened recently is kept even if created long ago", () => {
  assert.equal(isExpiredAnonymousCard({ userId: null, lastOpenedAt: daysAgo(10), createdAt: daysAgo(900) }, now), false);
});

test("an anonymous card unopened for over a year is expired", () => {
  assert.equal(isExpiredAnonymousCard({ userId: null, lastOpenedAt: daysAgo(366), createdAt: daysAgo(900) }, now), true);
});

test("a never-opened anonymous card counts from creation", () => {
  assert.equal(isExpiredAnonymousCard({ userId: null, lastOpenedAt: null, createdAt: daysAgo(364) }, now), false);
  assert.equal(isExpiredAnonymousCard({ userId: null, lastOpenedAt: null, createdAt: daysAgo(366) }, now), true);
});

test("the Prisma filter only targets anonymous cards and uses the same cutoff", () => {
  const where = expiredAnonymousCardsWhere(now);
  assert.equal(where.userId, null);
  const cutoff = daysAgo(365).getTime();
  assert.equal(where.OR[0].lastOpenedAt.lt.getTime(), cutoff);
  assert.equal(where.OR[1].lastOpenedAt, null);
  assert.equal(where.OR[1].createdAt.lt.getTime(), cutoff);
});

test("nothing created since the site launched (July 2026) qualifies before July 2027", () => {
  const today = new Date("2026-11-30T00:00:00Z");
  assert.equal(isExpiredAnonymousCard({ userId: null, lastOpenedAt: null, createdAt: new Date("2026-07-01T00:00:00Z") }, today), false);
});
