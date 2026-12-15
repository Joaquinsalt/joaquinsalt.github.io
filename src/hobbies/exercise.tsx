import type { HobbyInfo } from '../data/hobbyData.ts'

/* Exercise. Page address: /activities/exercise */

const hobby: HobbyInfo = {
  order: 4,
  title: `Exercise`,
  summary: `I’ve worked out since the summer before 11th grade, and I ran a marathon.`,
  when: `Summer 2025 – Present`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `When`, text: `Summer before 11th grade – present` },
  ],
  overview: `I started working out the summer before 11th grade and still do. In spring of 11th grade I ran a marathon.`,
  items: [
    { title: `Working out`,
      text: `TODO: What does your workout look like (weights, running, sports) and how often do you train?` },
    { title: `Marathon`,
      text: `I ran a marathon in spring of 11th grade.` },
    { title: `Training for it`,
      text: `TODO: How did you prepare for the marathon (how far you ran each week, how long you trained)?` },
    { title: `Staying consistent`,
      text: `TODO: How do you fit workouts in with dual enrollment and your internships? One or two sentences.` },
  ],
  next: `TODO: Your next fitness goal. For example: another race, a time you want to beat, or a lift you’re working toward.`,
  reflection: `TODO: What has exercise taught you? For example: what running a marathon taught you about preparing, or how sticking to a routine helps with school. 2–4 sentences.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: you at the marathon`, caption: `Running my first marathon.` },
  photos: [
    // { shows: `Photo: your marathon bib or medal`, caption: `My marathon bib.` },
  ],
}

export default hobby
