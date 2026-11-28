import { useId, useState } from 'react'
import { faq } from '../config.js'
import { cx } from '../lib.js'
import { PlusIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

function FaqItem({ item, open, onToggle }) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <li>
      <h3 className="font-heading font-semibold text-cocoa">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-heading text-xl leading-snug font-semibold text-cocoa hover:text-maroon md:py-5"
        >
          <span className="min-w-0">{item.question}</span>
          {/* Plain plus (no circle); turns into × when open */}
          <span
            className={cx(
              'inline-flex size-6 shrink-0 items-center justify-center text-maroon transition-transform duration-300 motion-reduce:transition-none',
              open && 'rotate-45',
            )}
            aria-hidden="true"
          >
            <PlusIcon className="size-5" />
          </span>
        </button>
      </h3>
      {/* Height animates smoothly with the grid-rows trick; "inert" hides closed answers from keyboard and screen readers */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cx(
          'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-base md:pb-6">{item.answer}</p>
        </div>
      </div>
    </li>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id="faq" tone="blush" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" title={faq.title} />
      {/* Plain list: a thin line between questions */}
      <ul className="max-w-narrow divide-y divide-gold/50 border-y border-gold/50">
        {faq.items.map((item, index) => (
          <FaqItem
            key={item.question}
            item={item}
            open={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </ul>
    </Section>
  )
}
