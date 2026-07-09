import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Container from './ui/Container';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { useMotionProps } from '../hooks/useMotionProps';

function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-accent-400/10 to-indigo-600/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-navy-200/60 bg-white shadow-card-hover">
        <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-accent-400" />
          </div>
          <div className="mx-auto flex h-6 w-48 items-center justify-center rounded-md bg-white text-xs text-navy-400">
            app.grantflow.io/dashboard
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3 p-4">
          <div className="col-span-3 space-y-2">
            {['Overview', 'Programs', 'Reviews', 'Reports'].map((item, i) => (
              <div
                key={item}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  i === 0 ? 'bg-indigo-50 text-indigo-700' : 'text-navy-500'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="col-span-9 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Applications', value: '1,247', color: 'bg-indigo-500' },
                { label: 'In Review', value: '86', color: 'bg-accent-500' },
                { label: 'Awarded', value: '$4.2M', color: 'bg-navy-700' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-navy-100 p-3">
                  <div className={`mb-2 h-1 w-8 rounded-full ${stat.color}`} />
                  <p className="text-lg font-bold text-navy-900">{stat.value}</p>
                  <p className="text-[10px] text-navy-500">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-navy-100 p-3">
              <p className="mb-2 text-xs font-semibold text-navy-700">Review Progress</p>
              <div className="space-y-2">
                {[85, 62, 40].map((pct, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-accent-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-navy-500">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-16 flex-1 rounded-lg bg-gradient-to-br from-navy-50 to-indigo-50" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const textMotion = useMotionProps();
  const visualMotion = useMotionProps({
    initial: { opacity: 0, x: 40 },
    whileInView: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut', delay: 0.15 },
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-white pt-16 pb-20 sm:pt-20 sm:pb-28">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent-200/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...textMotion}>
            <Badge variant="indigo" className="mb-6">
              Grant Management Platform
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Manage grants from{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-accent-500 bg-clip-text text-transparent">
                intake to impact
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-navy-600 leading-relaxed">
              GrantFlow streamlines the entire grant lifecycle for nonprofits, foundations,
              government agencies, and universities — so you can focus on funding what matters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/demo-request">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/demo-request">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Request a Demo
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-navy-500">
              14-day free trial · No credit card required · SOC 2 certified
            </p>
          </motion.div>

          <motion.div {...visualMotion}>
            <DashboardMockup />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
