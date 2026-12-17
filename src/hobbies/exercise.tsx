import type { HobbyInfo } from '../data/hobbyData.ts'

/* Exercise. Page address: /activities/exercise */

const hobby: HobbyInfo = {
  order: 4,
  title: `Exercise`,
  summary: `I’ve worked out since the summer before 11th grade, and I ran my first 5K.`,
  when: `Summer 2025 – Present`,
  facts: [
    { label: `Type`, text: `Personal interest` },
    { label: `When`, text: `Summer before 11th grade – present` },
  ],
  overview: `I started working out the summer before 11th grade and still do. In spring of 11th grade, I ran my first 5K.`,
  items: [
    { title: `Working out`,
      text: `I try to train at least on weekends, when I have the most time. After warming up and lifting weights, I do cardio by running or using the StairMaster.` },
    { title: `My first 5K`,
      text: `In spring of 11th grade, I ran a 3-mile race (about a 5K) around the zoo in Brownsville, TX. I signed up at the last second because I was curious, so I didn’t train for it at all. I was sore for weeks afterward, and that’s when I realized I really wanted to get stronger.` },
    { title: `Staying consistent`,
      text: `With dual enrollment, I wake up at 5 AM, I’m in class until 4 PM, and I get home around 5 PM, so sometimes I miss workouts. When I can’t do a full workout, I still try to go for a run or do basic bodyweight exercises.` },
  ],
  next: `Run a mile without getting badly out of breath, and build a stronger back for archery.`,
  reflection: `Exercising has taught me the importance of physical health: after working out consistently for a while, I feel a lot less tired. It has also taught me the importance of rest and pacing myself, because pushing too hard in a workout can lead to injury or slow down my progress.`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: you at the 5K`, caption: `Running my first 5K.` },
  photos: [
    // { shows: `Photo: your race bib`, caption: `My race bib.` },
  ],
}

export default hobby
