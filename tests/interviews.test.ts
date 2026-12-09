import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { interviews } from "../content/interviews";
import { articles, articlePlainText } from "../content/news";

const root = process.cwd();

function read(relative: string) {
  return readFileSync(path.join(root, relative), "utf8");
}

test("unlisted interviews have unguessable slugs and are not news articles", () => {
  assert.ok(interviews.length > 0);
  for (const interview of interviews) {
    assert.match(interview.slug, /-[0-9a-f]{6}$/);
    assert.ok(!articles.some((article) => article.slug === interview.slug));
    for (const article of articles) {
      assert.ok(!articlePlainText(article).includes(interview.slug));
    }
  }
});

test("unlisted interviews are absent from the search corpus, sitemap, RSS and listing pages", async () => {
  const corpus = read("data/search-corpus.json");
  const rss = await (await import("../app/news/rss.xml/route")).GET().text();
  const sitemap = (await import("../app/sitemap")).default()
    .map((entry) => entry.url)
    .join("\n");
  const listingSources = [
    "app/page.tsx",
    "app/news/page.tsx",
    "app/sitemap.ts",
    "app/robots.ts",
    "components/site-header.tsx",
    "components/site-footer.tsx",
    "components/news-card.tsx",
    "components/news-more.tsx",
    "scripts/build-search-index.ts",
  ].map(read);

  for (const interview of interviews) {
    const needles = [interview.slug, "/interviews", "Konstantinos Alexis", "Kostas Alexis"];
    for (const needle of needles) {
      assert.ok(!corpus.includes(needle), `search corpus must not contain ${needle}`);
      assert.ok(!rss.includes(needle), `RSS must not contain ${needle}`);
      assert.ok(!sitemap.includes(needle), `sitemap must not contain ${needle}`);
      for (const source of listingSources) {
        assert.ok(!source.includes(needle), `listing source must not contain ${needle}`);
      }
    }
  }
});

test("the interview page asks search engines not to index or follow it", () => {
  const page = read("app/interviews/[slug]/page.tsx");
  assert.match(page, /index: false/);
  assert.match(page, /follow: false/);
});
