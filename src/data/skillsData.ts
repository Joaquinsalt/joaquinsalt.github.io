/* ==========================================================================
   SKILLS PAGE  (/skills)
   This is the only file you need to edit to change what's on the page.

   ADD A SKILL
     Type it into a card's `skills` list, between backticks, followed by a comma:
       skills: [`KiCad`, `Multisim`, `LTspice`],

   ADD A SKILL CARD
     Copy one whole block from { to }, (including the comma), paste it where you
     want the card to show up, then change the title and skills:
       {
         title: `Lab equipment`,
         skills: [`Oscilloscope`, `Multimeter`],
       },

   REMOVE
     Delete the skill from the list, or delete the card's whole block.

   ORDER
     Cards fill left to right, top to bottom, in the order written here.
   ========================================================================== */

export type SkillCard = {
  title: string // the gold heading on the card (keep each title different)
  skills: string[] // one block per skill
}

export const skillCards: SkillCard[] = [
  {
    title: `Design tools`,
    skills: [`KiCad`, `Multisim`, `Fusion 360`, `Bambu Studio`],
  },
  {
    title: `Programming`,
    skills: [`C`, `Python`, `Java`, `JavaScript`, `Bash`, `Linux`],
  },
  {
    title: `Hands-on`,
    skills: [`Circuit design`, `Soldering`, `Breadboarding`, `3D printing`, `PC build and repair`],
  },
  {
    title: `Boards`,
    skills: [`ESP32`, `Arduino`],
  },
]
