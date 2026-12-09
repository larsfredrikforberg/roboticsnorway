/**
 * Public interviews.
 *
 * These pages are open at /interviews/<slug>, listed in the sitemap and the site search corpus, and
 * indexable by search engines. They are deliberately NOT part of content/news.ts, so they never
 * appear on the News index, the homepage Latest news, the RSS feed, the navigation or the footer.
 * Do not import this file from those places.
 */

export type InterviewLink = {
  label: string;
  href: string;
};

export type InterviewBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "question"; text: string }
  | { type: "answer"; paragraphs: string[] };

export type Interview = {
  slug: string;
  title: string;
  /** Calendar date of the conversation, YYYY-MM-DD. */
  date: string;
  /** Line shown under the date, e.g. the format and interviewer. */
  byline: string;
  intro: string[];
  blocks: InterviewBlock[];
  /** Public pages used for the biographical introduction. */
  sources: InterviewLink[];
  /** Short note on how the text was produced. */
  note: string;
};

const q = (text: string): InterviewBlock => ({ type: "question", text });
const a = (...paragraphs: string[]): InterviewBlock => ({ type: "answer", paragraphs });
const h = (text: string): InterviewBlock => ({ type: "heading", text });

export const interviews: Interview[] = [
  {
    slug: "konstantinos-alexis-3f9a7c",
    title: "Konstantinos Alexis on one brain for every robot",
    date: "2026-12-09",
    byline: "Interview by Lars-Fredrik Forberg, Robotics Norway · Video call",
    intro: [
      "Konstantinos (Kostas) Alexis is a full professor at the Department of Engineering Cybernetics at NTNU in Trondheim, where he heads the Autonomous Robots Lab. He is the leader of the Norwegian Centre for Embodied AI (NCEI), one of Norway's six national AI centres, funded by the Research Council of Norway.",
      "His research is about what the lab calls resilient robotic autonomy: robots that can navigate, map and work in extreme and perceptually degraded environments, from underground mines and industrial facilities to forests. His research areas include robot control, path planning and simultaneous localization and mapping (SLAM), with a strong emphasis on field robotics. He has been principal investigator on major international projects, including Team CERBERUS in the DARPA Subterranean Challenge.",
      "Before joining NTNU he was an associate professor at the University of Nevada, Reno, and a senior researcher at the Autonomous Systems Lab at ETH Zurich. He received his PhD in unmanned systems control from the University of Patras in Greece. His lab has released the open-source Unified Autonomy Stack, a software stack for resilient navigation across robot types, and he is one of the authors of NVIDIA's Isaac Lab robot learning framework.",
      "Robotics Norway spoke with Kostas on 9 December 2026, in a short introductory call between two of his meetings. Here he explains what the national centre is trying to build, why his lab does not make humanoids, how he sees the market for robot intelligence consolidating, and where simulation and games meet.",
    ],
    blocks: [
      h("The national centre for embodied AI"),
      q("What is the Norwegian Centre for Embodied AI?"),
      a(
        "It is the national centre for robotics, funded by the Research Council of Norway as one of the AI centres. It is a reasonable project, not a huge one: roughly 25 to 30 million euros in total funding, around 300 million kroner.",
        "What it is about is generic methods for autonomy. Long story short, it follows the direction research is moving in now: can you make generalist functionality that guides all robots, drives all robots, and works with different manipulators? Because there is a budget involved, the goal is not to make it as broad as possible.",
      ),
      q("Who is part of it?"),
      a(
        "There are 16 partners. Some are universities: NTNU, the University of Oslo, Tromsø and OsloMet. Some are research institutions, FFI and SINTEF. And then there are companies, Kongsberg Defence & Aerospace for some of the activities, and companies like Scout and Eelume. I am sure you know some of them.",
      ),

      h("The researcher and the lab"),
      q("Tell me about yourself and the lab."),
      a(
        "I am a professor of robotics at NTNU. I have been in Norway for six years; before that I was in the US. We have several activities in the lab. Some of the people from the lab have started companies, but none of them stay in Norway. Most people go abroad, and most also work abroad afterwards, mostly in the United States, I guess because the funding is so good.",
      ),
      q("What does the lab work on?"),
      a(
        "We have two branches of research. The first is what we call unified autonomy. You can search for it online. We have it on legged robots, on flying robots and on underwater robots. It is the idea of one brain: one big software stack that handles all of them. We also try to train generalist policies, and that is going on as well.",
        "The second is robotics in extreme environments: underground, oil and gas, ballast tanks, deep forest, snow and so on. So the identity of the lab is: can you have resilient autonomy in different environments, and can you have autonomy across robot configurations?",
      ),
      q("Do you build the robots too?"),
      a(
        "When it comes to designing robots, we mostly design flying ones. I started with flying robots when I was very young, around 21 years old, so we still design a lot of those, from fixed-wing aircraft to multirotors to solar-powered aircraft. But humanoids, no.",
      ),

      h("Why the lab does not build humanoids"),
      q("What hardware do you have access to? Do you buy humanoids from China?"),
      a(
        "We do not do much with humanoids. We have a Unitree, but personally I try to do things where I can be academically better than the competition. There is no point in this space in doing what others already do, so I do not find much value in trying to make a humanoid walk. Unitree does that.",
        "We mostly use the Unitree as one more platform to integrate the same software stack we use for drones. And when someone comes to me with an idea to make a new humanoid, I tell them it is typically very hard, because it is very difficult to get the actuators and things like that right.",
      ),

      h("Data, China and reinforcement learning"),
      q("Where does the data for training robots come from?"),
      a(
        "I would make two main points. The first is that China actually has the data for the industrial part. Many European companies have ideas that they will collect data, but they do not really have it, because they do not have the manufacturing.",
        "Perhaps the solution, if you do not have the data, is to do more reinforcement learning. That sits alongside the supervised training part, of course.",
      ),

      h("Integrators, consolidation and moats"),
      q("Do you see integrators coming in to bring robots, for example from China, to industry?"),
      a(
        "Chinese companies already reach out to small European companies to become integrators for them. That is standard.",
        "Then there are companies that do it a bit more elegantly. They use whatever unsupervised data exists, train a big model on a huge corpus of data, something like a VLA, and then fine-tune. That is a long discussion, but companies like Physical Intelligence will do it better than anyone, so this approach is very transient and short-lived. If it is a matter of data scaling, it scales with the size of the company.",
        "Others do it differently: they design the manipulator and tailor it to a task. Once you do that correctly it becomes much more competitive, because you offer something unique.",
        "Long story short, I do not think we are going to have a galaxy of 20 Norwegian companies and a thousand German ones, all small and each handling a few customers. Soon we will have a few companies handling a very large number of customers. So for whoever enters this space now with this approach, the goal will be to win contracts so that they can sell the company in the next round.",
      ),
      q("Every company that does physical work will have to document what it does in a new way, in order to train robots later. Does that change the picture?"),
      a(
        "There was always a stage of fine-tuning to the particular customer, but it is easy to fine-tune if you already have a very robust model. So I think the core moat is who has the robust model. The second core moat is who has a lot of customer contracts, and with them data. Naturally both of them scale with size and market cap.",
      ),

      h("Oil and gas, warehouses and the window ahead"),
      q("Where could Norwegian companies find room?"),
      a(
        "There will be some unique industries for Norway, perhaps oil and gas could be one. But there are companies in that space already, like ANYbotics and others, so there might be some unique data of that nature.",
        "Warehouses are much more generic. They can be automated more or less in the same way across different warehouses, and there are more established practices. Amazon's Kiva robots, for example, have worked in many diverse warehouses, so it is not an easy problem. My only comment is that it is a problem that favours scale. It is also not contentious geopolitically, so it is very open to the Chinese market. Other domains are more geopolitically sensitive, and therefore there is more protection around them.",
      ),
      q("I think there is a window of at least 24 months in which startups can do a lot in this field."),
      a(
        "Yes, exactly. I think the next two or three years are going to be very fruitful. After that it is going to get more challenging.",
      ),

      h("Models, NVIDIA and synthetic data"),
      q("Do you train your own models? Is it research, assignments from industry, or do you work with the labs in the Bay Area?"),
      a(
        "We do a lot of things. We collaborate with NVIDIA; we work with them on most of their fluid dynamics and hydrodynamics, the aero-hydro packages. I am one of the co-authors of NVIDIA's Isaac Lab simulator.",
        "We have collaborations with industry, and sometimes direct contracts. But most of the grants we run in the lab are government funded: the Research Council grant for the AI centre, and some European grants. A lot of them involve industry partners, but they are typically research grants. So in most of them we do not use customer data for training.",
        "We typically train on synthetic data, or on data the lab collects for the purpose. At one point we licensed some data to a company that wanted it, but most of the time it stays in research.",
      ),
      q("Do you use Isaac Sim, or do you have your own simulator?"),
      a(
        "We use Isaac, because we also co-develop there. If you go to the Isaac repository and look at the flying robot classes, they come from the lab. New releases are coming. We are also creating underwater systems now, and I think NVIDIA will release them in about six months. So we stay with Isaac because it is good, and because NVIDIA is good to collaborate with.",
      ),

      h("Games and simulation"),
      q("Simulation is for researchers; gaming is for everyone. Could part of the simulation move into games?"),
      a(
        "I think it is a great space. Games and simulation are very close to each other. What matters for robotics is that the physics engine running underneath is a good one.",
        "Gaming has very good physics engines most of the time, though not for everything. It has not been an interest of gaming so far to get extremely high-fidelity behaviour, for example for touching soft objects. So at some point it will either be very realistic games with physics results coming from the scientific simulation community, or perhaps games created directly in the scientific simulators. I think the second will probably happen more and more, driven by big companies.",
      ),

      h("Working together"),
      q("How can Robotics Norway and the centre work together?"),
      a(
        "As long as it is a networking activity, I have nothing against it. I will forward the Robotics Norway website to people in our network and to the centre, purely as information. It is not a decision or anything like that.",
        "We also have an internal newsletter, so what you send can go into that and be forwarded around the dates you give. And it could be relevant to reach out to the student communities for robotics at NTNU; many of those students go directly into companies.",
      ),
    ],
    sources: [
      { label: "Konstantinos Alexis, NTNU profile", href: "https://www.ntnu.edu/employees/konstantinos.alexis" },
      { label: "Autonomous Robots Lab, NTNU", href: "https://www.autonomousrobotslab.com/" },
      { label: "Norwegian Centre for Embodied AI, NTNU", href: "https://www.ntnu.edu/ncei" },
      { label: "Unified Autonomy Stack", href: "https://ntnu-arl.github.io/unified_autonomy_stack/" },
      { label: "Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning (arXiv)", href: "https://arxiv.org/abs/2511.04831" },
    ],
    note: "The introduction is based on the public pages listed below. The answers are Kostas Alexis's own words from the call, edited for length and clarity; questions have been condensed from the conversation.",
  },
];

export function getInterview(slug: string) {
  return interviews.find((interview) => interview.slug === slug) ?? null;
}

/** Plain text of an interview, for the site search corpus. */
export function interviewPlainText(interview: Interview) {
  const parts = [...interview.intro];
  for (const block of interview.blocks) {
    if (block.type === "answer") parts.push(...block.paragraphs);
    else parts.push(block.text);
  }
  parts.push(...interview.sources.map((source) => source.label));
  return parts.join("\n\n");
}
