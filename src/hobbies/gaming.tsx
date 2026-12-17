import type { HobbyInfo } from '../data/hobbyData.ts'

/* Gaming. Page address: /activities/gaming */

const hobby: HobbyInfo = {
  order: 3,
  title: `Gaming`,
  summary: `Open-world and fantasy games, from Subnautica to The Legend of Zelda.`,
  when: `Ongoing`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `Favorite kind`, text: `Open-world fantasy games` },
    { label: `Up next`, text: `Monster Hunter Wilds and Skyrim` },
  ],
  overview: `I’ve played games for as long as I can remember, and I always will. Open-world fantasy games are my favorite kind.`,
  favoritesLabel: `Games I play`,
  favorites: [`Subnautica`, `Portal`, `The Legend of Zelda: Breath of the Wild`, `The Legend of Zelda: Tears of the Kingdom`, `Pokémon Unbound (fan game)`],
  items: [
    { title: `Open-world fantasy games`,
      text: `I love open-world games with skill trees or similar systems. It’s fascinating that today’s hardware and developers can create graphics and gameplay like this. I enjoy leveling up a character and doing the side quests before the main story, and experimenting with game mechanics, like building multiple bases in Subnautica just for the fun of building. I also love the satisfaction of leveling up a character or finding a cool new item.` },
    { title: `My all-time favorite`,
      text: `My all-time favorite is The Legend of Zelda: Breath of the Wild, because it was the game that introduced me to open-world fantasy. I spent a lot of time trying to get past the edges of the map, or just relaxing, gathering resources and exploring. I also enjoyed learning the combat mechanics, like parrying and freezing enemies with Stasis.` },
    { title: `How games are made`,
      text: `Something that fascinates me in any game is how the lighting works. Ray tracing renders a scene by following rays of light as they bounce off surfaces, which is why reflections and shadows look so real. I also like realism in fantasy: I’ve caught myself thinking about how the Leviathans in Subnautica would work biologically.` },
    { title: `A Pokémon goal`,
      text: `I’m working my way through every main-series Pokémon game.` },
    { title: `Up next: Monster Hunter Wilds`,
      text: `I recently played the Monster Hunter Wilds demo, and it’s the next game I want to play, along with Skyrim.` },
  ],
  next: `Play Monster Hunter Wilds and Skyrim.`,
  reflection: `Gaming gives me a lot of joy, from exploring until I fall off the map to solving puzzles with portals. Portal taught me problem-solving, because you have to place portals to solve each room’s puzzle before you can move on. In Pokémon fan games, I spend hours in the fan communities working out the best team to beat a certain gym leader. Gaming has also taught me discipline: losing a Pokémon gym battle or a boss fight in Zelda was frustrating, but I learned to try again.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a favorite moment from one of your games`, caption: `A favorite moment.` },
  photos: [
    // { shows: `Photo: your gaming setup`, caption: `My setup.` },
  ],
}

export default hobby
