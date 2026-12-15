import type { HobbyInfo } from '../data/hobbyData.ts'

/* Gaming. Page address: /activities/gaming */

const hobby: HobbyInfo = {
  order: 3,
  title: `Gaming`,
  summary: `Fantasy and open-world games, from Subnautica to Halo.`,
  when: `Ongoing`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `Favorite kind`, text: `Fantasy games` },
    { label: `Up next`, text: `Monster Hunter Wilds` },
  ],
  overview: `I’ve played games for as long as I can remember, and I always will. Fantasy games are my favorite kind.`,
  favoritesLabel: `Games I play`,
  favorites: [`Subnautica`, `Red Dead Redemption 2`, `Assassin’s Creed`, `Halo`],
  items: [
    { title: `Fantasy games`,
      text: `TODO: What do you like about fantasy games: the worlds, the stories, the combat?` },
    { title: `Up next: Monster Hunter Wilds`,
      text: `I recently played the Monster Hunter Wilds demo, and it’s the next game I want to play.` },
    { title: `My favorite`,
      text: `TODO: Which game is your all-time favorite, and why? One or two sentences.` },
    { title: `How games are made`,
      text: `TODO: Has a game ever made you curious about how it works (the physics, the graphics, the hardware it runs on)? This ties gaming to engineering.` },
  ],
  next: `Play Monster Hunter Wilds.`,
  reflection: `TODO: What does gaming give you? For example: solving puzzles, planning, or how games make you curious about how they’re built. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a favorite moment from one of your games`, caption: `A favorite moment.` },
  photos: [
    // { shows: `Photo: your gaming setup`, caption: `My setup.` },
  ],
}

export default hobby
