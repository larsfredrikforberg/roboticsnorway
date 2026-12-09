import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { charter } from "../content/charter";
import { eventsPlainText } from "../content/events";
import { interviewPlainText, interviews } from "../content/interviews";
import { articlePlainText, articles, formatNewsDate } from "../content/news";
import { partners } from "../content/partners";
import { memberLocations } from "../data/member-locations";
import { publicMembers } from "../lib/members";
import type { CorpusDocument, SearchCorpus, SearchDocument } from "../lib/types";

const root = process.cwd();

type DocumentMeta = {
  slug: string;
  name: string;
  type: string;
  mimeType: string;
  id: string;
  link: string;
  lastModified: string;
  publicAnyoneWithLink: boolean;
  extract: string | null;
  summary?: string;
  translation: string | null;
};

type DocumentsFile = {
  sharedDrive: SearchCorpus["sharedDrive"];
  documents: DocumentMeta[];
};

function read(relative: string) {
  return readFileSync(path.join(root, relative), "utf8");
}

function section(markdown: string, start: string, end?: string) {
  const startIndex = markdown.indexOf(start);
  if (startIndex < 0) throw new Error(`Could not find section heading: ${start}`);
  const rest = markdown.slice(startIndex);
  if (!end) return rest.trim();
  const endIndex = rest.indexOf(end);
  if (endIndex < 0) throw new Error(`Could not find section end: ${end}`);
  return rest.slice(0, endIndex).trim();
}

function stripMarkdown(value: string) {
  return value
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractedOverride(slug: string) {
  const file = path.join(root, "content/legal/extracted", `${slug}.txt`);
  if (!existsSync(file)) return null;
  const text = readFileSync(file, "utf8").trim();
  return text.length > 0 ? text : null;
}

export function buildSearchCorpus(): SearchCorpus {
  const documentsFile = JSON.parse(read("data/documents.json")) as DocumentsFile;
  const charterMd = read("content/legal/charter.md");
  const sectionA = section(charterMd, "## A. Public charter (English original)");
  const invitation = read("content/legal/invitation.md").trim();
  const charterCurrent = read("content/legal/charter-current.md").trim();

  const extracts: Record<string, string> = {
    "section-a": sectionA,
    "charter-current": charterCurrent,
    invitation,
    "steering-group-minutes-2026-11-12": read("content/legal/steering-group-minutes-2026-11-12.md").trim(),
  };

  const documents: CorpusDocument[] = documentsFile.documents.map((document) => {
    const summary = document.summary?.trim() || null;
    let text: string;
    if (document.extract) {
      const bundled = extracts[document.extract];
      if (!bundled) throw new Error(`Unknown extract '${document.extract}' for ${document.slug}`);
      text = extractedOverride(document.slug) ?? bundled;
    } else if (summary) {
      text = summary;
    } else {
      throw new Error(`Missing extract for ${document.slug}`);
    }
    if (document.translation) {
      throw new Error(`Unknown translation '${document.translation}'`);
    }
    return {
      slug: document.slug,
      name: document.name,
      type: document.type,
      mimeType: document.mimeType,
      id: document.id,
      link: document.link,
      lastModified: document.lastModified,
      publicAnyoneWithLink: document.publicAnyoneWithLink,
      summary,
      text,
      translation: null,
    };
  });

  const searchDocuments: SearchDocument[] = [
    {
      id: "charter-intro",
      group: "Charter",
      title: "Public charter",
      meta: "Charter introduction",
      href: "/#charter",
      location: "",
      text: `${charter.intro} ${charter.attribution}`,
    },
    ...charter.points.map((point) => ({
      id: `charter-${point.slug}`,
      group: "Charter" as const,
      title: point.title,
      meta: "Public charter",
      href: `/#${point.slug}`,
      location: "",
      text: `${point.title}. ${point.body}`,
    })),
    ...articles.map((article) => ({
      id: `news-${article.slug}`,
      group: "News" as const,
      title: article.title,
      meta: formatNewsDate(article.date),
      href: `/news/${article.slug}`,
      location: "",
      text: articlePlainText(article),
    })),
    ...interviews.map((interview) => ({
      id: `interview-${interview.slug}`,
      group: "Interviews" as const,
      title: interview.title,
      meta: formatNewsDate(interview.date),
      href: `/interviews/${interview.slug}`,
      location: "",
      text: interviewPlainText(interview),
    })),
    {
      id: "page-events",
      group: "Events" as const,
      title: "Events calendar",
      meta: "Upcoming and past events",
      href: "/events",
      location: "",
      text: `Events calendar. Upcoming and past events, trips and meetings. ${eventsPlainText()}`,
    },
    ...documents.map((document) => ({
      id: `document-${document.slug}`,
      group: "Documents" as const,
      title: document.name,
      meta: [document.type, document.translation?.title].filter(Boolean).join(" · "),
      href: `/documents/${document.slug}`,
      location: "",
      text: [document.summary !== document.text ? document.summary : null, document.text]
        .filter(Boolean)
        .join("\n\n"),
    })),
    ...partners.map((partner) => ({
      id: `partner-${partner.slug}`,
      group: "Partners" as const,
      title: partner.name,
      meta: [partner.country, partner.contactEmail, partner.contactUrl].filter(Boolean).join(" · "),
      href: `/partners#${partner.slug}`,
      location: "",
      text: [
        partner.name,
        partner.country,
        partner.description,
        partner.contactEmail,
        partner.contactUrl,
        partner.website,
      ]
        .filter(Boolean)
        .join(". "),
    })),
    ...publicMembers().map((member) => {
      const location = memberLocations.find((item) => item.companyName === member.companyName);
      return {
        id: `member-${member.slug}`,
        group: "Members" as const,
        title: member.companyName,
        meta: [location?.city, member.contactEmail, member.contactUrl].filter(Boolean).join(" · "),
        href: `/members#${member.slug}`,
        location: location?.city ?? "",
        text: [
          member.companyName,
          member.membershipType === "individual" ? member.affiliation : null,
          member.description,
          location?.city,
          location?.note,
          member.membershipType === "individual" ? null : member.contactEmail,
          member.membershipType === "individual" ? null : member.contactUrl,
          member.website,
        ]
          .filter(Boolean)
          .join(". "),
      };
    }),
  ];

  return {
    charter: {
      attribution: charter.attribution,
      intro: charter.intro,
      points: charter.points,
    },
    sharedDrive: documentsFile.sharedDrive,
    documents,
    searchDocuments,
  };
}

function main() {
  const corpus = buildSearchCorpus();
  const output = path.join(root, "data/search-corpus.json");
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(corpus, null, 2)}\n`);
  console.log(
    `Wrote ${output} (${corpus.searchDocuments.length} search documents, ${stripMarkdown(corpus.documents.map((document) => document.text).join(" ")).length} characters of document text).`,
  );
}

const isDirect =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirect) {
  main();
}
