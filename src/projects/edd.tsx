import type { ProjectInfo } from '../data/projectData.ts'
// My CAD drawing from the EDD slides (12/7/2026)
import cadDrawing from '../assets/edd-atlaspoint/cad-drawing.webp'

/* Engineering Design and Development (EDD): AtlasPoint
   Page address: /projects/edd   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'School' }], // which list pages it shows on (the first one is where its page lives)
  order: 4, // position on those lists (lower = higher up)
  code: `U5`,
  label: `School project · EDD`,
  title: `AtlasPoint`,
  subtitle: `A Bluetooth badge and room gateway system that shows which room a person is in, live, built by my four-member EDD team, HEILOS.`,
  status: 'in progress',
  facts: [
    { label: `Class`, text: `Engineering Design and Development (EDD)` },
    { label: `Team`, text: `HEILOS, four members` },
    { label: `My role`, text: `Hardware and hardware research; lead CAD designer` },
    { label: `Dates`, text: `Aug 2026 – Present` },
  ],
  overview:
    `Schools and workplaces still find people the old way: intercom pages, two-way radios and staff walking the halls. In most schools, no one can see where a specific student or employee is at a given time. For Engineering Design and Development, my team, HEILOS, designed AtlasPoint. Each person wears a card beacon on a lanyard that broadcasts its ID about once a second. A gateway in every room and hallway section hears nearby badges and measures their signal strength, and a server picks the gateway that hears each badge strongest. The front office and first responders search a name on a live map and see the room. I handled the hardware: researching and choosing the badges and gateways, and leading the CAD design.`,
  purpose:
    `When someone can’t be found, every minute matters: a parent waiting at pickup, a student the nurse needs, or a teacher who pressed a panic button. Thirteen states, including Texas, have passed Alyssa’s Law, which requires silent alarms that reach first responders, so schools are already expected to know where help is needed. AtlasPoint turns a building-wide search into one lookup, using low-cost Bluetooth hardware a district can afford.`,
  challenge: {
    users: `The front office and first responders, finding students and staff inside a school during operating hours.`,
    constraints: [
      { title: `Accuracy: ≤ 3 m`, text: `Room-level. The strongest gateway in the room wins, and walls weaken the next room’s signal by 3–15 dB.` },
      { title: `Speed: ≤ 30 s`, text: `Badges broadcast every second and the server averages 5 readings, about 5–10 seconds.` },
      { title: `Coverage: ≥ 95%`, text: `A gateway in every room, plus one about every 15 m of hallway, gym and stairs.` },
      { title: `Cost: ≤ $10 per person per year`, text: `For 800 people: 60 gateways at $89 plus 800 badges at $10, over 3 years, is about $5.56 per person per year.` },
      { title: `Install: ≤ 40 labor-hours`, text: `Gateways plug in and screw to the wall: 60 at about 15 minutes each is about 15 hours.` },
      { title: `Privacy: 4 of 4 controls`, text: `On only during school hours, room-level only, staff-only map, and no location history kept.` },
    ],
  },
  items: [
    { title: `Hardware research`,
      text: `Researched Bluetooth hardware and chose the parts: a Bluetooth gateway for each room and a card beacon for each person.` },
    { title: `Bill of materials`,
      text: `Built the prototype’s bill of materials: 4 gateways and 10 card beacons, $456 total.` },
    { title: `CAD design`,
      text: `As lead CAD designer, I designed the badge holder and the gateway wall mount, which will be 3D printed and fit-checked in the spring.` },
    { title: `Comparing ideas`,
      text: `With my team, compared five ideas (Wi-Fi phone tracking, RFID door readers, QR check-in, cameras with face ID, and Bluetooth badges) and scored existing products in a decision matrix. AtlasPoint scored highest, 25 out of 30.` },
  ],
  partsLabel: `Bill of materials (prototype)`,
  parts: [
    { label: `Bluetooth gateway`, text: `MOKOSMART · 4 × $89.00 = $356` },
    { label: `Card beacon`, text: `minewstore · 10 × $10.00 = $100` },
    { label: `Total`, text: `$456` },
  ],
  results: {
    expected: [
      `Find a person’s room in 30 seconds or less, within 3 m`,
      `Cover at least 95% of the floor for under $10 per person per year`,
      `All targets are design estimates, measured during spring testing`,
    ],
    sofar: [
      `Researched the problem, existing products and a related patent`,
      `Chose the design with a decision matrix`,
      `Chose the hardware and built the bill of materials`,
      `Finished the CAD for the badge holder and gateway mount`,
      `Hardware complete; only the software is left`,
    ],
  },
  skills: ['Hardware research', 'Bill of materials', 'CAD modeling', 'Bluetooth Low Energy (BLE)', 'Engineering design process', 'Teamwork'],
  timeline: [
    { when: `Aug 2026`, what: `Formed team HEILOS and started researching the problem`, done: true },
    { when: `Dec 2026`, what: `Presented our research, design and bill of materials`, done: true },
    { when: `Dec 2026`, what: `Finished the hardware: parts chosen, bill of materials and CAD complete`, done: true },
    { when: `Spring 2027`, what: `Software: set up the gateways and server and build the live map dashboard`, done: false },
    { when: `Spring 2027`, what: `Install in a test wing; test accuracy, speed and battery; present final results`, done: false },
  ],
  // No photos yet. When you have one, remove the // from the line below and point src at it.
  // mainPhoto: { shows: `Photo: your team with a badge or gateway prototype`, caption: `Team HEILOS working on AtlasPoint.` },
  photos: [
    { src: cadDrawing, fit: 'contain', shows: `Joaquin’s CAD drawing for AtlasPoint, with top, side and 3D views and dimensions in millimeters`, caption: `My CAD drawing for AtlasPoint (Dec 7, 2026).` },
    // { shows: `Screenshot: your CAD model of the badge holder or gateway mount`, caption: `My CAD design for the gateway mount.` },
  ],
  dates: `Aug 2026 – Present`,
  reflection: `Researching the hardware taught me to compare parts against our design criteria (accuracy, cost, coverage and privacy) instead of picking the first option I found. I learned that Bluetooth signal strength (RSSI) drops with distance and through walls, which is why AtlasPoint puts a gateway in every room and picks the one that hears each badge the strongest. Leading the CAD design taught me to design around real part dimensions, so the badge holder and gateway mount actually fit when we 3D print them.`,
  nextStep: `With the hardware done, our team is moving on to the software: setting up the gateways and server and building the live map dashboard. Then we’ll install and test AtlasPoint in a test wing in Spring 2027.`,
}

export default project
