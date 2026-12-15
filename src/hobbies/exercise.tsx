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
      text: `I like to try an train atleast on my weekends where I have the most time. After warming up and lifting weights I try to do cardio by either running or doing the stairmastr` },
    { title: `Marathon`,
      text: `I ran a marathon in spring of 11th grade.` },
    { title: `Training for it`,
      text: `The Marathon was 3 miles around the zoo in Brownsville, TX. I did not prepare at all I decided I wanted to do it last second, I chose to do it
      because I was curious about it. My entire body could not move for weeks after as I realize that I really wanted to improve in strength.` },
    { title: `Staying consistent`,
      text: `Sometimes I fail to have workouts in my dual enrollment schedule due to the difficulty of waking up a 5am and going to school until 4pm and goijg home at 5pm. 
      However I do try to workout even if its just simply runnning or doing basic bodyweight workouts.` },
  ],
  next: `My next fitness goal is to be able to run a mile without being super out of breath and to have a stronger back for archery.`,
  reflection: `Exercising has taught me the importance of physical health, after working out for a while I can say I feel alot less tired.
    It has also taught me the importance of rest and self pacing as going to far in a workout could lead to injury or slower development.
  .`,
  // When you have photos, remove the // from these lines and add src.
  // mainPhoto: { shows: `Photo: you at the marathon`, caption: `Running my first marathon.` },
  photos: [
    // { shows: `Photo: your marathon bib or medal`, caption: `My marathon bib.` },
  ],
}

export default hobby
