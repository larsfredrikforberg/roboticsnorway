import assert from "node:assert/strict";
import test from "node:test";
import { events, splitEvents } from "../content/events";
import { articles } from "../content/news";

const slugs = new Set(articles.map((article) => article.slug));
const now = new Date("2026-12-01T22:30:00Z");

test("every event link points to an existing news story or internal page", () => {
  for (const event of events) {
    if (!event.href) continue;
    assert.ok(event.href.startsWith("/"), `${event.id} must link internally`);
    if (event.href.startsWith("/news/")) assert.ok(slugs.has(event.href.slice(6)), `${event.id} links to a missing story`);
  }
});

test("calendar splits events into upcoming and past", () => {
  const { upcoming, past } = splitEvents(now);
  assert.ok(upcoming.some((event) => event.id === "arrow-iav-workshop"));
  assert.ok(upcoming.every((event) => !past.includes(event)));
  const humanoid = past.find((event) => event.id === "humanoids-at-work");
  assert.equal(humanoid?.href, "/news/humanoids-at-work");
  assert.ok(past.some((event) => event.id === "veien-til-fysisk-ki"));
  assert.equal(upcoming[0]?.id, "runway-fbu-demo-day");
});

test("no external links are published on the calendar", () => {
  assert.ok(events.every((event) => !/https?:\/\//.test(JSON.stringify(event))));
  assert.ok(!JSON.stringify(events).includes("vercel.app"));
});
