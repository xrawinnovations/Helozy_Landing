import type { Metadata } from 'next';
import { Check, Minus } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { publishedGuides } from '@/lib/guides';
import { planRows, plans, type Plan } from '@/lib/plans';
import { site } from '@/lib/site';
import './pricing.css';

const title = 'Pricing | HeloZy';
const description =
  'HeloZy plans for online tutors: Free with 3-hour classes and 10 hours of recording a month, Pro at $15 a month, and Custom for large classes.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { type: 'website', url: '/pricing', siteName: 'HeloZy', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

function Value({ value }: { value: string | boolean }) {
  if (typeof value === 'string') return <>{value}</>;
  return value ? (
    <>
      <Check size={18} aria-hidden />
      <span className="plan__sr">Included</span>
    </>
  ) : (
    <>
      <Minus size={18} aria-hidden />
      <span className="plan__sr">Not included</span>
    </>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <li className={plan.featured ? 'plan plan--featured' : 'plan'}>
      <h2 className="plan__name">{plan.name}</h2>
      <p className="plan__who">{plan.who}</p>
      <p className="plan__price">
        <strong>{plan.price}</strong>
        {plan.per && <span>{plan.per}</span>}
      </p>
      <p className="plan__note">{plan.note}</p>
      <a href={plan.cta.href} className={`btn ${plan.featured ? 'btn--lime' : 'btn--ghost'}`}>
        {plan.cta.label}
      </a>
      <dl className="plan__rows">
        {planRows.map((row, i) => {
          const value = plan.values[i] ?? false;
          return (
            <div key={row} className={value === false ? 'plan__row plan__row--off' : 'plan__row'}>
              <dt>{row}</dt>
              <dd>
                <Value value={value} />
              </dd>
            </div>
          );
        })}
      </dl>
    </li>
  );
}

export default function PricingPage() {
  const showGuides = publishedGuides.length > 0;
  return (
    <>
      <Nav base="/" showGuides={showGuides} />
      <main className="pricing">
        <header className="pricing__head">
          <h1>Start free. Move up when your classes grow.</h1>
          <p>
            Every plan includes the maths whiteboard, PDFs you can write on, screen share, chat and
            repeating classes.
          </p>
        </header>
        <ul className="plans">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </ul>
        <section className="pricing__contact">
          <h2>Need a Custom plan, or have a question?</h2>
          <p>
            Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </section>
        <p className="pricing__foot">
          Prices are in US dollars. Plans are for tutors: students don&rsquo;t need one to join.
        </p>
      </main>
      <Footer base="/" showGuides={showGuides} />
    </>
  );
}
