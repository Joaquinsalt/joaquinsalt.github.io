/* ==========================================================================
   RESUME PAGE
   To add or update a document:
     1. Put the PDF in the  public/documents/  folder.
     2. Add (or change) its line below. "file" is just the file name.
   One document shows on its own; two or more get tabs above the viewer.
   Visitors can scroll through every page and download it.
   ========================================================================== */

export type Doc = {
  title: string // the tab name, e.g. 'Resume'
  file: string // file name inside public/documents/
  updated?: string // shown under the viewer, e.g. 'December 2026'
}

export const resumeIntro =
  'My current resume. Scroll through it here, or download a copy.'

export const documents: Doc[] = [
  { title: 'Resume', file: 'Joaquin_Barrera_Resume.pdf', updated: 'September 2026' },
  // { title: 'Transcript', file: 'Transcript.pdf' },
  // { title: 'Java certification', file: 'Pearson_IT_Specialist_Java.pdf' },
]

/* Credentials shown under the resume: certifications, awards, academic achievements.
   Only list ones you can verify. Add a document above too if you have a copy to show. */
export type Credential = { title: string; kind: string; when: string; detail?: string }

export const credentials: Credential[] = [
  { title: 'Pearson Information Technology Specialist – Java', kind: 'Certification', when: 'Spring 2026' },
  { title: 'Science Academy, STISD', kind: 'Academic', when: '2023 – 2027', detail: 'GPA 99.287 / 100' },
  { title: 'UTRGV dual enrollment', kind: 'Academic', when: '2025 – 2027', detail: 'GPA 3.88' },
]
