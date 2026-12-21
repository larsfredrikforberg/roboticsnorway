export type EventStatus = "Confirmed" | "Planned" | "Proposed";

export type CalendarEvent = {
  id: string;
  title: string;
  /** Text shown for the date, for example "19 January 2027". */
  dateLabel: string;
  /** YYYY-MM-DD used for sorting. Use the start of the period, or a mid-point when the date is loose. */
  sortDate: string;
  /** YYYY-MM-DD, or an ISO timestamp with offset, after which the event counts as past. */
  until: string;
  place?: string;
  summary: string;
  status: EventStatus;
  /** Internal link to the news story or project page. Never an external private link. */
  href?: string;
  hrefLabel?: string;
  /** Public external page approved for the calendar (allowlisted in tests/events.test.ts). */
  externalHref?: string;
  externalLabel?: string;
};

export const events: CalendarEvent[] = [
  {
    id: "runway-fbu-demo-day",
    title: "Runway FBU Industrial AI & Robotics Lab demo day",
    dateLabel: "Thursday 3 December 2026",
    sortDate: "2026-12-03",
    until: "2026-12-03",
    place: "Aker Tech House, Fornebu",
    summary: "The founders of the lab's first cohort took the stage after six months of building and testing, and lab partners from industry shared how working with them has led to pilots.",
    status: "Confirmed",
    href: "/news/runway-fbu-lab-demo-day",
    hrefLabel: "Read the news story",
  },
  {
    id: "asia-advisers-meeting",
    title: "Norway China Robotics Import: register your needs with Innovation Norway's market desk for Asia",
    dateLabel: "Before 13 January 2027",
    sortDate: "2027-01-13",
    until: "2027-01-13",
    summary: "Companies interested in Norway China Robotics Import book an informal 30-minute call with Innovation Norway's market desk for Asia, so that their ambitions and needs are included when the next steps are decided.",
    status: "Planned",
    href: "/projects/rise-of-the-dragon",
    hrefLabel: "Read the project",
  },
  {
    id: "grimstad-visit",
    title: "Study visit to Grimstad",
    dateLabel: "Around the turn of the year 2026–2027",
    sortDate: "2026-12-31",
    until: "2027-01-15",
    place: "Grimstad",
    summary: "Planned by the steering group, with an agenda to be drafted and a short survey to gauge members' interest.",
    status: "Planned",
    href: "/news/steering-group-meeting-12-november-2026",
    hrefLabel: "Read the steering group news",
  },
  {
    id: "odense-trip",
    title: "Study trip to Odense",
    dateLabel: "January 2027",
    sortDate: "2027-01-15",
    until: "2027-01-31",
    place: "Odense, Denmark",
    summary: "Planned by the steering group as part of the study trips the charter promises members.",
    status: "Planned",
    href: "/news/steering-group-meeting-12-november-2026",
    hrefLabel: "Read the steering group news",
  },
  {
    id: "arrow-iav-workshop",
    title: "Intelligent Autonomous Vehicles Workshop, hosted by Arrow",
    dateLabel: "Tuesday 19 January 2027, 09:00–17:00",
    sortDate: "2027-01-19",
    until: "2027-01-19",
    place: "Scandic Lillestrøm",
    summary: "Free full-day workshop for embedded, hardware and edge AI developers, with two tracks, an exhibition with about 25 technology providers, and dinner.",
    status: "Confirmed",
    href: "/news/arrow-intelligent-autonomous-vehicles-workshop",
    hrefLabel: "Read the news story",
  },
  {
    id: "stanford-robotics-center-event",
    title: "A door to the Bay Area: event at Stanford Robotics Center",
    dateLabel: "January–February 2027",
    sortDate: "2027-02-01",
    until: "2027-02-28",
    place: "Stanford Robotics Center, California",
    summary: "Planned with Nordic Innovation House, where participants present to local buyers, investors, researchers and students. Depends on the grant being awarded.",
    status: "Planned",
    href: "/projects/door-to-the-bay-area",
    hrefLabel: "Read the project",
  },
  {
    id: "nordic-robotics-hackathon-stockholm",
    title: "Robotics x AI Hackathon Stockholm (MagasinX)",
    dateLabel: "Saturday 6 – Sunday 7 March 2027",
    sortDate: "2027-03-06",
    until: "2027-03-07",
    place: "MagasinX, Tullvaktsvägen 9, Stockholm, Sweden",
    summary: "36-hour hands-on robotics and physical AI hackathon organised by HackLab and MagasinX with Robotics Norway and KTH Robotics Society as partners. Application-based; partner companies bring hardware and challenges in humanoids and manipulation, logistics, energy, maritime and health. Dates are provisional while co-organisers confirm the final schedule.",
    status: "Planned",
    href: "/projects/nordic-robotics-hackathon",
    hrefLabel: "Read the project",
    externalHref: "https://luma.com/egmhxfat",
    externalLabel: "Event page on Luma",
  },
  {
    id: "nordic-robotics-hackathon-odense",
    title: "Robotics x AI Hackathon Odense",
    dateLabel: "Saturday 8 – Sunday 9 May 2027",
    sortDate: "2027-05-08",
    until: "2027-05-09",
    place: "Odense, Denmark",
    summary: "36-hour hands-on robotics and physical AI hackathon organised by HackLab and Odense Robotics with Robotics Norway as partner, kicking off a full week of robotics in Odense. Application-based; partner companies bring hardware and challenges in industrial automation, collaborative robots, drones, health and logistics. Dates are provisional while co-organisers confirm the final schedule.",
    status: "Planned",
    href: "/projects/nordic-robotics-hackathon",
    hrefLabel: "Read the project",
    externalHref: "https://luma.com/cxm6x3jn",
    externalLabel: "Event page on Luma",
  },
  {
    id: "san-francisco-study-trip-april",
    title: "A door to the Bay Area: study trip to San Francisco",
    dateLabel: "April 2027",
    sortDate: "2027-04-15",
    until: "2027-04-30",
    place: "San Francisco",
    summary: "Study trip with buyer meetings through the year, as set out in the project plan.",
    status: "Planned",
    href: "/projects/door-to-the-bay-area",
    hrefLabel: "Read the project",
  },
  {
    id: "nrc-boston-san-francisco-trip",
    title: "Norwegian Robotics Cluster study trip to Boston and San Francisco",
    dateLabel: "Sunday 23 – Friday 28 May 2027",
    sortDate: "2027-05-23",
    until: "2027-05-28",
    place: "Boston, San Francisco and Silicon Valley",
    summary: "Proposed programme for Norwegian Robotics Cluster members: MIT and MassRobotics, Boston Dynamics, Berkeley, Physical Intelligence, Silicon Valley company visits and a closing workshop. Visits are still to be confirmed. Robotics Norway is looking at coordinating with the trip.",
    status: "Proposed",
    href: "/projects/door-to-the-bay-area",
    hrefLabel: "Read about the Bay Area project",
  },
  {
    id: "international-drone-show-odense",
    title: "International Drone Show",
    dateLabel: "2–3 June 2027",
    sortDate: "2027-06-02",
    until: "2027-06-03",
    place: "Odense, Denmark",
    summary: "Highlighted in Robotics Norway's look at Odense Robotics and Denmark's national robotics cluster.",
    status: "Confirmed",
    href: "/news/odense-robotics-gateway",
    hrefLabel: "Read the news story",
  },
  {
    id: "look-2027-final",
    title: "LOOK 2027 final: the Norwegian lunar robot competition",
    dateLabel: "22 June 2027",
    sortDate: "2027-06-22",
    until: "2027-06-22",
    place: "Innovasjonsparken, Stavanger",
    summary: "Ten teams, two exercises. Team registration is open until 1 April 2027.",
    status: "Confirmed",
    href: "/news/look-2027",
    hrefLabel: "Read the news story",
    externalHref: "https://www.norwegianspacecluster.no/look",
    externalLabel: "LOOK at Norwegian Space Cluster",
  },
  {
    id: "veien-til-fysisk-ki",
    title: "Veien til fysisk KI, breakfast meeting",
    dateLabel: "Tuesday 1 December 2026",
    sortDate: "2026-12-01",
    until: "2026-12-01T10:00:00+01:00",
    place: "Vestlandshuset, Bergen",
    summary: "Norwegian Robotics Cluster's breakfast meeting on adaptive systems on the way to physical AI, with cases from Retrams, Zivid and TYO Automation.",
    status: "Confirmed",
    href: "/news/veien-til-fysisk-ki",
    hrefLabel: "Read the news story",
  },
  {
    id: "slush-full-stack-playbook",
    title: "The full-stack playbook, keynote by Humanoid at Slush",
    dateLabel: "19 November 2026",
    sortDate: "2026-11-19",
    until: "2026-11-19",
    place: "Slush, Helsinki",
    summary: "Artem Sokolov, founder and CEO of Humanoid, on building hardware, AI, data and deployment as one system.",
    status: "Confirmed",
    href: "/news/humanoid-full-stack-playbook",
    hrefLabel: "Read the news story",
  },
  {
    id: "slush-industrial-renaissance-summit",
    title: "Industrial Renaissance Summit at Slush",
    dateLabel: "19 November 2026",
    sortDate: "2026-11-19",
    until: "2026-11-19",
    place: "Slush, Helsinki",
    summary: "Hosted by Extantia and Google Cloud, with sessions on industrial transformation, robotics and physical AI.",
    status: "Confirmed",
    href: "/news/industrial-renaissance-summit-slush",
    hrefLabel: "Read the news story",
  },
  {
    id: "slush-look-to-norway",
    title: "Look to Norway side event at Slush",
    dateLabel: "18 November 2026",
    sortDate: "2026-11-18",
    until: "2026-11-18",
    place: "Slush, Helsinki",
    summary: "Innovation Norway's side event, where Saro Robotics, Space Lab and Andøya Space pitched.",
    status: "Confirmed",
    href: "/news/norway-on-stage-at-slush",
    hrefLabel: "Read the news story",
  },
  {
    id: "steering-group-12-november",
    title: "Robotics Norway steering group meeting",
    dateLabel: "12 November 2026",
    sortDate: "2026-11-12",
    until: "2026-11-12",
    summary: "The steering group approved the charter and started planning study trips to Grimstad, Odense, the United States and China.",
    status: "Confirmed",
    href: "/news/steering-group-meeting-12-november-2026",
    hrefLabel: "Read the news story",
  },
  {
    id: "humanoids-at-work",
    title: "Humanoids at work",
    dateLabel: "5 November 2026",
    sortDate: "2026-11-05",
    until: "2026-11-05",
    place: "Startuplab, Oslo",
    summary: "Startuplab and the IMD Alumni Club of Norway gathered business leaders, startups and robots to explore what humanoids can do at work.",
    status: "Confirmed",
    href: "/news/humanoids-at-work",
    hrefLabel: "Read the news story",
  },
  {
    id: "founding-meeting",
    title: "Robotics Norway founding meeting",
    dateLabel: "5 November 2026",
    sortDate: "2026-11-05",
    until: "2026-11-05",
    place: "StartupLab, Oslo",
    summary: "Participants met in person and online to found the Robotics Norway network and adopt its charter.",
    status: "Confirmed",
    href: "/news/robotics-norway-is-founded",
    hrefLabel: "Read the news story",
  },
  {
    id: "look-2026-final",
    title: "LOOK 2026 final: the first Norwegian lunar robot competition final",
    dateLabel: "9 June 2026",
    sortDate: "2026-06-09",
    until: "2026-06-09",
    place: "Kongsberg",
    summary: "The first LOOK final, before the competition returns in 2027.",
    status: "Confirmed",
    href: "/news/look-2027",
    hrefLabel: "Read about LOOK 2027",
    externalHref: "https://www.norwegianspacecluster.no/look",
    externalLabel: "LOOK at Norwegian Space Cluster",
  },
];

/** End of an event as a timestamp. Date-only values end at the close of that day in Oslo (UTC+1). */
export function eventEnd(event: Pick<CalendarEvent, "until">) {
  return Date.parse(event.until.length === 10 ? `${event.until}T23:59:59+01:00` : event.until);
}

export function splitEvents(now: Date = new Date()) {
  const upcoming = events
    .filter((event) => eventEnd(event) >= now.getTime())
    .sort((a, b) => a.sortDate.localeCompare(b.sortDate));
  const past = events
    .filter((event) => eventEnd(event) < now.getTime())
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate) || a.id.localeCompare(b.id));
  return { upcoming, past };
}

export function eventsPlainText() {
  return events
    .map((event) => [event.title, event.dateLabel, event.place, event.summary, event.status].filter(Boolean).join(". "))
    .join(" ");
}
