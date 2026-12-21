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

const approvedExternal = new Set([
  "https://www.norwegianspacecluster.no/look",
  "https://luma.com/egmhxfat",
  "https://luma.com/cxm6x3jn",
]);

test("only approved public external links are published on the calendar", () => {
  for (const event of events) {
    const { externalHref, ...rest } = event;
    assert.ok(!/https?:\/\//.test(JSON.stringify(rest)), `${event.id} has an unapproved link`);
    if (externalHref) assert.ok(approvedExternal.has(externalHref), `${event.id} external link is not approved`);
  }
  assert.ok(!JSON.stringify(events).includes("vercel.app"));
});

test("Nordic Robotics Hackathons in Stockholm and Odense are on the calendar with Luma links", () => {
  const { upcoming } = splitEvents(now);
  const stockholm = upcoming.find((event) => event.id === "nordic-robotics-hackathon-stockholm");
  assert.ok(stockholm);
  assert.equal(stockholm.externalHref, "https://luma.com/egmhxfat");
  assert.equal(stockholm.href, "/projects/nordic-robotics-hackathon");

  const odense = upcoming.find((event) => event.id === "nordic-robotics-hackathon-odense");
  assert.ok(odense);
  assert.equal(odense.externalHref, "https://luma.com/cxm6x3jn");
  assert.equal(odense.href, "/projects/nordic-robotics-hackathon");
});
