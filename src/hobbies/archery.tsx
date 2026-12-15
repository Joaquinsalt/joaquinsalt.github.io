import type { HobbyInfo } from '../data/hobbyData.ts'

/* Archery. Page address: /activities/archery */

const hobby: HobbyInfo = {
  order: 1,
  title: `Archery`,
  summary: `I shot with a standard bow and a compound bow from the summer before 9th grade through 10th grade.`,
  when: `2023 – 2025`,
  facts: [
    { label: `Type`, text: `Non-school activity` },
    { label: `Bows`, text: `Standard bow and compound bow` },
    { label: `When`, text: `Summer before 9th grade – 10th grade` },
  ],
  overview: `I started archery the summer before 9th grade and kept shooting through 10th grade, with both a standard bow and a compound bow. I stopped when I found out my neighborhood’s HOA doesn’t allow archery.`,
  favoritesLabel: `Bows I used`,
  favorites: [`Standard bow`, `Compound bow`],
  items: [
    { title: `Two kinds of bows`,
      text: `I shot both a standard bow and a compound bow. A compound bow uses pulleys and cables, so it’s easier to hold at full draw.` },
    { title: `Practice`,
      text: `TODO: Where did you shoot (your backyard, a range, a club), and what did you practice? One or two sentences.` },
    { title: `Getting better`,
      text: `TODO: How did you improve? For example: how far you could shoot, how tight your groups got, or a habit you fixed in your form.` },
    { title: `Standard vs. compound`,
      text: `TODO: Which bow did you like more, and why? What felt different when you switched?` },
  ],
  next: `TODO: Would you shoot again someday (at a range or club)? Or say how archery connects to something you do now, like focus in chess or patience in hardware work.`,
  reflection: `TODO: What did archery teach you? For example: focus, patience, or how small changes in your form change where the arrow lands. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src (see src/projects/vla-3d-printing.tsx for an example).
  // mainPhoto: { shows: `Photo: you at full draw with your bow`, caption: `Shooting with my compound bow.` },
  photos: [
    // { shows: `Photo: your standard bow and compound bow side by side`, caption: `The two bows I shot with.` },
    // { shows: `Photo: a target with your arrows in it`, caption: `One of my better groups.` },
  ],
}

export default hobby
