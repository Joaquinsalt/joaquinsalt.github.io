import type { HobbyInfo } from '../data/hobbyData.ts'

/* Chess. Page address: /activities/chess */

const hobby: HobbyInfo = {
  order: 5,
  title: `Chess`,
  summary: `I started playing chess in August 2024 and I’m working on getting better.`,
  when: `Aug 2024 – Present`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `Started`, text: `August 8, 2024` },
    { label: `Chess.com rating`, text: `838` },
    { label: `Lichess rating`, text: `917` },
  ],
  overview: `I started playing chess on August 8, 2024. My current ratings are 838 on Chess.com and 917 on Lichess. (The two sites calculate ratings differently, so the numbers don’t compare directly.)`,
  items: [
    { title: `How I play`,
      text: `I play blitz and rapid games online on Chess.com and Lichess. Daniel Naroditsky’s videos are my main way of learning.` },
    { title: `Getting better`,
      text: `I try to play the same openings every game. After each game, I analyze it on Lichess to see what would have happened if I had played different moves. I play blitz to build pattern recognition, since it makes you think on the spot, and I do puzzles based on the openings and positions I ran into, so I don’t make the same mistake next time.` },
    { title: `Favorite openings`,
      text: `As a beginner, my favorites are king’s pawn openings (starting with 1.e4), especially the Italian Game and the Four Knights Game.` },
    // { title: `A game I’m proud of`,
    //   text: `` },
  ],
  next: `Reach a 1000 rating by summer 2027.`,
  reflection: `Chess can be stressful when you’re low on time or have to calculate a position you’ve never seen before. It has taught me to think under pressure and the importance of planning, and that getting better means constant study. The same is true in engineering: it’s an iterative process, and you keep going even when your first prototype isn’t the best.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a game you’re proud of, or your rating graph`, caption: `My rating since I started.` },
  photos: [
    // { shows: `Photo: you playing chess in person`, caption: `Playing a game.` },
  ],
}

export default hobby
