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
    title: "Norway China Robotics Import",
    status: "In preparation",
    summary:
      "A Robotics Norway initiative to help members learn how to import and deploy Chinese robots safely and lawfully, and to build the competence and infrastructure that Norwegian companies need to do this at scale.",
    paragraphs: [
      "Asia is the world’s largest robotics market, and China already supplies most of the humanoid robots in use in Norway, which means that within a few years dozens and possibly hundreds of Norwegian companies are likely to buy, lease, deploy and service Chinese robots. Sourcing humanoids from China is demanding, since it requires access to the right manufacturers, an understanding of Chinese business culture and language, and control over security and regulatory requirements that are changing fast. China will require export licences for certain legged robots, integrated robot joints and related software and technology from 29 December 2026, and in Europe the new Machinery Regulation applies from 20 January 2027, followed by the Cyber Resilience Act and the AI Act’s requirements for AI built into products. Norwegian companies that address these questions one at a time will spend more and carry greater risk than companies that address them together.",
      "Norway China Robotics Import has two mandates. The first is to learn how to import and deploy Chinese robots safely and lawfully in Norwegian industry, services and the public sector. The second is to build the competence and infrastructure that Norwegian companies need to do this at scale, including shared routines for supplier assessment, compliance, security testing, service and spare parts.",
      "Experience among members shows that Chinese robots can send operational data to external servers without disclosing it, and that suppliers often expect data to flow to Chinese cloud and annotation services, which Norwegian customers cannot accept. Members have dealt with this by replacing the robots’ software and running all policies locally, although each company should not have to rediscover this on its own. The initiative will work towards a common Norwegian or Nordic approach to independent security testing, building on the formal tests that Fraunhofer carries out for the EU, and towards common requirements to suppliers on declarations of conformity, risk assessments, technical documentation and data flows, as well as clarity on importer responsibility when software is modified.",
      "The work is organised in two layers. A joint programme covers what is relevant for all participants, namely Chinese export licensing, EU and Norwegian product and workplace rules, security and the general development of the Chinese robotics industry. Supplier searches, supplier meetings and site visits are tailored to each company and run as one-to-one projects or in small groups, with support from Innovation Norway’s market desk for Asia and its offices in China. Meetings and sparring with Innovation Norway in Norway are free of charge, while services delivered in China are charged at an hourly rate, of which small and medium-sized companies can have up to 50 percent covered, and participants always receive an estimate in advance. The network will consider applying to Innovation Norway’s business network programme (bedriftsnettverk) once member needs have been mapped, and the applicant must come from outside Oslo, since Innovation Norway’s Oslo region has no budget for networks in 2027.",
      "Innovation Norway’s China AI & Tech Tour visits Beijing, Hangzhou and Shanghai from 19 to 23 April 2027 and has 20 places. The tour is a low-threshold starting point for members, and for their customers in transport, retail, health and the public sector who want to see what Chinese robotics can do in practice. A separate study trip for the network, which could also include Shenzhen and its component suppliers, has not been decided and depends on the interest and needs that members register in the coming weeks.",
    ],
    elements: [
      "A joint programme on Chinese export licensing, EU and Norwegian product and workplace rules, security and the development of the Chinese robotics industry.",
      "Supplier searches, supplier meetings and site visits tailored to each company, as one-to-one projects or in small groups, with support from Innovation Norway’s market desk for Asia and its offices in China.",
      "A common Norwegian or Nordic approach to independent security testing, and common requirements to suppliers on conformity, risk assessments, technical documentation and data flows.",
      "Innovation Norway’s China AI & Tech Tour to Beijing, Hangzhou and Shanghai, 19 to 23 April 2027.",
    ],
    timeline: [
      {
        when: "29 December 2026",
        what: "China requires export licences for certain legged robots, integrated robot joints and related software and technology.",
      },
      {
        when: "Before 13 January 2027",
        what: "Companies interested in joining book an informal 30-minute call with Innovation Norway’s market desk for Asia, so that their ambitions and needs are included when the next steps are decided.",
      },
      {
        when: "20 January 2027",
        what: "The EU Machinery Regulation applies, followed by the Cyber Resilience Act and the AI Act’s requirements for AI built into products.",
      },
      {
        when: "19–23 April 2027",
        what: "Innovation Norway’s China AI & Tech Tour to Beijing, Hangzhou and Shanghai.",
      },
    ],
    interested:
      "The network is for companies that buy, lease, sell or service robots from Chinese manufacturers, companies planning to do so, and companies that see China or Asia as a market for their own products. The project document gives four examples: Wybe sources its humanoids from Chinese vendors, Kinetic Blocks lists data from Chinese data vendors, Alex Moltzau works in The Norwegian Government AI Unit and is a visiting policy fellow at the University of Cambridge, and Tekview sees China as relevant both as a supply base and as a market. Companies interested in joining can book an informal 30-minute call with Innovation Norway’s market desk for Asia before 13 January 2027, and then contact Robotics Norway about which products or solutions they are considering and whether their interest is supply, market or both.",
    note: "Updated 17 December 2026 from the project document Norway China Robotics Import, which replaces the earlier working title Rise of the Dragon. This is not a formal signed project document.",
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
