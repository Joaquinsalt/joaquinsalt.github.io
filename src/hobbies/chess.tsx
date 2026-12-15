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
    { label: `Chess.com Rating`, text: `838` },
    { label: `Lichess Rating`, text: `917` },
  ],
  overview: `I started playing chess on August 8, 2024. My current Chess.com rating is 838.`,
  items: [
    { title: `How I play`,
      text: `I play Blitz and Rapid games online Chess.com and Lichess. I love to watch Daniel Naroditsky's videos on chess and it is my main source of learning `},
    { title: `Getting better`,
      text: `Every game I play I try to maintain a consistent opening and after I finish I like to analyze it with Lichess and see what would happen if I played other moves. 
      I also do Blitz for pattern recignition as it makes you think on the spot and doing puzzles specifcally to the openings or positions I encountered or used to ensure I don't mess up next time.
      ` },
    { title: `Favorite opening`,
      text: `The Italian and kings pawn opening are my favorite as a begineer. The four knights game is also good` },
    // { title: `A game I’m proud of`,
    //   text: `` },
  ],
  next: `My rating goal is to be a 1000 by the summer.`,
  reflection: `Chess can be very stressful when you are running low on time or having to calculate a posistion you have never been in before.
    It has taught me to think under pressure and the importance of planning. It also teaches what you do next, which is constant study. 
    This can be applied to engineering in general, where it is an iretaive process, you continue even if your starting prototype is not the best.
  `,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a game you’re proud of, or your rating graph`, caption: `My rating since I started.` },
  photos: [
    // { shows: `Photo: you playing chess in person`, caption: `Playing a game.` },
  ],
}

export default hobby
