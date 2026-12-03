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
  documents?: { title: string; href: string }[];
};

export const projects: Project[] = [

  {
    slug: "nordic-robotics-hackathon",
    title: "Nordic Robotics Hackathon",
    status: "In preparation",
    summary:
      "A planned 48-hour hackathon that brings developers, students, startups and established robotics companies from Denmark, Norway, Finland and Sweden together around concrete tasks in robot manipulation, navigation and learning.",
    paragraphs: [
      "The event is intended as a shared meeting point for the Nordic robotics communities, so that work on the challenges yields technical results, new relationships across the four countries, and a basis for further cross-border collaboration.",
      "It is planned as a Friday-to-Sunday event, with an opening on Friday afternoon and demonstrations and prizes on Sunday. Participants would work in teams of three to five, with a total of around 60 to 120 people and a spread between the Nordic countries to be agreed by the organisers. The programme is expected to include three or four challenges set by companies or public organisations, in areas such as pick-and-place, robot assistance in health and care, mobile robotics, and simulation or data collection for training. Robot arms, mobile platforms and possibly humanoids would be loaned from partners and labs, supplemented by simulation environments so that all teams can work in parallel. A jury drawn from the organisers and the challenge owners would assess technical quality, usefulness and the demonstration.",
      "Robotics Norway is preparing the event as host in Norway, together with other Nordic robotics organisations. Partners, date and format remain to be confirmed. After the first event, the organisers intend to review the results and consider rotating the host role among the Nordic countries.",
    ],
    elements: [
      "A 48-hour hackathon, Friday to Sunday, with opening on Friday afternoon and demonstrations and prizes on Sunday.",
      "Teams of three to five, with participants from Denmark, Norway, Finland and Sweden.",
      "Three or four challenges set by companies or public organisations, in areas such as pick-and-place, robot assistance in health and care, mobile robotics, and simulation or data collection for training.",
      "Robot arms, mobile platforms and possibly humanoids loaned from partners and labs, supplemented by simulation environments.",
      "A jury drawn from the organisers and the challenge owners.",
    ],
    timeline: [
      {
        when: "2026–2027",
        what: "Planning, including confirmation of date, format and co-organisers.",
      },
      {
        when: "Date not yet set",
        what: "Nordic Robotics Hackathon, hosted in Norway.",
      },
      {
        when: "After the event",
        what: "Shared recap, publication of results, and a decision on rotating the host role among the Nordic countries.",
      },
    ],
    interested:
      "The hackathon is for developers, students, startups and established robotics companies in the Nordic countries, and for companies and public organisations that want to set a challenge or contribute hardware.",
    note: "Compiled 3 December 2026 from the project draft. Date, format and budget remain to be confirmed with the co-organisers. This is not a formal signed project document.",
  },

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
      "The project is a shared door opener, rather than each company building the same US contacts alone. The founding materials described a group of three to ten companies, with the Bay Area as a primary market.",
      "Innovation Norway’s San Francisco office is planned as project manager and on-the-ground door opener under Innovation Norway’s business network scheme (bedriftsnettverk). The scheme allows a grant of up to NOK 1 million per year for main projects of up to three years. A member company must be the legal applicant, because Robotics Norway as such cannot apply.",
      "Participating companies sign a letter of intent as part of the application. An application is being prepared for the deadline of 1 December 2026 cited in the materials. Formal project start is 1 January 2027, if a grant is awarded.",
    ],
    elements: [
      "A shared door opener for buyers, partners and investors in the San Francisco Bay Area.",
      "An event at Stanford Robotics Center in January or February 2027, held in cooperation with Nordic Innovation House, where the participants present to local buyers, investors, researchers and students.",
      "A study trip to San Francisco in April 2027, with buyer meetings through the year. The project materials also describe coordinating with the Norwegian Robotics Cluster’s US trip.",
      "Further events and trade fairs in the region, attended together with Innovation Norway.",
    ],
    timeline: [
      {
        when: "1 December 2026",
        what: "Application deadline cited in the project materials.",
      },
      {
        when: "1 January 2027",
        what: "Formal project start, if a grant is awarded.",
      },
      {
        when: "January–February 2027",
        what: "Event at Stanford Robotics Center, in cooperation with Nordic Innovation House.",
      },
      {
        when: "April 2027",
        what: "Study trip to San Francisco, with buyer meetings through the year.",
      },
    ],
    interested:
      "Participating companies sign a letter of intent as part of the application. Further members of Robotics Norway may join.",
    note: "Updated 1 December 2026 from the project description and the public founding and steering-group documents. This is not a formal signed project document.",
    documents: [
      { title: "Charter for Robotics Norway", href: "/documents/charter" },
      { title: "Invitation to join Robotics Norway", href: "/documents/invitation" },
      { title: "Robotics Norway – Founding meeting", href: "/documents/founding-meeting" },
      { title: "Minutes – Robotics Norway founding meeting, 5 November 2026", href: "/documents/founding-meeting-minutes" },
      { title: "Notice and agenda – Robotics Norway steering group meeting", href: "/documents/steering-group-notice" },
      { title: "Minutes – Robotics Norway steering group meeting, 12 November 2026", href: "/documents/steering-group-minutes-2026-11-12" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}
