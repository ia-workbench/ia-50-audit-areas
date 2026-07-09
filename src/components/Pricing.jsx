import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Container from './ui/Container';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';
import { pricingTiers } from '../data/pricing';
import { useMotionProps } from '../hooks/useMotionProps';

function PricingCard({ tier, index, isAnnual }) {
  const price = tier.customPrice ?? `$${isAnnual ? tier.annualPrice : tier.monthlyPrice}`;
  const motionProps = useMotionProps({
    transition: { duration: 0.5, ease: 'easeOut', delay: index * 0.1 },
  });

  return (
    <motion.div {...motionProps}>
      <Card
        className={`relative flex h-full flex-col ${
          tier.highlighted ? 'border-indigo-300 shadow-glow ring-2 ring-indigo-500/20' : ''
        }`}
      >
        {tier.badge && (
          <Badge variant="indigo" className="absolute -top-3 left-1/2 -translate-x-1/2 normal-case">
            {tier.badge}
          </Badge>
        )}
        <h3 className="text-xl font-bold text-navy-900">{tier.name}</h3>
        <p className="mt-2 text-sm text-navy-600">{tier.description}</p>
        <div className="mt-6">
          <span className="text-4xl font-extrabold text-navy-900">{price}</span>
          {!tier.customPrice && <span className="text-navy-500">/mo</span>}
        </div>
        <ul className="mt-8 flex-1 space-y-3">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-navy-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        <Link to="/demo-request" className="mt-8 block">
          <Button variant={tier.highlighted ? 'primary' : 'secondary'} fullWidth>
            {tier.cta}
          </Button>
        </Link>
      </Card>
    </motion.div>
  );
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const motionProps = useMotionProps();

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <Container>
        <motion.div {...motionProps} className="flex flex-col items-center">
          <SectionHeading
            badge="Pricing"
            title="Plans that scale with your programs"
            description="Start with a 14-day free trial on any plan. No credit card required."
          />

          <div className="mt-8 flex items-center gap-3">
            <span
              className={`text-sm font-medium ${!isAnnual ? 'text-navy-900' : 'text-navy-500'}`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle annual billing"
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                isAnnual ? 'bg-indigo-600' : 'bg-navy-200'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition-transform ${
                  isAnnual ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${isAnnual ? 'text-navy-900' : 'text-navy-500'}`}
            >
              Annual
            </span>
            {isAnnual && (
              <Badge variant="accent" className="normal-case">
                Save 20%
              </Badge>
            )}
          </div>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={tier.id} tier={tier} index={index} isAnnual={isAnnual} />
          ))}
        </div>
      </Container>
    </section>
  );
}
