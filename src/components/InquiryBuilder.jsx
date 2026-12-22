// The brand inquiry, as a binder page: a letter to Michelle with blanks to fill in,
// right in its sentences. When it's ready it
// opens the visitor's own email app (nothing is stored or sent by the site), or
// copies the text. If VITE_INQUIRY_ENDPOINT is set later, a "Send now" button
// posts it there (ask Michelle first: no third-party form service without her OK).
import { useEffect, useId, useRef, useState } from 'react'
import { photoByName } from '../content/photos.js'
import { site } from '../content/site.js'
import { inquiryOptions } from '../content/work.js'
import { buildInquiry, emptyInquiry, validateInquiry } from '../lib/inquiry.js'
import { useRouter } from '../lib/router.jsx'
import { photoUrl } from './PhotoViewer.jsx'

const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT || ''

// A blank in the letter: as wide as what is written in it
function Blank({ label, hint, error, value, wide = 0, ...rest }) {
  return (
    <input
      aria-label={label}
      placeholder={hint}
      value={value}
      aria-invalid={Boolean(error)}
      className="letter-blank"
      style={{ width: `${Math.max(hint.length, value.length, wide) + 1.5}ch` }}
      {...rest}
    />
  )
}

// The letter slides into an envelope and the flap folds down behind it
function Envelope({ from }) {
  const stamp = photoByName('headshot')
  return (
    <div className="envelope" aria-hidden="true">
      <span className="envelope-flap" />
      <span className="envelope-inside" />
      <span className="envelope-letter">
        <i>Dear {site.contact.name},</i>
      </span>
      <span className="envelope-front">
        <span className="envelope-from">{from}</span>
        <span className="envelope-to">
          {site.contact.name}
          <br />
          Stride Talent
        </span>
        <span className="envelope-stamp">
          <img src={photoUrl(stamp, true)} alt="" />
        </span>
      </span>
    </div>
  )
}

function Choice({ label, hint, options, value, ...rest }) {
  return (
    <select aria-label={label} value={value} className="letter-blank" data-empty={!value || undefined} style={{ width: `${(value || hint).length + 3.5}ch` }} {...rest}>
      <option value="">{hint}</option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  )
}

export function InquiryBuilder() {
  const uid = useId()
  const { nonce } = useRouter()
  const [form, setForm] = useState(emptyInquiry)
  const [errors, setErrors] = useState({})
  const [ready, setReady] = useState(null)
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState('')
  const formRef = useRef(null)
  const readyRef = useRef(null)

  // Pre-fill from the address, e.g. /work-with-me?type=Media%20kit%20request#inquiry
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const type = params.get('type')
    if (type && inquiryOptions.types.includes(type)) {
      setForm((f) => ({
        ...f,
        types: f.types.includes(type) ? f.types : [...f.types, type],
      }))
      setReady(null)
    }
  }, [nonce])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const toggleType = (t) => setForm((f) => ({ ...f, types: f.types.includes(t) ? f.types.filter((x) => x !== t) : [...f.types, t] }))

  const submit = (e) => {
    e.preventDefault()
    const errs = validateInquiry(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      formRef.current?.querySelector(`[data-field="${Object.keys(errs)[0]}"]`)?.focus()
      return
    }
    setReady(buildInquiry(form, site.contact))
    setCopied(false)
    setSent('')
    setTimeout(() => readyRef.current?.focus(), 50)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${site.contact.email}\nSubject: ${ready.subject}\n\n${ready.body}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const sendNow = async () => {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
      setSent(res.ok ? 'sent' : 'failed')
    } catch {
      setSent('failed')
    }
  }

  const id = (k) => `${uid}-${k}`
  const describedBy = (k) => (errors[k] ? `${id(k)}-error` : undefined)

  if (ready) {
    return (
      <div className="letter-ready">
        <div className="flex min-w-0 flex-col gap-[0.6em]">
        <h3 ref={readyRef} tabIndex={-1} className="ed-headline outline-none">
          Your letter is <em>ready</em>
        </h3>
        <p className="ed-body">
          It’s addressed to {site.contact.name} ({site.contact.email}). Open it in your email app, check it, and press send.
        </p>
        <pre className="ed-letter">{`Subject: ${ready.subject}\n\n${ready.body}`}</pre>
        <div className="flex flex-wrap gap-[0.5em]">
          <a href={ready.mailto} className="ed-btn ed-btn-solid">
            Open in my email app
          </a>
          <button type="button" className="ed-btn" onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy the message'}
          </button>
          {endpoint && (
            <button type="button" className="ed-btn" onClick={sendNow} disabled={sent === 'sent'}>
              {sent === 'sent' ? 'Sent ✓' : 'Send now'}
            </button>
          )}
          <button type="button" className="ed-btn" onClick={() => setReady(null)}>
            ← Edit
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? 'Message copied.' : ''} {sent === 'sent' ? 'Inquiry sent.' : sent === 'failed' ? 'Could not send. Please use your email app.' : ''}
        </p>
        {sent === 'failed' && <p className="ed-error">That didn’t go through. Please use “Open in my email app”.</p>}
        </div>
        <Envelope from={form.brand.trim()} />
      </div>
    )
  }

  const errorList = Object.entries(errors)
  const field = (k) => ({ id: id(k), 'data-field': k, value: form[k], onChange: set(k), error: errors[k], 'aria-describedby': describedBy(k) })
  return (
    <form ref={formRef} onSubmit={submit} noValidate className="letter" aria-describedby={`${uid}-privacy`}>
      <p className="ed-hint letter-dear">Dear {site.contact.name},</p>
      <p className="letter-text">
        I’m <Blank label="Your name" hint="your name" autoComplete="name" {...field('name')} /> from{' '}
        <Blank label="Brand or company" hint="your brand" autoComplete="organization" {...field('brand')} /> and we’d love to work with Janella on:
      </p>
      <div role="group" aria-label="What would you like to make?" aria-describedby={describedBy('types')} className="flex flex-wrap gap-[0.4em]">
        {inquiryOptions.types.map((t, i) => (
          <button key={t} type="button" data-field={i === 0 ? 'types' : undefined} aria-pressed={form.types.includes(t)} onClick={() => toggleType(t)} className="ed-chip">
            {t}
          </button>
        ))}
      </div>
      <p className="letter-text">
        We’re thinking of <Choice label="Content pillar" hint="a content pillar" options={inquiryOptions.pillars} id={id('pillar')} value={form.pillar} onChange={set('pillar')} />,{' '}
        <Choice label="Timing" hint="timing" options={inquiryOptions.timings} id={id('timing')} value={form.timing} onChange={set('timing')} />, with a budget of{' '}
        <Choice label="Budget" hint="to discuss" options={inquiryOptions.budgets} id={id('budget')} value={form.budget} onChange={set('budget')} />. You can write back to{' '}
        <Blank label="Your email" hint="your email" type="email" autoComplete="email" {...field('email')} />.
      </p>
      <textarea
        aria-label="About the campaign"
        placeholder="The campaign: product, goals, deliverables, usage, dates…"
        rows={2}
        className="letter-area"
        value={form.message}
        onChange={set('message')}
      />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-[0.8em]">
        {errorList.length ? (
          <ul className="letter-errors" role="alert">
            {errorList.map(([k, text]) => (
              <li key={k} id={`${id(k)}-error`}>
                {text}
              </li>
            ))}
          </ul>
        ) : (
          <p id={`${uid}-privacy`} className="ed-small max-w-[52em]">
            Nothing is sent or saved by this page. The button prepares an email to {site.contact.name} at Stride Talent, which you send from your own
            email app.
          </p>
        )}
        <button type="submit" className="ed-btn ed-btn-solid">
          Prepare my email
        </button>
      </div>
    </form>
  )
}
