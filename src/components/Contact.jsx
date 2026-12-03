import { useId, useRef, useState } from 'react'
import { contact, site } from '../config.js'
import { bandTone, cardToneOn, cx, instagramUrl, telLink, whatsappLink } from '../lib.js'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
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
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.'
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

/** "Bridal" -> "bridal mehndi", "Guest mehndi" -> "guest mehndi" (not "guest mehndi mehndi"), "Other" -> "mehndi" */
function mehndiFor(eventType) {
  if (eventType === 'Other') return 'mehndi'
  return `${eventType.toLowerCase().replace(/\s*mehndi$/, '')} mehndi`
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
  'mt-2 block min-h-12 w-full min-w-0 rounded-lg border bg-ivory px-4 py-3 text-base text-cocoa placeholder:text-cocoa/70 ' +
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
        // Announced as "required" by screen readers. The form has noValidate, so the browser's own
        // popups stay off and the messages below are used instead.
        required: !optional,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        // cocoa/60 border: about 3.6:1 against the form background (WCAG asks 3:1 for field edges)
        className: cx(inputClass, error ? 'border-maroon' : 'border-cocoa/60'),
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

/**
 * A required choice shown as a row of buttons (replaces a <select>, whose popup cannot be styled).
 * Real radio inputs inside a <fieldset>: arrow keys move between options, and screen readers
 * read the legend and the chosen option. The radio is visually hidden; the <span> after it is
 * the visible button, styled from the radio's state with peer-checked / peer-focus-visible.
 */
function ChoiceGroup({ legend, name, options, value, onChange, error }) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <fieldset className="min-w-0">
      <legend className="block text-base text-cocoa">
        {legend}
        <span aria-hidden="true" className="text-maroon"> *</span>
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="relative min-w-0 flex-auto cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
              required
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="peer sr-only"
            />
            <span
              className={cx(
                // 8px radius like the site buttons; same height as the text fields (48px or more).
                // 12px side padding (fields have 16px) so three options fit one row on a 390px phone.
                'flex min-h-12 items-center justify-center rounded-lg border bg-ivory px-3 py-3 text-base whitespace-nowrap text-cocoa',
                'transition-colors duration-200 hover:border-maroon motion-reduce:transition-none',
                error ? 'border-maroon' : 'border-cocoa/60',
                'peer-checked:border-maroon peer-checked:bg-maroon peer-checked:text-ivory',
                // The site's focus ring (index.css :focus-visible), shown on the button the hidden radio belongs to.
                'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-maroon',
              )}
            >
              {option}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-maroon">
          {error}
        </p>
      )}
    </fieldset>
  )
}

/** Focuses a form control by name. For a radio group: the chosen option, or else the first one. */
function focusField(form, name) {
  const field = form.elements[name]
  if (field instanceof RadioNodeList) ([...field].find((radio) => radio.checked) ?? field[0])?.focus()
  else field?.focus()
}

/* ---------- section ---------- */

const tone = bandTone('contact')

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
      focusField(formRef.current, firstInvalid)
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
    <Section id="contact" tone={tone} aria-labelledby="contact-title" data-hide-fab>
      <SectionHeading id="contact-title" title={contact.title} intro={contact.line} />

      {/* One column on phones, in this order: buttons, contact details, advance note, form
          (the order on screen is also the keyboard and screen reader order).
          Desktop: buttons, details and note on the left, staying in view (sticky) while the
          longer form on the right scrolls past. */}
      <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-x-12">
        <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
          {/* Direct contact buttons */}
          <div className="flex flex-col gap-3">
            <Button href={whatsappLink()} size="lg" className="w-full">
              <WhatsAppIcon className="size-6" />
              Chat on WhatsApp
            </Button>
            <Button href={telLink} variant="outline" size="lg" className="w-full">
              <PhoneIcon className="size-5" />
              Call Now
              <span className="sr-only">: {site.phoneDisplay}</span>
            </Button>
          </div>

          {/* Contact details: one compact block */}
          <div>
            <ul className="divide-y divide-gold/40 text-base">
              <li className="flex min-h-12 items-center gap-3">
                <PhoneIcon className="size-5 shrink-0 text-maroon" />
                <a href={telLink} className="inline-flex min-h-12 items-center underline decoration-gold underline-offset-4 hover:text-maroon">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex min-h-12 items-center gap-3">
                <InstagramIcon className="size-5 shrink-0 text-maroon" />
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 min-w-0 items-center underline decoration-gold underline-offset-4 hover:text-maroon"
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
            <p className="mt-2 text-base">{site.bookingNote}</p>
          </div>

          {/* Advance booking note: normal text */}
          <p className="text-base">{contact.advanceNote}</p>
        </div>

        {/* Enquiry form (opens WhatsApp, sends nothing anywhere else) */}
        <div className="min-w-0">
          <Card as="div" tone={cardToneOn(tone)} bordered>
            <h3 className="text-h3">Send an Enquiry</h3>
            <p className="mt-2 mb-5 text-base md:mb-6">Fill this in and WhatsApp will open with your details ready to send to me.</p>

            {/* 640px and wider: Name | Phone, then Event type across the full width (room for its buttons),
                then Event date, then Location across the full width. The order on screen is the tab order. */}
            <form ref={formRef} noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2 md:gap-6">
              <Field label="Your name" name="name" error={errors.name}>
                {(props) => (
                  <input {...props} type="text" autoComplete="name" value={values.name} onChange={update} placeholder="e.g. Priya Sharma" />
                )}
              </Field>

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
                    placeholder="e.g. 98765 43210"
                  />
                )}
              </Field>

              <div className="sm:col-span-2">
                <ChoiceGroup
                  legend="Event type"
                  name="eventType"
                  options={contact.eventTypes}
                  value={values.eventType}
                  onChange={update}
                  error={errors.eventType}
                />
              </div>

              <Field label="Event date" name="date" error={errors.date}>
                {(props) => <input {...props} type="date" min={today} value={values.date} onChange={update} />}
              </Field>

              {/* Full width, so all its options stay on one row */}
              <div className="sm:col-span-2">
                <ChoiceGroup
                  legend="Location"
                  name="location"
                  options={contact.locationOptions}
                  value={values.location}
                  onChange={update}
                  error={errors.location}
                />
              </div>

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
                {/* size md + nowrap: stays on one line on a 320px phone (like the hero button) */}
                <Button type="submit" className="w-full whitespace-nowrap">
                  <WhatsAppIcon className="size-5" />
                  Send on WhatsApp
                </Button>
                <p className="mt-3 text-center text-base">Your details are not stored anywhere. They only go into your WhatsApp message.</p>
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
        </div>
      </div>
    </Section>
  )
}
