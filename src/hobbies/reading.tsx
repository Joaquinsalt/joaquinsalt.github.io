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
      text: `I’m reading volume 5 of Lord of the Mysteries right now, and so far it keeps getting more intense. At its core, Lord of the Mysteries is, to me, about a man lost in a strange new world where the forces of madness wreak havoc, yet he refuses to give in to the madness and lose his humanity. He protects the people he cares about even though he can never talk to them again, and he fights the madness from the shadows. He makes friends through his personas, but he can never truly go back to a normal human life. Still, he keeps his humanity and keeps fighting.` },
    { title: `Why these favorites`,
      text: `The Greatest Estate Developer stands out to me because it’s about an engineer who gets reincarnated into another world. The title sounds generic, but the main character, Lloyd Frontera, chooses to make the most of being taken to another world. By the end of the story, he’s living happily with his new friends, getting married, and has developed an entire kingdom with modern infrastructure. It shows the importance of letting loose every now and then, and of making the best of the worst situations.` },
  ],
  next: `Finish Lord of the Mysteries, then read The Beginning After the End.`,
  reflection: `Most of my favorites follow someone thrown into a world bigger and stranger than they are, who has to choose whether to keep their humanity, like Klein fighting the madness in Lord of the Mysteries or the Elric brothers in Fullmetal Alchemist. Lovecraft shows the other side, where people lose that fight. The characters I like most win by understanding how their world works, whether that’s alchemy, Klein learning a new world’s rules to gain the power to fight the madness, or Lloyd’s engineering, and that’s the same thing I enjoy about hardware.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: your bookshelf or a stack of your favorite books`, caption: `Some of my favorites.` },
  photos: [
    // { shows: `Photo: you reading`, caption: `Reading.` },
  ],
}

export default hobby
