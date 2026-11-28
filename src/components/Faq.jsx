import { useId, useState } from 'react'
import { faq } from '../config.js'
import { cx } from '../lib.js'
import Card from './ui/Card.jsx'
import FadeIn from './ui/FadeIn.jsx'
import { PlusIcon } from './ui/Icons.jsx'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

/** Card padding sits on the question button (so the whole card is clickable) and on the answer. */
const itemPadding = 'px-6 lg:px-8'

function FaqItem({ item, open, onToggle }) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <Card as="li" padded={false} className="overflow-hidden">
      <h3 className="font-body text-cocoa">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={cx(
            'flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left md:py-6 font-body text-base leading-snug font-normal text-cocoa hover:text-maroon',
            itemPadding,
          )}
        >
          <span className="min-w-0">{item.question}</span>
          <span
            className={cx(
              'inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-gold text-maroon transition-transform duration-300 motion-reduce:transition-none',
              open && 'rotate-45',
            )}
            aria-hidden="true"
          >
            <PlusIcon className="size-4" />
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
          <p className={cx('pb-5 text-base md:pb-6', itemPadding)}>{item.answer}</p>
        </div>
      </div>
    </Card>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id="faq" tone="blush" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
      <FadeIn as="ul" className="mx-auto max-w-narrow space-y-3 md:space-y-4">
        {faq.items.map((item, index) => (
          <FaqItem
            key={item.question}
            item={item}
            open={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </FadeIn>
    </Section>
  )
}
