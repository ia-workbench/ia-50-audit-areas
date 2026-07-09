import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import { howItWorksSteps } from '../data/features';
import { useMotionProps } from '../hooks/useMotionProps';

function TimelineStep({ step, index }) {
  const isEven = index % 2 === 0;
  const motionProps = useMotionProps({
    transition: { duration: 0.5, ease: 'easeOut', delay: index * 0.1 },
  });

  return (
    <motion.div
      {...motionProps}
      className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <div
          className={`inline-block rounded-2xl border border-navy-100 bg-white p-6 shadow-card max-w-md ${
            isEven ? 'md:ml-auto' : ''
          }`}
        >
          <span className="text-sm font-bold text-indigo-600">Step {step.step}</span>
          <h3 className="mt-1 text-xl font-bold text-navy-900">{step.title}</h3>
          <p className="mt-2 text-navy-600 leading-relaxed">{step.description}</p>
        </div>
      </div>

      <div
        className="absolute left-8 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-glow md:left-1/2"
        aria-hidden="true"
      >
        {step.step}
      </div>

      <div className="hidden flex-1 md:block" />
    </motion.div>
  );
}

export default function HowItWorks() {
  const motionProps = useMotionProps();

  return (
    <section id="how-it-works" className="bg-navy-50 py-20 sm:py-28">
      <Container>
        <motion.div {...motionProps} className="flex flex-col items-center">
          <SectionHeading
            badge="How It Works"
            title="Four steps to streamlined grant management"
            description="Get up and running in days, not months. GrantFlow adapts to your existing workflows."
          />
        </motion.div>

        <div className="relative mt-16">
          <div
            className="absolute left-8 top-0 hidden h-full w-0.5 bg-gradient-to-b from-indigo-300 via-accent-300 to-indigo-300 md:left-1/2 md:block md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {howItWorksSteps.map((step, index) => (
              <TimelineStep key={step.step} step={step} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
