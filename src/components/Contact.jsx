import { useId, useRef, useState } from 'react'
import { contact, site } from '../config.js'
import { cx, instagramUrl, telLink, whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import FadeIn from './ui/FadeIn.jsx'
import { InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/* ---------- helpers ---------- */

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
function todayString() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** Removes spaces/dashes and a leading +91, 91 or 0. Returns the 10-digit number (or whatever is left). */
function cleanPhone(value) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(year, month - 1, day),
  )
}

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[6-9]\d{9}$/.test(cleanPhone(values.phone)))
    errors.phone = 'Please enter a valid 10-digit Indian mobile number, e.g. 98765 43210.'
  if (!contact.eventTypes.includes(values.eventType)) errors.eventType = 'Please choose the type of event.'
  if (!values.date) errors.date = 'Please choose your event date.'
  else if (values.date < todayString()) errors.date = 'The event date cannot be in the past.'
  if (!values.location) errors.location = 'Please choose your area.'
  else if (values.location === OTHER && values.locationOther.trim().length < 2)
    errors.locationOther = 'Please tell me your area or venue.'
  return errors
}

const OTHER = 'Other'

function locationText(values) {
  return values.location === OTHER ? `Other - ${values.locationOther.trim()}` : values.location
}

/** "Bridal" -> "bridal mehndi", "Other" -> "mehndi" */
function mehndiFor(eventType) {
  return eventType === 'Other' ? 'mehndi' : `${eventType.toLowerCase()} mehndi`
}

function buildMessage(values) {
  const phone = cleanPhone(values.phone)
  const lines = [
    `Hello! I would like to book ${mehndiFor(values.eventType)}. Here are my details:`,
    '',
    `*Name:* ${values.name.trim()}`,
    `*Phone:* ${phone.slice(0, 5)} ${phone.slice(5)}`,
    `*Event:* ${values.eventType}`,
    `*Date:* ${formatDate(values.date)}`,
    `*Location:* ${locationText(values)}`,
  ]
  if (values.message.trim()) lines.push(`*Message:* ${values.message.trim()}`)
  lines.push('', '(Sent from your website)')
  return lines.join('\n')
}

const initialValues = { name: '', phone: '', eventType: '', date: '', location: '', locationOther: '', message: '' }
const fieldOrder = ['name', 'phone', 'eventType', 'date', 'location', 'locationOther']

/* ---------- form field ---------- */

const inputClass =
  'mt-2 block min-h-12 w-full min-w-0 rounded-lg border bg-white px-4 py-3 text-base text-cocoa placeholder:text-cocoa/70 ' +
  'focus:border-maroon focus:outline-2 focus:outline-offset-0 focus:outline-maroon'

function Field({ label, name, error, optional, hint, children }) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = cx(hint && hintId, error && errorId) || undefined
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-base text-cocoa">
        {label}
        {optional ? <span className="text-sm"> (optional)</span> : <span aria-hidden="true" className="text-maroon"> *</span>}
      </label>
      {children({
        id,
        name,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        className: cx(inputClass, error ? 'border-maroon' : 'border-gold/70'),
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1 text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-maroon">
          {error}
        </p>
      )}
    </div>
  )
}

/* ---------- section ---------- */

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sentLink, setSentLink] = useState(null)
  const formRef = useRef(null)

  const update = (event) => {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    // Once the visitor has tried to submit, re-check as they type so errors clear.
    if (submitted) setErrors(validate(next))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)

    const firstInvalid = fieldOrder.find((field) => found[field])
    if (firstInvalid) {
      formRef.current.elements[firstInvalid]?.focus()
      setSentLink(null)
      return
    }

    // Nothing is sent to any server: the form just opens WhatsApp with the details typed in.
    const url = whatsappLink(buildMessage(values))
    setSentLink(url)
    const opened = window.open(url, '_blank')
    if (opened) opened.opener = null
    else window.location.href = url
  }

  const today = todayString()

  return (
    <Section id="contact" tone="ivory" aria-labelledby="contact-title" data-hide-fab>
      <SectionHeading id="contact-title" eyebrow={contact.eyebrow} title={contact.title} intro={contact.line} />

      {/* One column on phones, in this order: buttons, form, contact details, advance note.
          Desktop: buttons, details and note on the left; the form on the right. */}
      <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-12 lg:gap-y-6">
        {/* Direct contact buttons */}
        <FadeIn className="flex min-w-0 flex-col gap-3 lg:col-start-1 lg:row-start-1">
          <Button href={whatsappLink()} size="lg" className="w-full">
            <WhatsAppIcon className="size-6" />
            Chat on WhatsApp
          </Button>
          <Button href={telLink} variant="outline" size="lg" className="w-full">
            <PhoneIcon className="size-5" />
            Call Now
            <span className="sr-only">: {site.phoneDisplay}</span>
          </Button>
        </FadeIn>

        {/* Enquiry form (opens WhatsApp, sends nothing anywhere else) */}
        <FadeIn className="min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <Card as="div" tone="blush" padded={false} className="p-5 lg:p-8">
            <h3 className="text-h3">Send an Enquiry</h3>
            <p className="mt-2 mb-5 text-base md:mb-6">Fill this in and WhatsApp will open with your details ready to send to me.</p>

            <form ref={formRef} noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2 md:gap-6">
              <div className="sm:col-span-2">
                <Field label="Your name" name="name" error={errors.name}>
                  {(props) => (
                    <input {...props} type="text" autoComplete="name" value={values.name} onChange={update} placeholder="e.g. Priya Sharma" />
                  )}
                </Field>
              </div>

              <Field label="Phone number" name="phone" error={errors.phone} hint="10-digit mobile number">
                {(props) => (
                  <input
                    {...props}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={16}
                    value={values.phone}
                    onChange={update}
                    placeholder="98765 43210"
                  />
                )}
              </Field>

              <Field label="Event type" name="eventType" error={errors.eventType}>
                {(props) => (
                  <select {...props} value={values.eventType} onChange={update}>
                    <option value="" disabled>
                      Choose one
                    </option>
                    {contact.eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                )}
              </Field>

              <Field label="Event date" name="date" error={errors.date}>
                {(props) => <input {...props} type="date" min={today} value={values.date} onChange={update} />}
              </Field>

              <Field label="Location" name="location" error={errors.location}>
                {(props) => (
                  <select {...props} value={values.location} onChange={update}>
                    <option value="" disabled>
                      Choose your area
                    </option>
                    {contact.locationOptions.map((place) => (
                      <option key={place} value={place}>
                        {place}
                      </option>
                    ))}
                  </select>
                )}
              </Field>

              {/* Only shown when "Other" is chosen above */}
              {values.location === OTHER && (
                <div className="sm:col-span-2">
                  <Field label="Your area or venue" name="locationOther" error={errors.locationOther}>
                    {(props) => (
                      <input
                        {...props}
                        type="text"
                        autoComplete="address-level2"
                        maxLength={120}
                        value={values.locationOther}
                        onChange={update}
                        placeholder="e.g. Haridwar, or the venue name"
                      />
                    )}
                  </Field>
                </div>
              )}

              <div className="sm:col-span-2">
                <Field label="Message" name="message" optional>
                  {(props) => (
                    <textarea
                      {...props}
                      rows={4}
                      maxLength={600}
                      value={values.message}
                      onChange={update}
                      placeholder="Tell me about your design ideas, timings or any special requests..."
                    />
                  )}
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full">
                  <WhatsAppIcon className="size-5" />
                  Send on WhatsApp
                </Button>
                <p className="mt-3 text-center text-sm">Your details are not stored anywhere. They only go into your WhatsApp message.</p>
                <div aria-live="polite">
                  {sentLink && (
                    <p className="mt-3 text-center text-base text-leaf">
                      Opening WhatsApp… If it did not open,{' '}
                      <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-maroon underline underline-offset-4">
                        tap here
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Card>
        </FadeIn>

        {/* Contact details: one compact block */}
        <FadeIn className="min-w-0 lg:col-start-1 lg:row-start-2">
          <ul className="divide-y divide-gold/30 rounded-2xl border border-gold/40 px-4 text-base">
            <li className="flex min-h-12 items-center gap-3">
              <PhoneIcon className="size-5 shrink-0 text-maroon" />
              <a href={telLink} className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4 hover:text-maroon">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex min-h-12 items-center gap-3">
              <InstagramIcon className="size-5 shrink-0 text-maroon" />
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-0 items-center underline decoration-gold underline-offset-4 hover:text-maroon"
              >
                <span className="truncate">@{site.instagramHandle}</span>
                <span className="sr-only"> on Instagram (opens in a new tab)</span>
              </a>
            </li>
            <li className="flex min-h-12 items-center gap-3 py-2">
              <MapPinIcon className="size-5 shrink-0 text-maroon" />
              <span>Serving {site.serviceArea}, at your home or venue</span>
            </li>
          </ul>
          <p className="mt-2 px-1 text-sm">{site.bookingNote}</p>
        </FadeIn>

        {/* Advance booking note (under the form on phones) */}
        <FadeIn className="min-w-0 lg:col-start-1 lg:row-start-3">
          <p className="rounded-2xl border-l-4 border-gold bg-blush px-5 py-4 text-base">{contact.advanceNote}</p>
        </FadeIn>
      </div>
    </Section>
  )
}
