import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Accessible accordion item.
 * @param {object} props
 * @param {string} props.question
 * @param {string} props.answer
 * @param {boolean} [props.defaultOpen=false]
 */
function AccordionItem({ question, answer, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const prefersReducedMotion = useReducedMotion();
  const panelId = question.replace(/\s+/g, '-').toLowerCase();

  return (
    <div className="border-b border-navy-100 last:border-b-0">
      <h3>
        <button
          type="button"
          id={`accordion-trigger-${panelId}`}
          aria-expanded={isOpen}
          aria-controls={`accordion-panel-${panelId}`}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-navy-900 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-sm"
        >
          {question}
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-panel-${panelId}`}
            role="region"
            aria-labelledby={`accordion-trigger-${panelId}`}
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-navy-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Accordion group for FAQ-style content.
 * @param {object} props
 * @param {Array<{id: string, question: string, answer: string}>} props.items
 */
export default function Accordion({ items, className = '' }) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          question={item.question}
          answer={item.answer}
          defaultOpen={index === 0}
        />
      ))}
    </div>
  );
}
