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
  overview: `Reading is something I’ve always done and always will. When I get into a story, I like to dig deep into its fandom to learn more about the world, the characters and the theories behind them.`,
  favoritesLabel: `Favorites`,
  favorites: [`Fullmetal Alchemist`, `Lord of the Mysteries`, `Anything by H. P. Lovecraft`, `The Greatest Estate Developer`],
  items: [
    { title: `Reading now`,
      text: `Lord of the Mysteries volume 5 is what I am reading right now, and so far this volume keeps getting more intense.
      Overall, Lord of the Mysteries at its core is, to me, about a guy who is lost in another strange place where the forces of madness wreak havoc,
      yet he refuses to go with the madness and lose his humanity. He chooses to protect those he cares about despite not being able to talk to them again, and
      he fights against this madness from the shadows. He may still have made friends in his personas, but he can never truly go back to living a normal human life,
      yet he still keeps his humanity, constantly fighting against madness.` },
    { title: `Why these favorites`,
      text: `The Greatest Estate Developer particularly stands out to me because it’s about an engineer who gets reincarnated into another world. While
      the title itself sounds generic, it’s the fact that the main character, Lloyd Frontera, chooses to make the most of being taken to another world.
      By the time the comic ends, we see him living happily with his new friends, getting married, all while having developed an entire kingdom with modern infrastructure.
      This shows the importance of letting loose every now and then and making the best out of the worst scenarios.` },
  ],
  next: `I want to finish reading Lord of the Mysteries so I can read The Beginning After the End.`,
  reflection: `Most of my favorites follow someone thrown into a world bigger and stranger than them, 
  who has to choose whether to keep their humanity, like Klein fighting the madness in Lord of the Mysteries or the Elric brothers in
   Fullmetal Alchemist. Lovecraft shows the other side, where people lose that fight. 
   The characters I like most win by understanding how their world works, whether that’s alchemy, Klein learning a new world’s rules to gain the power to fight madness or Lloyd’s engineering,
   and that’s the same thing I enjoy about hardware.`,

  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: your bookshelf or a stack of your favorite books`, caption: `Some of my favorites.` },
  photos: [
    // { shows: `Photo: you reading`, caption: `Reading.` },
  ],
}

export default hobby