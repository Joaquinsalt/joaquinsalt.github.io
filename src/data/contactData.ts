/* ==========================================================================
   CONTACT PAGE
   Edit, add or delete a line below. Each one becomes a card on /contact.
   - kind 'email'  -> "Send email" + "Copy" buttons
   - kind 'phone'  -> "Call" + "Copy" buttons
   - kind 'link'   -> "Open" button (GitHub, LinkedIn...)
   - kind 'text'   -> just shows the value (location)
   ========================================================================== */

export type ContactItem = {
  label: string
  value: string // what people see
  kind: 'email' | 'phone' | 'link' | 'text'
  href?: string // for 'link': the full address, e.g. 'https://github.com/...'
  note?: string // small line under it
}

export const contactIntro =
  'The best way to reach me is by email. I’m open to internships, competition, research positions and engineering projects.'

export const contacts: ContactItem[] = [
  { label: 'Email', value: 'jbarr3030@gmail.com', kind: 'email', note: 'Best way to reach me' },
  // { label: 'Phone', value: '(956) 641-9504', kind: 'phone' },
  { label: 'Location', value: 'Brownsville, TX', kind: 'text' },
  { label: 'GitHub', value: 'github.com/Joaquinsalt', kind: 'link', href: 'https://github.com/Joaquinsalt' },
  // { label: 'LinkedIn', value: 'linkedin.com/in/your-name', kind: 'link', href: 'https://www.linkedin.com/in/your-name' },
]
