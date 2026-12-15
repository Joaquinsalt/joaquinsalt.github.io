import type { HobbyInfo } from '../data/hobbyData.ts'

/* Reading. Page address: /activities/reading */

const hobby: HobbyInfo = {
  order: 2,
  title: `Reading`,
  summary: `I read stories in every format. I’ve always read, and I always will.`,
  when: `Ongoing`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `What I read`, text: `Fantasy, in any format` },
    { label: `When`, text: `Ongoing` },
  ],
  overview: `Reading is something I’ve always done and always will.`,
  favoritesLabel: `Favorites`,
  favorites: [`Fullmetal Alchemist`, `Lord of the Mysteries`, `Anything by H. P. Lovecraft`, `The Greatest Estate Developer`],
  items: [
    { title: `Reading now`,
      text: `TODO: What are you reading right now, and what do you think of it so far?
      Lord of Mysteries volume 5 is what I am reading right now, and so far this volume keeps getting more intense.
      Overall Lord of Mysteries so far at its core to me is about a guy who is lost in another strange place where the forces of madness wreck havoc,
      yet he refuses to go with the maddness and lose his humanity. He chooses to protect those who he cares about despite not being able to talk to them again, and 
      he fights against this madness from the shadows. He may still have made friends in his persona's however he can never truly go back to living a normal human life,
      yet he still maintains his humanity constantly fighting against madness.
      ` },
    { title: `Why these favorites`,
      text: `TODO: Pick one favorite (Lord of the Mysteries, Lovecraft, The Greatest Estate Developer) and say what makes it stand out to you. One or two sentences.
        The Greatest estate developer particullary stands out to me as its about an engineer who gets reincarnated into another world. While 
        the title itself sounds generic, its the fact that the main character Lloyd Frontera who despite being taken to another world he chooses to make the most of it.
        By the time the comic ends we see him living happily with his new friends, getting married, all while having developed an entire kingdom with modern infrastructure. 
        This shows the importance of letting loose every now and then and making the best out of the worst scenarios.
      ` },
  ],
  next: `TODO: What do you want to read next, or a reading goal (for example, a number of books this year, or a genre you haven’t tried)?
  I want to finish reading lord of the mysteries to read the beginning after the end.`,
  reflection: `TODO: What does reading give you? For example: what your favorites have in common, or something a story made you think about. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: your bookshelf or a stack of your favorite books`, caption: `Some of my favorites.` },
  photos: [
    // { shows: `Photo: you reading`, caption: `Reading.` },
  ],
}

export default hobby