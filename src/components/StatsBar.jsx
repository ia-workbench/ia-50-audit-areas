import { motion } from 'framer-motion';
import Container from './ui/Container';
import AnimatedCounter from './ui/AnimatedCounter';
import { stats } from '../data/stats';
import { useMotionProps } from '../hooks/useMotionProps';

export default function StatsBar() {
  const motionProps = useMotionProps();

  return (
    <section className="border-y border-navy-100 bg-navy-950 py-12" aria-label="Key statistics">
      <Container>
        <motion.div
          {...motionProps}
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-navy-300">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
