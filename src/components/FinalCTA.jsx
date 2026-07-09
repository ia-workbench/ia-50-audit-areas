import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from './ui/Container';
import Button from './ui/Button';
import { useMotionProps } from '../hooks/useMotionProps';

export default function FinalCTA() {
  const motionProps = useMotionProps();

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <motion.div
          {...motionProps}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-navy-900 px-8 py-16 text-center sm:px-16 sm:py-20"
        >
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your grant management?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
              Join 2,400+ organizations using GrantFlow to streamline applications,
              accelerate reviews, and maximize impact.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/demo-request">
                <Button variant="accent" size="lg">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/demo-request">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-white hover:bg-white/10 focus-visible:ring-white"
                >
                  Talk to Sales
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
