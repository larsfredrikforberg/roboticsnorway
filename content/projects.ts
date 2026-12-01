export type Project = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  paragraphs: string[];
  elements: string[];
  timeline: { when: string; what: string }[];
  interested: string;
  note: string;
};

export const projects: Project[] = [

  {
    slug: "rise-of-the-dragon",
    title: "Rise of the Dragon",
    status: "In preparation",
    summary:
      "A China network, anchored in Robotics Norway, for members that see China as a market, a supply base, or both. It aims to give each participant a better chance of securing reliable suppliers, sound terms and commercial contracts than it would achieve alone.",
    paragraphs: [
      "Asia is the world’s largest robotics market, and a growing share of the robots that Norwegian companies buy, lease and deploy, from industrial arms to humanoids, is manufactured in China. Within a few years, dozens and possibly hundreds of Norwegian companies are therefore likely to source, sell, lease and service Chinese robots as part of their business. Several Norwegian companies already import robots from China, and members of Robotics Norway have bought humanoid robots directly from Chinese manufacturers. The supply-chain links exist, although they are fragmented and have largely been built one company at a time.",
      "The network works in three areas. It will carry out market studies of the Chinese and wider Asian robotics market, and it will map manufacturers, distributors and service partners along the supply chain. It will also coordinate companies that plan to deploy Chinese-built robots in Norway on common issues such as import, certification, service and spare parts. Members do not share prices or contract terms with one another.",
      "Using Chinese technology in Norwegian products and services raises legitimate questions about security, data handling and dependency. These questions weigh most heavily in defence and security markets and less in commercial and industrial applications. The network treats the assessment and mitigation of these risks as an integral part of its work, so that participants share a common basis for deciding where Chinese robots and components are appropriate and where they are not.",
      "The first step is an introductory meeting with Innovation Norway’s Asia advisers, planned before Christmas 2026. The meeting will map the opportunities and the support available through Innovation Norway’s offices in China and Asia, Norwegian embassies and the wider Team Norway apparatus. Depending on member interest and the results of that mapping, the network will consider applying to Innovation Norway’s business network programme (bedriftsnettverk). An applicant must come from outside Oslo, because Innovation Norway’s Oslo region has no budget for networks in 2027.",
    ],
    elements: [
      "Market studies of the Chinese and wider Asian robotics market.",
      "A map of manufacturers, distributors and service partners along the supply chain.",
      "Coordination on import, certification, service and spare parts for companies that plan to deploy Chinese-built robots in Norway, without sharing prices or contract terms between members.",
      "An introductory meeting with Innovation Norway’s Asia advisers, planned before Christmas 2026.",
      "The Shenzhen study trip in Robotics Norway’s annual programme as a joint arena for meeting suppliers, once a date and programme are set.",
    ],
    timeline: [
      {
        when: "Before Christmas 2026",
        what: "Introductory meeting with Innovation Norway’s Asia advisers.",
      },
      {
        when: "2027",
        what: "Possible application to Innovation Norway’s bedriftsnettverk programme, if there is member interest. The applicant must come from outside Oslo.",
      },
      {
        when: "Date not yet set",
        what: "Shenzhen study trip in Robotics Norway’s annual programme, as a joint arena for meeting suppliers.",
      },
    ],
    interested:
      "The network is for companies that buy, lease, sell or service robots from Chinese manufacturers, companies planning to do so, and companies that see China or Asia as a market for their own products. The draft gives two member examples: Wybe deploys Chinese-built humanoid robots in European healthcare and hospitality, and Kinetic Blocks works with Chinese data vendors. Wybe has also described a responsible-sourcing approach in which the AI runs locally, the robot is only the body, and data stays in Norway rather than going through the manufacturer’s cloud.",
    note: "Compiled 1 December 2026 from the project draft, including comments accepted the same day. This is not a formal signed project document.",
  },
  {
    slug: "door-to-the-bay-area",
    title: "A door to the Bay Area",
    status: "In preparation",
    summary:
      "A funded internationalisation project, separate from but anchored in the open Robotics Norway member network. It introduces a smaller group of Norwegian robotics companies to buyers, partners and investors in the San Francisco Bay Area.",
    paragraphs: [
      "The founding-meeting slides described a group of 3–10 companies, and the Innovation Norway discussion a group of 5–10, with the Bay Area as a primary market. The project is a shared door opener, rather than each company building the same US contacts alone.",
      "Innovation Norway’s San Francisco office is proposed as paid project manager and on-the-ground door opener under Innovation Norway’s bedriftsnettverk scheme. The grant discussed is up to about NOK 1 million per year for up to three years. A member company must be the legal applicant: Robotics Norway as such cannot apply. Kinetic Blocks AS is the proposed applicant and administrator for 2027, with a recommendation to consider a lead company registered outside Oslo because the Oslo office is often oversubscribed.",
      "A letter of intent is required to apply and was to be circulated to interested parties. The December or January event is described as a preparatory activity before a formal project start on 1 January 2027. The application deadline cited in the materials is 1 December 2026.",
    ],
    elements: [
      "A shared door opener for buyers, partners and investors in the San Francisco Bay Area.",
      "A preparatory event before Christmas 2026, late in the year, at Nordic Innovation House in Palo Alto or at Stanford. Stanford was recommended in the 29 October 2026 Innovation Norway San Francisco check-in. The invitation still names Nordic Innovation House for premises.",
      "A study trip to San Francisco in April 2027, plus buyer meetings through the year.",
    ],
    timeline: [
      {
        when: "Before Christmas 2026",
        what: "Preparatory event in Palo Alto or at Stanford.",
      },
      {
        when: "1 December 2026",
        what: "Application deadline cited in the founding materials.",
      },
      {
        when: "1 January 2027",
        what: "Formal project start, if a grant is awarded.",
      },
      {
        when: "April 2027",
        what: "Study trip to San Francisco, with buyer meetings through the year.",
      },
    ],
    interested:
      "Confirmed interest at the founding meeting, according to the meeting notes: Kinetic Blocks, Lito (Thomas), Hive Autonomy, and others (4–5 companies).",
    note: "Compiled 6 November 2026 from the founding-meeting slides and meeting notes. This is not a formal signed project document.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}
