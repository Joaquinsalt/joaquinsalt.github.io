import type { HobbyInfo } from '../data/hobbyData.ts'

/* Archery. Page address: /activities/archery */

const hobby: HobbyInfo = {
  order: 1,
  title: `Archery`,
  summary: `I shot with a Long bow and a compound bow from the summer before 9th grade through 10th grade.`,
  when: `2023 – 2025`,
  facts: [
    { label: `Type`, text: `Non-school activity` },
    { label: `Bows`, text: `Long bow and compound bow` },
    { label: `When`, text: `Summer before 9th grade – 10th grade` },
  ],
  overview: `I started archery the summer before 9th grade and kept shooting through 10th grade, with both a standard bow and a compound bow. I stopped when I found out my neighborhood’s HOA doesn’t allow archery.`,
  favoritesLabel: `Bows I used`,
  favorites: [`Long bow`, `Compound bow`],
  items: [
    { title: `Two kinds of bows`,
      text: `I shot both a Long bow and a compound bow. A compound bow uses pulleys and cables, so it’s easier to hold at full draw.` },
    { title: `Practice`,
      text: `There was not bow and arrow club, so I mainly practiced at my house against the crevices in styrofoam, text on carboard from deliveries, and paper taped onto box.
      When I went to my grandparent's home in the ranch I shot the circles on heybales with my compound bow.
      .` },
    { title: `Getting better`,
      text: `I had to teach myself so I learned mainly with youtube videos starting with how to hold a bow. I would also just practice shooting the bow on targets in my backyard.` },
    { title: `Long bow vs. compound`,
      text: `At that time I was not very strong so I preferred the compound bow as it does not require that much physical strength due to the pully system, but I want to use the long bow which is one reason as to why I excercise more.` },
  ],
  next: `TODO: Would you shoot again someday (at a range or club)? Or say how archery connects to something you do now, like focus in chess or patience in hardware work.
    I would want to shoot a bow again someday at a range. Archery has taught me patience when it comes to learning a new skill as archery requires connsitency over time to improve.
    This connects to my interests in hardware because I like to learn hard things, and to learn those hard things you need to be connsistent and patient with yourself. 
  `,
  reflection: `Every missed shot taught me to subtly adjust my form just as how I use a multimeter to debug and adjust my circuits.`,
  // When you have photos, remove the // from these lines and add src (see src/projects/vla-3d-printing.tsx for an example).
  // mainPhoto: { shows: `Photo: you at full draw with your bow`, caption: `Shooting with my compound bow.` },
  photos: [
    // { shows: `Photo: your standard bow and compound bow side by side`, caption: `The two bows I shot with.` },
    // { shows: `Photo: a target with your arrows in it`, caption: `One of my better groups.` },
  ],
}

export default hobby
