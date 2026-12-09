// Brand inquiry: turns the form into an email to Michelle. Nothing is stored
// or sent by the website itself; the visitor's own email app sends it.

export const emptyInquiry = {
  brand: '',
  name: '',
  email: '',
  types: [],
  pillar: '',
  timing: '',
  budget: '',
  message: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateInquiry(form) {
  const errors = {}
  if (!form.brand.trim()) errors.brand = 'Add your brand or company name.'
  if (!form.name.trim()) errors.name = 'Add your name.'
  if (!EMAIL.test(form.email.trim())) errors.email = 'Add an email address Michelle can reply to.'
  if (!form.types.length) errors.types = 'Pick at least one thing you’d like to make.'
  return errors
}

export function buildInquiry(form, contact) {
  const types = form.types.join(', ')
  const subject = `${contact.subjectPrefix}: ${types.includes('Media kit request') ? 'media kit request' : 'partnership inquiry'} from ${form.brand.trim() || 'a brand'}`
  const lines = [
    `Hi ${contact.name},`,
    '',
    'We’d love to talk about working with Janella (@janellaseiwa).',
    '',
    `Brand: ${form.brand.trim()}`,
    `Contact: ${form.name.trim()} <${form.email.trim()}>`,
    `What we’d like: ${types || 'Not sure yet'}`,
    `Content pillar: ${form.pillar || 'Not sure yet'}`,
    `Timing: ${form.timing || 'Not specified'}`,
    `Budget: ${form.budget || 'Prefer to discuss'}`,
    '',
    'About the campaign:',
    form.message.trim() || '(No details yet)',
    '',
    '— Sent from The Janella Diaries website',
  ]
  const body = lines.join('\n')
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { subject, body, mailto }
}
