import assert from "node:assert/strict";
import test from "node:test";
import { excludedMembers, internalMembers, missingDescription, publicMembers } from "../lib/members";

test("public members are the founding organisations that were present", () => {
  const names = publicMembers().map((member) => member.companyName);
  assert.deepEqual(names, [
    "3LC",
    "AI Mad Lab",
    "Alex Moltzau",
    "Arrow Electronics",
    "Ashish Rauniyar",
    "Autonomous Retail Norway AS",
    "Bjørn Lier",
    "bluZenit",
    "Casper Robotics",
    "Charlotte Heggem",
    "Dotspot",
    "Endwell",
    "Framdrift Innovasjon AS",
    "Handprint",
    "Hive Autonomy",
    "Humanoid Norge AS",
    "Humanoid.guide",
    "Inlux Robotics",
    "InMind AS",
    "Jing Lin",
    "Jona Engineering AS",
    "Kameleon Robotics",
    "Kinetic Blocks AS",
    "Kristoffer Gjerde",
    "Laksiya Balasubramaniam",
    "Lierdalen AS",
    "Lito",
    "LOOK",
    "Marselia Robotics",
    "Mechatronics Innovation Lab",
    "Necia",
    "NeuroFlex Robotics AS",
    "Norwegian Robotics Cluster",
    "O-ID",
    "OEM Automatic",
    "Oslo kommune, Sykehjemsetaten",
    "Physical Robotics",
    "Posten Bring",
    "PPM Robotics",
    "Proptonomy AS",
    "Rembrain AS",
    "ROBOXI",
    "Rolog Solutions AS",
    "Runway FBU",
    "Ruter AS",
    "Saro Robotics",
    "Sigrid Schaanning",
    "Simen Kufaas",
    "Sonair",
    "Startuplab",
    "Takt Logistikk",
    "TekView Electronics",
    "The Human Touch Robotics AS",
    "TYO Automation AS",
    "wheel.me",
    "Wybe Robotics",
  ]);
  assert.equal(names.includes("Innovation Norway"), false);
  assert.ok(names.includes("Norwegian Robotics Cluster"));
});

test("uncertain, declined, private and unknown entries are excluded", () => {
  const reasons = Object.fromEntries(
    excludedMembers().map((entry) => [entry.companyName, entry.reason]),
  );
  assert.equal(reasons["Fisker Robotics"], "Flagged uncertain.");
  assert.equal(reasons.Cognite, "Declined membership.");
  assert.equal(reasons["Laksiya Balasubramaniam"], undefined);
  assert.match(reasons["(unknown organisation)"], /unknown/i);
  assert.equal(Object.keys(reasons).length, 3);
  assert.equal(reasons["Innovation Norway"], undefined);
});

test("published websites and unconfirmed logos", () => {
  const byName = Object.fromEntries(publicMembers().map((member) => [member.companyName, member]));
  assert.equal(byName["Marselia Robotics"].website, "https://marseliarobotics.com");
  assert.equal(byName.Sonair.logoUrl, null);
  assert.equal(byName["Physical Robotics"].contactEmail, null);
  assert.equal(byName["Physical Robotics"].contactUrl, "https://www.physicalrobotics.com/contact");
  assert.equal(byName.Dotspot.description, missingDescription);
  assert.equal(byName.Dotspot.website, "https://dotspot.ai");
  assert.equal(byName["Oslo kommune, Sykehjemsetaten"].website, "https://www.oslo.kommune.no/");
  assert.equal(byName["Saro Robotics"].contactEmail, "contact@sarorobotics.com");
  assert.equal(byName["Saro Robotics"].contactPerson, null);
  assert.equal(byName["Endwell"].contactEmail, "hello@endwell.ai");
  assert.equal(byName["O-ID"].website, "https://o-id.net");
  assert.equal(byName["O-ID"].logoUrl, "/members/o-id-logo.png");
  assert.equal(byName["O-ID"].contactEmail, "contact@o-id.net");
  assert.equal(byName["O-ID"].contactPerson, null);
  assert.match(
    byName["O-ID"].description,
    /modular, field-serviceable humanoid robots/,
  );
  assert.equal(byName["Jona Engineering AS"].website, "https://jonaengineering.com");
  assert.equal(byName["Jona Engineering AS"].logoUrl, "/members/jona-logo.png");
  assert.equal(byName["Jona Engineering AS"].slug, "jona-engineering-as");
  assert.equal(byName["Jona Engineering AS"].contactEmail, null);
  assert.equal(byName["Jona Engineering AS"].contactPerson, null);
  assert.match(
    byName["Jona Engineering AS"].description,
    /data-efficient AI to clients in traditional industry and public transport/,
  );
  assert.equal(byName["TekView Electronics"].website, "https://tekview.no");
  assert.equal(byName["TekView Electronics"].logoUrl, "/members/tekview-logo.png");
  assert.equal(byName["TekView Electronics"].slug, "tekview-electronics");
  assert.equal(byName["TekView Electronics"].contactEmail, null);
  assert.equal(byName["TekView Electronics"].contactPerson, null);
  assert.match(byName["TekView Electronics"].description, /PCB design, embedded systems and power electronics/);
  assert.equal(byName["InMind AS"].website, "https://www.inmind.no/");
  assert.equal(byName["InMind AS"].logoUrl, "/members/inmind-logo.svg");
  assert.equal(byName["InMind AS"].slug, "inmind-as");
  assert.equal(byName["InMind AS"].contactEmail, null);
  assert.equal(byName["InMind AS"].contactPerson, null);
  assert.match(byName["InMind AS"].description, /two-handed learning robot|Ingo, a two-handed/);
  assert.equal(byName["TYO Automation AS"].website, "https://tyo-automation.com/");
  assert.equal(byName["TYO Automation AS"].logoUrl, "/members/tyo-automation-logo.svg");
  assert.equal(byName["TYO Automation AS"].slug, "tyo-automation-as");
  assert.equal(byName["TYO Automation AS"].contactEmail, "TYO@tyo-automation.com");
  assert.equal(byName["TYO Automation AS"].contactPerson, null);
  assert.match(byName["TYO Automation AS"].description, /ABB Robotics partner/);
  assert.equal(byName["NeuroFlex Robotics AS"].website, "https://www.neuroflexrobotics.com/");
  assert.equal(byName["NeuroFlex Robotics AS"].logoUrl, "/members/neuroflex-robotics-logo.svg");
  assert.equal(byName["NeuroFlex Robotics AS"].slug, "neuroflex-robotics-as");
  assert.equal(byName["NeuroFlex Robotics AS"].contactEmail, "contact@neuroflexrobotics.com");
  assert.equal(byName["NeuroFlex Robotics AS"].contactPerson, null);
  assert.match(byName["NeuroFlex Robotics AS"].description, /Voleris One/);
  assert.equal(byName["The Human Touch Robotics AS"].website, "https://www.thtrobotics.com/");
  assert.equal(byName["The Human Touch Robotics AS"].logoUrl, "/members/thtrobotics-logo.svg");
  assert.equal(byName["The Human Touch Robotics AS"].slug, "the-human-touch-robotics-as");
  assert.equal(byName["The Human Touch Robotics AS"].contactEmail, null);
  assert.equal(byName["The Human Touch Robotics AS"].contactUrl, "https://www.thtrobotics.com/get-started");
  assert.equal(byName["The Human Touch Robotics AS"].contactPerson, null);
  assert.match(byName["The Human Touch Robotics AS"].description, /Noyce/);
  assert.equal(byName["Rolog Solutions AS"].website, "https://rolog.no/");
  assert.equal(byName["Rolog Solutions AS"].logoUrl, "/members/rolog-logo.png");
  assert.equal(byName["Rolog Solutions AS"].slug, "rolog-solutions-as");
  assert.equal(byName["Rolog Solutions AS"].contactEmail, null);
  assert.equal(byName["Rolog Solutions AS"].contactUrl, "https://rolog.no/kontakt");
  assert.equal(byName["Rolog Solutions AS"].contactPerson, null);
  assert.match(byName["Rolog Solutions AS"].description, /markerless 3D SLAM/);
  assert.equal(byName["wheel.me"].membershipType, "organisation");
  assert.equal(byName["wheel.me"].website, "https://www.wheel.me/");
  assert.equal(byName["wheel.me"].logoUrl, "/members/wheelme-logo.svg");
  assert.equal(byName["wheel.me"].slug, "wheel-me");
  assert.equal(byName["wheel.me"].contactEmail, "contact@wheel.me");
  assert.equal(byName["wheel.me"].contactUrl, null);
  assert.equal(byName["wheel.me"].contactPerson, null);
  assert.match(byName["wheel.me"].description, /world's first autonomous wheel/);
  assert.equal(byName["Humanoid Norge AS"].membershipType, "organisation");
  assert.equal(byName["Humanoid Norge AS"].website, "https://humanoidnorge.no");
  assert.equal(byName["Humanoid Norge AS"].logoUrl, "/members/humanoid-norge-logo.png");
  assert.equal(byName["Humanoid Norge AS"].slug, "humanoid-norge-as");
  assert.equal(byName["Humanoid Norge AS"].contactEmail, null);
  assert.equal(byName["Humanoid Norge AS"].contactPerson, null);
  assert.match(byName["Humanoid Norge AS"].description, /humanoid robot with its own pilot/);
  assert.equal(byName["Lierdalen AS"].website, "https://www.karakterloftet.no");
  assert.equal(byName["Lierdalen AS"].logoUrl, null);
  assert.equal(byName["Lierdalen AS"].slug, "lierdalen-as");
  assert.equal(byName["Lierdalen AS"].contactEmail, null);
  assert.equal(byName["Lierdalen AS"].contactPerson, null);
  assert.match(byName["Lierdalen AS"].description, /Karakterløftet, an AI learning platform/);
  assert.equal(byName["Kinetic Blocks AS"].contactEmail, "sales@kineticblocks.com");
  assert.equal(byName["Laksiya Balasubramaniam"].membershipType, "individual");
  assert.equal(byName["Kristoffer Gjerde"].membershipType, "individual");
  assert.equal(byName["Alex Moltzau"].membershipType, "individual");
  assert.equal(byName["Sigrid Schaanning"].membershipType, "individual");
  assert.equal(byName["Laksiya Balasubramaniam"].affiliation, "Industrial Product Developer, Robotics and AI");
  assert.equal(byName["Kristoffer Gjerde"].affiliation, "Director, Strategic Accounts, Cognite");
  assert.equal(byName["Sigrid Schaanning"].affiliation, "Senior Software Engineer & Technical Project Leader, Cognite");
  assert.equal(byName["Sigrid Schaanning"].slug, "sigrid-schaanning");
  assert.equal(byName["Sigrid Schaanning"].contactEmail, null);
  assert.equal(byName["Sigrid Schaanning"].contactPerson, null);
  assert.equal(byName["Sigrid Schaanning"].website, null);
  assert.equal(byName["Bjørn Lier"].membershipType, "individual");
  assert.equal(byName["Bjørn Lier"].affiliation, "Founder, Revenue Connect");
  assert.equal(byName["Bjørn Lier"].slug, "bjorn-lier");
  assert.equal(byName["Bjørn Lier"].contactEmail, null);
  assert.equal(byName["Bjørn Lier"].contactPerson, null);
  assert.equal(byName["Bjørn Lier"].website, "https://revenueconnect.no");
  assert.match(
    byName["Bjørn Lier"].description,
    /helps robotics and industrial technology companies with go-to-market and sales/,
  );
  assert.equal(byName["Ashish Rauniyar"].membershipType, "individual");
  assert.equal(byName["Ashish Rauniyar"].affiliation, "Research Scientist, SINTEF Digital, Trondheim");
  assert.equal(byName["Ashish Rauniyar"].slug, "ashish-rauniyar");
  assert.equal(byName["Ashish Rauniyar"].contactEmail, null);
  assert.equal(byName["Ashish Rauniyar"].contactPerson, null);
  assert.equal(byName["Ashish Rauniyar"].website, "https://www.sintef.no/en/all-employees/employee/ashish.rauniyar/");
  assert.match(
    byName["Ashish Rauniyar"].description,
    /trustworthy and secure AI for autonomous systems and networks/,
  );
  assert.equal(
    byName["Alex Moltzau"].affiliation,
    "The Norwegian Government AI Unit; Visiting Policy Fellow at the University of Cambridge",
  );
  assert.equal(byName["Alex Moltzau"].website, "https://www.csap.cam.ac.uk/network/alex-moltzau/");
  assert.equal(byName["Alex Moltzau"].contactEmail, null);
  assert.equal(byName["Alex Moltzau"].contactPerson, null);
  assert.equal(byName.Cognite, undefined);
});

test("public organisation cards expose only generic company contacts, never a person", () => {
  const personal = [
    "lars.fredrik@kineticblocks.com",
    "kristian@startuplab.no",
    "ingeborg@sarorobotics.com",
    "crokseth@gmail.com",
    "marcus.horn@dotspot.ai",
    "lone@marseliarobotics.com",
    "hanna@runwayfbu.com",
    "per.arne.jensen@3lc.ai",
    "trygve.thomessen@ppm.no",
    "thomas@lito.so",
    "er@necia.no",
    "julian@wybe.me",
    "oskar.mykland@hiveautonomy.no",
    "magnus@roboxi.com",
    "Jayant@mil-as.no",
    "tor@sonair.com",
    "lars.kjelling@kameleongruppen.no",
    "vibeke.harlem@ruter.no",
    "johnny.advocaat@sye.oslo.kommune.no",
    "camilla.de.verdier@bring.com",
    "vidar@robotcluster.no",
    "emil@aimadlab.com",
    "geir.haugum@innovationnorway.no",
    "gjermund@taktlogistikk.no",
    "Arve.Martinsen@bluzenit.com",
    "morzhakov@rembrain.ai",
    "mattias.andersson@oemautomatic.se",
    "courtney@autonomousretailnorway.no",
    "laksiyab@gmail.com",
    "kristoffer.gjerde@cognite.com",
    "alex.moltzau@gmail.com",
    "stian@o-id.net",
    "rl@jonaengineering.com",
    "robinliebert@onmail.com",
    "anas@tekview.no",
    "tekviewelectronics@outlook.com",
    "sigrid.schaanning@cognite.com",
    "bjorn@revenueconnect.no",
    "ashish.rauniyar@sintef.no",
    "trym@lierdalen.no",
    "fredrik.storflor@inmind.no",
    "sth@tyo-automation.com",
    "jakob.thygesen.saur@neuroflexrobotics.com",
    "jakob@neuroflexrobotics.com",
    "andrija@thtrobotics.com",
    "halldor@rolog.no",
    "charlotte@wheel.me",
    "ingulf@humanoidnorge.no",
    "cla@kpb.no",
    "simen@oivi.co",
  ].map((email) => email.toLowerCase());

  for (const member of publicMembers()) {
    assert.equal(member.contactPerson, null, member.companyName);
    if (member.membershipType === "individual") {
      assert.equal(member.contactEmail, null, member.companyName);
      assert.equal(member.contactUrl, null, member.companyName);
      continue;
    }
    if (member.contactEmail) {
      assert.equal(personal.includes(member.contactEmail.toLowerCase()), false, member.contactEmail);
      assert.equal(member.contactUrl, null, member.companyName);
    }
  }
});

test("internal source contacts are still available for admin export", () => {
  const byName = Object.fromEntries(internalMembers().map((member) => [member.companyName, member]));
  assert.equal(byName["Saro Robotics"].contactEmail, "ingeborg@sarorobotics.com");
  assert.equal(byName["Saro Robotics"].contactPerson, "Ingeborg Sofie Bogen");
  assert.equal(byName["Kinetic Blocks AS"].contactEmail, "lars.fredrik@kineticblocks.com");
  assert.equal(byName["Laksiya Balasubramaniam"].contactEmail, "laksiyab@gmail.com");
  assert.equal(byName["Alex Moltzau"].contactEmail, "alex.moltzau@gmail.com");
  assert.equal(byName["Alex Moltzau"].contactPerson, "Alex Moltzau");
  assert.equal(byName["TekView Electronics"].contactPerson, "Anas Aldabbagh");
  assert.equal(byName["TekView Electronics"].contactEmail, "anas@tekview.no");
  assert.equal(byName["Sigrid Schaanning"].contactPerson, "Sigrid Schaanning");
  assert.equal(byName["Sigrid Schaanning"].contactEmail, "sigrid.schaanning@cognite.com");
  assert.equal(byName["Bjørn Lier"].contactPerson, "Bjørn Lier");
  assert.equal(byName["Bjørn Lier"].contactEmail, "bjorn@revenueconnect.no");
  assert.equal(byName["Lierdalen AS"].contactPerson, "Trym");
  assert.equal(byName["Lierdalen AS"].contactEmail, "trym@lierdalen.no");
  assert.equal(byName["InMind AS"].contactPerson, "Fredrik Storflor Moen");
  assert.equal(byName["InMind AS"].contactEmail, "fredrik.storflor@inmind.no");
  assert.equal(byName["TYO Automation AS"].contactPerson, "Sturle Haaland");
  assert.equal(byName["TYO Automation AS"].contactEmail, "sth@tyo-automation.com");
  assert.equal(byName["NeuroFlex Robotics AS"].contactPerson, "Jakob Thygesen Saur");
  assert.equal(byName["NeuroFlex Robotics AS"].contactEmail, "jakob.thygesen.saur@neuroflexrobotics.com");
  assert.equal(byName["The Human Touch Robotics AS"].contactPerson, "Andrija Milojevic");
  assert.equal(byName["The Human Touch Robotics AS"].contactEmail, "andrija@thtrobotics.com");
  assert.equal(byName["Rolog Solutions AS"].contactPerson, "Halldor Arnarson");
  assert.equal(byName["Rolog Solutions AS"].contactEmail, "halldor@rolog.no");
  assert.equal(byName["wheel.me"].contactPerson, "Charlotte Heggem");
  assert.equal(byName["wheel.me"].contactEmail, "charlotte@wheel.me");
  assert.equal(byName["Ashish Rauniyar"].contactPerson, "Ashish Rauniyar");
  assert.equal(byName["Ashish Rauniyar"].contactEmail, "ashish.rauniyar@sintef.no");
  assert.equal(byName["Innovation Norway"], undefined);
});

test("Jing Lin is published as an individual member without contact details", () => {
  const byName = Object.fromEntries(publicMembers().map((member) => [member.companyName, member]));
  const jing = byName["Jing Lin"];
  assert.ok(jing);
  assert.equal(jing.membershipType, "individual");
  assert.equal(jing.affiliation, "Founder and CEO, ClarityChain");
  assert.equal(jing.slug, "jing-lin");
  assert.equal(jing.contactEmail, null);
  assert.equal(jing.contactPerson, null);
  assert.equal(jing.website, "https://claritychain.ai");
  assert.equal(jing.linkedinUrl, "https://www.linkedin.com/in/linjing198/");
  assert.match(jing.description, /Founder and CEO of ClarityChain/);
});

test("individual members link only confirmed LinkedIn profiles", () => {
  const byName = Object.fromEntries(publicMembers().map((member) => [member.companyName, member]));
  assert.equal(byName["Laksiya Balasubramaniam"].linkedinUrl, "https://www.linkedin.com/in/laksiya-balasubramaniam/");
  assert.equal(byName["Alex Moltzau"].linkedinUrl, "https://www.linkedin.com/in/alexandermoltzau/");
  assert.equal(byName["Ashish Rauniyar"].linkedinUrl, "https://www.linkedin.com/in/ashish-rauniyar-phd-99988218/");
  assert.equal(byName["Kristoffer Gjerde"].linkedinUrl, "https://www.linkedin.com/in/kristoffergjerde/");
  assert.equal(byName["Sigrid Schaanning"].linkedinUrl, "https://www.linkedin.com/in/sigrid-kj%C3%B8nn%C3%B8-schaanning/");
  assert.equal(byName["Bjørn Lier"].linkedinUrl, "https://www.linkedin.com/in/bj%C3%B8rnlier/");
  for (const member of publicMembers()) {
    if (member.membershipType !== "individual") assert.equal(member.linkedinUrl, null, member.companyName);
    if (member.linkedinUrl) assert.match(member.linkedinUrl, /^https:\/\/www\.linkedin\.com\/in\//, member.companyName);
  }
});

test("Charlotte Heggem is published as an individual member without contact details", () => {
  const byName = Object.fromEntries(publicMembers().map((member) => [member.companyName, member]));
  const charlotte = byName["Charlotte Heggem"];
  assert.ok(charlotte);
  assert.equal(charlotte.membershipType, "individual");
  assert.equal(charlotte.affiliation, "Head of Robotics, wheel.me");
  assert.equal(charlotte.slug, "charlotte-heggem");
  assert.equal(charlotte.contactEmail, null);
  assert.equal(charlotte.contactPerson, null);
  assert.equal(charlotte.website, "https://www.wheel.me/");
  assert.equal(charlotte.linkedinUrl, "https://www.linkedin.com/in/charlotteheggem/");
  assert.match(charlotte.description, /autonomous wheels that turn existing carts/);
  const published = JSON.stringify(publicMembers());
  assert.equal(published.includes("charlotte@wheel.me"), false);
  assert.equal(/415\s?75\s?531/.test(published), false);
});

test("Simen Kufaas is published as an individual member without contact details", () => {
  const byName = Object.fromEntries(publicMembers().map((member) => [member.companyName, member]));
  const simen = byName["Simen Kufaas"];
  assert.ok(simen);
  assert.equal(simen.membershipType, "individual");
  assert.equal(simen.affiliation, "Head of Growth, Oivi AS");
  assert.equal(simen.slug, "simen-kufaas");
  assert.equal(simen.contactEmail, null);
  assert.equal(simen.contactPerson, null);
  assert.equal(simen.website, "https://www.oivi.co");
  assert.equal(simen.linkedinUrl, "https://www.linkedin.com/in/simenkufaas/");
  assert.match(simen.description, /Oivi AS/);
  const published = JSON.stringify(publicMembers());
  assert.equal(published.includes("simen@oivi.co"), false);
});
