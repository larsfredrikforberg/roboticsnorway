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
  links?: { title: string; href: string }[];
  documents?: { title: string; href: string }[];
};

export const projects: Project[] = [

  {
    slug: "nordic-robotics-hackathon",
    title: "Nordic Robotics Hackathons",
    status: "In preparation",
    summary:
      "Cross-border 36-hour Robotics x AI hackathons in Stockholm (MagasinX) and Odense (Odense Robotics), bringing engineers, researchers, students and robotics companies from across the Nordics and Europe together to build working prototypes on real robot hardware.",
    paragraphs: [
      "Robotics Norway is partnering with HackLab Robotics, MagasinX, KTH Robotics Society and Odense Robotics to build a cross-border series of hands-on robotics and physical AI hackathons across the Nordic countries.",
      "Robotics x AI Hackathon Stockholm is organised by HackLab and MagasinX, with Robotics Norway and KTH Robotics Society as partners, at MagasinX (Tullvaktsvägen 9, Stockholm) — a 15,000 m² hub for hardware and physical AI where teams can test on real robots rather than only in simulation. Challenges come from partner companies across areas such as humanoids and manipulation, logistics, energy, maritime and health. The Luma page currently lists Saturday 6 – Sunday 7 March 2027 as provisional dates while the co-organisers confirm the final schedule.",
      "Robotics x AI Hackathon Odense is organised by HackLab and Odense Robotics, with Robotics Norway as partner, in Odense, Denmark. It kicks off a full week of robotics in Odense, where participants can also stay for the robotics fair, startup event and conference that follow. Challenges come from partner companies in areas such as industrial automation, collaborative robots, drones, health and logistics. The Luma page currently lists Saturday 8 – Sunday 9 May 2027 as provisional dates while the co-organisers confirm the final details.",
      "Both events are free, application-based 36-hour weekend hackathons (Saturday 09:00 through Sunday evening pitches and awards). Every application is reviewed and accepted participants are confirmed by email.",
    ],
    elements: [
      "Robotics x AI Hackathon Stockholm at MagasinX (Tullvaktsvägen 9, Stockholm): organised by HackLab x MagasinX, with Robotics Norway and KTH Robotics Society as partners.",
      "Robotics x AI Hackathon Odense in Odense, Denmark: organised by HackLab x Odense Robotics, with Robotics Norway as partner, ahead of a full week of robotics events in Odense.",
      "36-hour hands-on format (Saturday morning registration and team matchmaking, overnight building, Sunday afternoon submission deadline, judging, finalist pitches and awards).",
      "Real robot hardware and industry challenges provided by partner companies, with prizes including cash, hardware and credits (details to be announced).",
      "Application-based participation, open to engineers, researchers and students from across the Nordics and Europe.",
    ],
    timeline: [
      {
        when: "6–7 March 2027 (provisional)",
        what: "Robotics x AI Hackathon Stockholm at MagasinX, Stockholm (dates to be confirmed by co-organisers).",
      },
      {
        when: "8–9 May 2027 (provisional)",
        what: "Robotics x AI Hackathon Odense, kicking off robotics week in Odense (dates to be confirmed by co-organisers).",
      },
      {
        when: "After the events",
        what: "Shared recap across the Nordic partners and continued cross-border collaboration between Norway, Sweden, Denmark and Finland.",
      },
    ],
    interested:
      "Open to engineers, researchers and students who want to build on real robots, as well as robotics companies, challenge partners and sponsors across the Nordic countries.",
    links: [
      {
        title: "Robotics x AI Hackathon Stockholm (MagasinX) — Event page on Luma",
        href: "https://luma.com/egmhxfat",
      },
      {
        title: "Robotics x AI Hackathon Odense (Odense Robotics) — Event page on Luma",
        href: "https://luma.com/cxm6x3jn",
      },
      {
        title: "See both hackathons on the Events calendar",
        href: "/events",
      },
    ],
    note: "Updated 21 December 2026 from the Stockholm (MagasinX) and Odense Luma event pages and public hackathon invitation. Dates, challenge tracks and final programme details are provisional until confirmed by the co-organisers.",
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
      "The network is for companies that buy, lease, sell or service robots from Chinese manufacturers, companies planning to do so, and companies that see China or Asia as a market for their own products. The project document gives seven examples: Wybe sources its humanoids from Chinese vendors, Kinetic Blocks lists data from Chinese data vendors, Alex Moltzau works in The Norwegian Government AI Unit and is a visiting policy fellow at the University of Cambridge, Tekview sees China as relevant both as a supply base and as a market, Humanoid Norge has two humanoids from Chinese manufacturers in its portfolio and wants to join the trip to China, Dotspot works with Humanoid Norge on cooperation with Chinese robot suppliers, and bluZenit represents Sevnce Robotics of Chongqing, a maker of autonomous and explosion-proof inspection robots for oil and gas, petrochemicals and energy, in Northern Europe and Saudi Arabia, and offers to help organise a visit to Sevnce in China for interested members. Companies interested in joining can book an informal 30-minute call with Innovation Norway’s market desk for Asia before 13 January 2027, and then contact Robotics Norway about which products or solutions they are considering and whether their interest is supply, market or both.",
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
