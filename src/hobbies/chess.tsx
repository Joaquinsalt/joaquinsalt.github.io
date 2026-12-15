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
    { label: `Rating`, text: `838` },
  ],
  overview: `I started playing chess on August 8, 2024. My current rating is 838.`,
  items: [
    { title: `How I play`,
      text: `TODO: Where do you play (an app or site, in person, at school) and what format (rapid, blitz)? Add which site your 838 rating is from.` },
    { title: `Getting better`,
      text: `TODO: How are you improving? For example: puzzles, openings you’re learning, reviewing your games.` },
    { title: `Favorite opening`,
      text: `TODO: What opening do you like to play, and why?` },
    { title: `A game I’m proud of`,
      text: `TODO: Describe one game you’re proud of: who you played, and the move or idea that won it.` },
  ],
  next: `TODO: Your rating goal and by when (for example, 1000 by summer 2027), and what you’ll do to get there.`,
  reflection: `TODO: What does chess give you? For example: thinking several moves ahead, staying patient, or learning from losses. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Screenshot: a game you’re proud of, or your rating graph`, caption: `My rating since I started.` },
  photos: [
    // { shows: `Photo: you playing chess in person`, caption: `Playing a game.` },
  ],
}

export default hobby
