import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Container from './ui/Container';
import Badge from './ui/Badge';
import { spotlightSections } from '../data/features';
import { useMotionProps } from '../hooks/useMotionProps';

function SpotlightVisual({ accent, index }) {
  const isIndigo = accent === 'indigo';

  return (
    <div className="relative" aria-hidden="true">
      <div
        className={`absolute -inset-4 rounded-3xl blur-2xl ${
          isIndigo ? 'bg-indigo-500/15' : 'bg-accent-500/15'
        }`}
      />
      <div className="relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        {index === 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-navy-800">Review Panel — Q1 2026</p>
              <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-medium text-accent-700">
                12 of 15 scored
              </span>
            </div>
            {[
              { name: 'Application #1042', score: 4.8, reviewers: 5 },
              { name: 'Application #1038', score: 4.5, reviewers: 5 },
              { name: 'Application #1051', score: 3.9, reviewers: 4 },
            ].map((app) => (
              <div
                key={app.name}
                className="flex items-center justify-between rounded-lg border border-navy-100 p-3"
              >
                <div>
                  <p className="text-sm font-medium text-navy-800">{app.name}</p>
                  <p className="text-xs text-navy-500">{app.reviewers} reviewers</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-16 overflow-hidden rounded-full bg-navy-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${(app.score / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-indigo-600">{app.score}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-accent-100 flex items-center justify-center">
                <svg className="h-4 w-4 text-accent-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-navy-800">Compliance Dashboard</p>
            </div>
            {[
              { label: 'Audit trail completeness', pct: 100 },
              { label: 'Required documents', pct: 94 },
              { label: 'Disbursement records', pct: 100 },
              { label: 'Board approval docs', pct: 88 },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-navy-600">{item.label}</span>
                  <span className="font-medium text-accent-600">{item.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-navy-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SpotlightItem({ section, index }) {
  const isReversed = index % 2 !== 0;
  const badgeVariant = section.accent === 'accent' ? 'accent' : 'indigo';
  const motionProps = useMotionProps({
    transition: { duration: 0.6, ease: 'easeOut' },
  });

  return (
    <motion.div
      {...motionProps}
      className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
    >
      <div className={isReversed ? 'lg:order-2' : ''}>
        <Badge variant={badgeVariant} className="mb-4">
          {section.badge}
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          {section.title}
        </h2>
        <p className="mt-4 text-lg text-navy-600 leading-relaxed">{section.description}</p>
        <ul className="mt-6 space-y-3">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <Check
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  section.accent === 'accent' ? 'text-accent-500' : 'text-indigo-500'
                }`}
                aria-hidden="true"
              />
              <span className="text-navy-700">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={isReversed ? 'lg:order-1' : ''}>
        <SpotlightVisual accent={section.accent} index={index} />
      </div>
    </motion.div>
  );
}

export default function FeatureSpotlight() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="space-y-24 sm:space-y-32">
          {spotlightSections.map((section, index) => (
            <SpotlightItem key={section.id} section={section} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
