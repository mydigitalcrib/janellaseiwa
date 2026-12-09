// The brand inquiry, as a binder page: a letter to Michelle. When it's ready it
// opens the visitor's own email app (nothing is stored or sent by the site), or
// copies the text. If VITE_INQUIRY_ENDPOINT is set later, a "Send now" button
// posts it there (ask Michelle first: no third-party form service without her OK).
import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../content/site.js'
import { inquiryOptions } from '../content/work.js'
import { buildInquiry, emptyInquiry, validateInquiry } from '../lib/inquiry.js'
import { useRouter } from '../lib/router.jsx'

const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT || ''

function Field({ label, error, children, id, className = '' }) {
  return (
    <div className={`ed-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="ed-error">
          ✕ {error}
        </p>
      )}
    </div>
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
      <div className="flex flex-1 flex-col gap-[0.7em]">
        <h3 ref={readyRef} tabIndex={-1} className="ed-headline outline-none">
          Your letter is <em>ready</em> ✦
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
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-1 flex-col gap-[0.5em]" aria-describedby={`${uid}-privacy`}>
      <div className="grid gap-[0.8em] @lg:grid-cols-3">
        <Field label="Brand or company" id={id('brand')} error={errors.brand}>
          <input id={id('brand')} data-field="brand" className="ed-input" value={form.brand} onChange={set('brand')} autoComplete="organization" aria-invalid={Boolean(errors.brand)} aria-describedby={describedBy('brand')} />
        </Field>
        <Field label="Your name" id={id('name')} error={errors.name}>
          <input id={id('name')} data-field="name" className="ed-input" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} />
        </Field>
        <Field label="Your email" id={id('email')} error={errors.email}>
          <input id={id('email')} data-field="email" type="email" className="ed-input" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} />
        </Field>
      </div>

      <fieldset aria-describedby={describedBy('types')}>
        <legend className="ed-label">What would you like to make?</legend>
        <div className="flex flex-wrap gap-[0.4em]">
          {inquiryOptions.types.map((t, i) => (
            <button key={t} type="button" data-field={i === 0 ? 'types' : undefined} aria-pressed={form.types.includes(t)} onClick={() => toggleType(t)} className="ed-chip">
              {form.types.includes(t) && <span aria-hidden="true">✓</span>}
              {t}
            </button>
          ))}
        </div>
        {errors.types && (
          <p id={`${id('types')}-error`} className="ed-error">
            ✕ {errors.types}
          </p>
        )}
      </fieldset>

      <div className="grid gap-[0.8em] @lg:grid-cols-3">
        {[
          ['pillar', 'Content pillar', inquiryOptions.pillars],
          ['timing', 'Timing', inquiryOptions.timings],
          ['budget', 'Budget', inquiryOptions.budgets],
        ].map(([k, label, options]) => (
          <Field key={k} label={label} id={id(k)}>
            <select id={id(k)} className="ed-input" value={form[k]} onChange={set(k)}>
              <option value="">Choose one (optional)</option>
              {options.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
        ))}
      </div>

      <Field label="Tell us about the campaign: product, goals, deliverables, usage, dates" id={id('message')}>
        <textarea id={id('message')} rows={2} className="ed-input" value={form.message} onChange={set('message')} />
      </Field>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-[0.8em]">
        <p id={`${uid}-privacy`} className="ed-meta max-w-[34em] normal-case">
          Nothing is sent or saved by this page. The button prepares an email to {site.contact.name} at Stride Talent, which you send from your own
          email app.
        </p>
        <button type="submit" className="ed-btn ed-btn-solid">
          Prepare my email ✦
        </button>
      </div>
    </form>
  )
}
