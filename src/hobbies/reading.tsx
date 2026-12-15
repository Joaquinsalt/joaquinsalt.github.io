import type { HobbyInfo } from '../data/hobbyData.ts'

/* Reading. Page address: /activities/reading */

const hobby: HobbyInfo = {
  order: 2,
  title: `Reading`,
  summary: `Light novels, novels and manga. I’ve always read, and I always will.`,
  when: `Ongoing`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `What I read`, text: `Light novels, novels and manga` },
    { label: `When`, text: `Ongoing` },
  ],
  overview: `Reading is something I’ve always done and always will. I read light novels, novels and manga.`,
  favoritesLabel: `Favorites`,
  favorites: [`Fullmetal Alchemist`, `Lord of the Mysteries`, `H. P. Lovecraft`, `The Greatest Estate Developer`],
  items: [
    { title: `Light novels`,
      text: `TODO: What do you like about light novels? Name one you’d recommend.` },
    { title: `Novels`,
      text: `TODO: Which novels or authors do you come back to, and why?` },
    { title: `Manga`,
      text: `TODO: What draws you to manga? For example, Fullmetal Alchemist.` },
    { title: `Reading now`,
      text: `TODO: What are you reading right now, and what do you think of it so far?` },
    { title: `Why these favorites`,
      text: `TODO: Pick one favorite (Lord of the Mysteries, Lovecraft, The Greatest Estate Developer) and say what makes it stand out to you. One or two sentences.` },
  ],
  next: `TODO: What do you want to read next, or a reading goal (for example, a number of books this year, or a genre you haven’t tried)?`,
  reflection: `TODO: What does reading give you? For example: what your favorites have in common, or something a story made you think about. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: your bookshelf or a stack of your favorite books and manga`, caption: `Some of my favorites.` },
  photos: [
    // { shows: `Photo: you reading`, caption: `Reading.` },
  ],
}

export default hobby
