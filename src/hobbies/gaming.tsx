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
  favorites: [`Subnautica`, `Portal`, `Legend of Zelda: Breath of Wild & Tears of Kingdom`, `Pokemon Unbound (fan game)`, `Trying to play every main game in the Pokemon franchise streak`],
  items: [
    { title: `Fantasy and open world games`,
      text: `TODO: What do you like about fantasy games: the worlds, the stories, the combat?
        I love games with alot of skill trees or similar system and that are open world. It is just fasinating how our hardware and developors are capable 
        of creating these graphics and gameplay. I just enjoy grinding a character out while doing the sidequests before the main story,
        and experimenting with different game mechanics like building multiple bases in Subnautica and just building not even focusing on the story or 
        the satisfaction from leveling up a character or getting a cool new item.  
      ` },
    { title: `Up next: Monster Hunter Wilds`,
      text: `I recently played the Monster Hunter Wilds demo, and it’s the next game I want to play.` },
    { title: `My favorite`,
      text: `My favorite all time game would have to be Legend of Zelda: Breath of The Wild as it was the first game that introduced me to the open world fantasy genre.
        I can say spent alot of time trying to get out of the boundry of world or just relaxing and gathering resources while exploring. I also enjoy 
        learning the fightning mechanics such as parrying or freezing enemies with stasis.  
      ` },
    { title: `How games are made`,
      text: `One thing I find fascinating about any game is how they do the light, it is jsut facscinating that we have raytracing whihc lets us simulate photons. 
            I also like to see some realism in fantasy, I would find myself seeing how the leviathans in Subnautica would biologically work.      
      ` },
  ],
  next: `Play Monster Hunter Wilds and Skyrim.`,
  reflection: `Gaming gives me many joys from just falling off the map from exploring to solving puzzles by creating portals. 
  I have learned problem solving from Portal which makes you create a portal to solve a puzzle to move to the next room and in Pokemon fan games
  where I spend hours in their fandoms trying to build the best team against a certain gym leader. I have learned discipline from when I fail a pokemon
  gym fight or lose against a boss in Legend of Zelda, as every lose was frustrating, however I learned to try again. `,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a favorite moment from one of your games`, caption: `A favorite moment.` },
  photos: [
    // { shows: `Photo: your gaming setup`, caption: `My setup.` },
  ],
}

export default hobby
