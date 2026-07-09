import { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Avatar from './ui/Avatar';
import { testimonials } from '../data/testimonials';
import { useMotionProps } from '../hooks/useMotionProps';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const motionProps = useMotionProps();

  const goTo = useCallback((index) => {
    setCurrent((index + testimonials.length) % testimonials.length);
  }, []);

  const testimonial = testimonials[current];

  return (
    <section className="bg-navy-50 py-20 sm:py-28" aria-label="Customer testimonials">
      <Container>
        <motion.div {...motionProps} className="flex flex-col items-center">
          <SectionHeading
            badge="Testimonials"
            title="Trusted by grantmakers everywhere"
            description="See why organizations of every size choose GrantFlow to power their funding programs."
          />
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={testimonial.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card sm:p-10"
            >
              <Quote className="mb-4 h-8 w-8 text-indigo-300" aria-hidden="true" />
              <p className="text-lg text-navy-700 leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-4">
                <Avatar
                  initials={testimonial.initials}
                  color={testimonial.color}
                  size="lg"
                />
                <div>
                  <cite className="not-italic font-semibold text-navy-900">
                    {testimonial.name}
                  </cite>
                  <p className="text-sm text-navy-500">
                    {testimonial.role}, {testimonial.organization}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-600 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((t, index) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={index === current}
                  aria-label={`Go to testimonial ${index + 1}`}
                  onClick={() => goTo(index)}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    index === current
                      ? 'w-8 bg-indigo-600'
                      : 'w-2.5 bg-navy-200 hover:bg-navy-300'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(current + 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-600 transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
