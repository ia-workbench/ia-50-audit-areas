import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Accordion from './ui/Accordion';
import { faqItems } from '../data/faq';
import { useMotionProps } from '../hooks/useMotionProps';

export default function FAQ() {
  const headingMotion = useMotionProps();
  const accordionMotion = useMotionProps({
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.15 },
  });

  return (
    <section id="faq" className="bg-navy-50 py-20 sm:py-28">
      <Container size="md">
        <motion.div {...headingMotion} className="flex flex-col items-center">
          <SectionHeading
            badge="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know about GrantFlow. Can't find your answer? Contact our team."
          />
        </motion.div>

        <motion.div
          {...accordionMotion}
          className="mt-12 rounded-2xl border border-navy-100 bg-white px-6 shadow-card sm:px-8"
        >
          <Accordion items={faqItems} />
        </motion.div>
      </Container>
    </section>
  );
}
