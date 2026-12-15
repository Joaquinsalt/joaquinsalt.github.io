import { useState } from 'react'
import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import { contacts, contactIntro } from '../data/contactData.ts'
import type { ContactItem } from '../data/contactData.ts'

/* Contact page. The details are in src/data/contactData.ts. */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt('Copy this:', text) // older browsers
    }
  }
  return (
    <button type="button" className="btn btn-outline" onClick={copy} aria-live="polite">
      {copied ? 'Copied ✓' : 'Copy'}
    </button>
  )
}

function Actions({ item }: { item: ContactItem }) {
  if (item.kind === 'email')
    return (
      <>
        <a className="btn btn-solid" href={`mailto:${item.value}`}>Send email</a>
        <CopyButton text={item.value} />
      </>
    )
  if (item.kind === 'phone')
    return (
      <>
        <a className="btn btn-solid" href={`tel:${item.value.replace(/[^\d+]/g, '')}`}>Call</a>
        <CopyButton text={item.value} />
      </>
    )
  if (item.kind === 'link' && item.href)
    return <a className="btn btn-solid" href={item.href} target="_blank" rel="noreferrer">Open</a>
  return null
}

export default function Contact() {
  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">Contact</p>
          <h1>Get in touch</h1>
          <p className="subtitle">{contactIntro}</p>
        </header>

        <section>
          <div className="section-list contact-list">
            {contacts.map((c) => (
              <div key={c.label} className="chip card contact-card">
                <p className="label">{c.label}</p>
                <p className="contact-value">{c.value}</p>
                {c.note && <p className="small">{c.note}</p>}
                <div className="contact-actions">
                  <Actions item={c} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <Link to="/resume" className="chip card contact-resume">
            <p className="label">Resume →</p>
            <p className="small">See my full resume, or download a copy.</p>
          </Link>
        </section>
      </main>
    </div>
  )
}
