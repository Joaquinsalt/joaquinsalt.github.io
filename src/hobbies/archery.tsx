import type { HobbyInfo } from '../data/hobbyData.ts'

/* Archery. Page address: /activities/archery */

const hobby: HobbyInfo = {
  order: 1,
  title: `Archery`,
  summary: `I shot with a longbow and a compound bow from the summer before 9th grade through 10th grade.`,
  when: `2023 – 2025`,
  facts: [
    { label: `Type`, text: `Non-school activity` },
    { label: `Bows`, text: `Longbow and compound bow` },
    { label: `When`, text: `Summer before 9th grade – 10th grade` },
  ],
  overview: `I started archery the summer before 9th grade and kept shooting through 10th grade, with both a longbow and a compound bow. I stopped when I found out my neighborhood’s HOA doesn’t allow archery.`,
  favoritesLabel: `Bows I used`,
  favorites: [`Longbow`, `Compound bow`],
  items: [
    { title: `Two kinds of bows`,
      text: `I shot both a longbow and a compound bow. A compound bow uses pulleys (called cams) and cables that take most of the weight off your fingers at full draw, so it’s easier to hold steady while you aim.` },
    { title: `Practice`,
      text: `There was no archery club near me, so I mainly practiced at home, shooting at blocks of styrofoam, cardboard boxes from deliveries, and paper targets taped onto boxes. When I visited my grandparents’ ranch, I shot at targets on hay bales with my compound bow.` },
    { title: `Getting better`,
      text: `I taught myself, mainly from YouTube videos, starting with how to hold a bow. Then I practiced by shooting at targets in my backyard.` },
    { title: `Longbow vs. compound bow`,
      text: `At the time I wasn’t very strong, so I preferred the compound bow, since its pulley system means it takes much less strength to hold at full draw. I want to shoot the longbow well, which is one reason I exercise more now.` },
  ],
  next: `I’d like to shoot again someday at a range. Archery taught me patience when learning a new skill, because getting better takes consistency over time. That connects to my interest in hardware: I like learning hard things, and learning hard things takes being consistent and patient with yourself.`,
  reflection: `Every missed shot taught me to make small adjustments to my form, the same way I use a multimeter to find a problem in a circuit and adjust it.`,
  // When you have photos, remove the // from these lines and add src (see src/projects/vla-3d-printing.tsx for an example).
  // mainPhoto: { shows: `Photo: you at full draw with your bow`, caption: `Shooting with my compound bow.` },
  photos: [
    // { shows: `Photo: your longbow and compound bow side by side`, caption: `The two bows I shot with.` },
    // { shows: `Photo: a target with your arrows in it`, caption: `One of my better groups.` },
  ],
}

export default hobby
