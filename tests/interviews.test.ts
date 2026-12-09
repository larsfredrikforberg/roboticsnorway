import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { interviews } from "../content/interviews";
import { articles, articlePlainText } from "../content/news";
import { searchDocuments } from "../lib/search";
import type { SearchCorpus } from "../lib/types";

const root = process.cwd();

function read(relative: string) {
  return readFileSync(path.join(root, relative), "utf8");
}

test("interviews keep their slug and are not news articles", () => {
  assert.ok(interviews.some((interview) => interview.slug === "konstantinos-alexis-3f9a7c"));
  for (const interview of interviews) {
    assert.ok(!articles.some((article) => article.slug === interview.slug));
    for (const article of articles) {
      assert.ok(!articlePlainText(article).includes(interview.slug));
    }
  }
});

test("interviews are public: in the sitemap, in site search under their own group, and indexable", async () => {
  const sitemap = (await import("../app/sitemap")).default().map((entry) => entry.url);
  const corpus = JSON.parse(read("data/search-corpus.json")) as SearchCorpus;

  for (const interview of interviews) {
    const href = `/interviews/${interview.slug}`;
    assert.ok(sitemap.some((url) => url.endsWith(href)), `sitemap must contain ${href}`);

    const indexed = corpus.searchDocuments.find((document) => document.href === href);
    assert.ok(indexed, `search corpus must contain ${href}`);
    assert.equal(indexed.group, "Interviews");

    const byName = searchDocuments(corpus.searchDocuments, "Konstantinos Alexis");
    assert.ok(byName.some((hit) => hit.href === href), "search for his name must find the interview");
    const byTopic = searchDocuments(corpus.searchDocuments, "unified autonomy");
    assert.ok(byTopic.some((hit) => hit.href === href), "search for a topic must find the interview");
  }

  const page = read("app/interviews/[slug]/page.tsx");
  assert.doesNotMatch(page, /index: false/);
  assert.doesNotMatch(page, /follow: false/);
  assert.doesNotMatch(read("app/robots.ts"), /interviews/);
});

test("interviews stay off the News front page, homepage latest news, RSS, header and footer", async () => {
  const rss = await (await import("../app/news/rss.xml/route")).GET().text();
  const excludedSources = [
    "app/page.tsx",
    "app/news/page.tsx",
    "app/news/[slug]/page.tsx",
    "app/news/rss.xml/route.ts",
    "content/news.ts",
    "components/site-header.tsx",
    "components/site-footer.tsx",
    "components/news-card.tsx",
    "components/news-more.tsx",
  ].map(read);

  for (const interview of interviews) {
    const needles = [interview.slug, "/interviews", interview.title];
    for (const needle of needles) {
      assert.ok(!rss.includes(needle), `RSS must not contain ${needle}`);
      for (const source of excludedSources) {
        assert.ok(!source.includes(needle), `excluded source must not contain ${needle}`);
      }
    }
  }
});
