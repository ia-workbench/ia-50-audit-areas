import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import { features } from '../data/features';
import { useMotionProps } from '../hooks/useMotionProps';

function FeatureCard({ feature, index }) {
  const Icon = feature.icon;
  const motionProps = useMotionProps({
    transition: { duration: 0.5, ease: 'easeOut', delay: index * 0.08 },
  });

  return (
    <motion.div {...motionProps}>
      <Card hover className="h-full">
        <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3">
          <Icon className="h-6 w-6 text-indigo-600" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-bold text-navy-900">{feature.title}</h3>
        <p className="mt-2 text-navy-600 leading-relaxed">{feature.description}</p>
      </Card>
    </motion.div>
  );
}

export default function Features() {
  const motionProps = useMotionProps();

  return (
    <section id="features" className="py-20 sm:py-28">
      <Container>
        <motion.div {...motionProps} className="flex flex-col items-center">
          <SectionHeading
            badge="Features"
            title="Everything you need to run grant programs"
            description="From the first application to the final report, GrantFlow handles every step with precision and transparency."
          />
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
