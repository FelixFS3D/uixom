import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CONTACT_DETAILS } from '../../utils/constants';
import { services } from '../../utils/services';
import BrowserMockup from '../../components/common/BrowserMockup';

const process = [
  {
    title: 'Discovery & Business Audit',
    text: 'We learn how your business actually runs, where time and money leak, and what the product must achieve.',
  },
  {
    title: 'Architecture & UI/UX Design',
    text: 'We plan the system and design the interface together, so every screen has a reason to exist.',
  },
  {
    title: 'Agile Full-Stack Engineering',
    text: 'Short, visible iterations. You see working software every week, not a reveal at the end.',
  },
  {
    title: 'Cloud Deployment & Support',
    text: 'We launch on infrastructure you own, monitor it, and stay on hand once the product is live.',
  },
];

const HomePage = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden lg:bg-ink">
      <div aria-hidden="true" className="absolute inset-0 hidden bg-paper lg:block [clip-path:polygon(0_0,69%_0,42%_100%,0_100%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl lg:grid-cols-2">
        <div className="px-5 pb-16 pt-20 sm:px-8 lg:pb-28 lg:pt-28">
          <p className="eyebrow mb-8">Software studio · Woodbridge, Suffolk</p>
          <h1 className="max-w-xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Software made to measure, <em>never off the peg.</em>
          </h1>
        </div>
        <div className="flex flex-col items-start justify-end bg-ink px-5 py-16 text-white sm:px-8 lg:items-end lg:bg-transparent lg:pb-24 lg:pl-24 lg:text-right">
          <p className="max-w-md text-lg leading-relaxed text-white/75">
            UIXOM is an independent engineering studio building bespoke websites, platforms and
            internal tools for businesses across the United Kingdom. Direct collaboration, from
            first conversation to live product.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" className="btn btn-accent">
              Book a free technical consultation <ArrowRight size={16} />
            </Link>
            <a href={CONTACT_DETAILS.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-line-inverse">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section id="services" className="scroll-mt-[73px] border-t border-ink/15">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <p className="eyebrow mb-4">What we do</p>
        <h2 className="max-w-2xl text-4xl sm:text-5xl">
          Business solutions, <em>not just code.</em>
        </h2>

        <ul className="mt-14 grid border border-ink/15 bg-white md:grid-cols-3 md:divide-x md:divide-ink/15">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="flex flex-col border-t border-ink/15 p-8 first:border-t-0 md:border-t-0"
              >
                <div className="flex items-center justify-between">
                  <Icon size={22} strokeWidth={1.5} />
                  <span className="text-sm tabular-nums text-ink/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-3xl leading-tight">{service.title}</h3>
                <p className="mt-4 text-ink/70">{service.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2 pt-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="border border-ink/20 px-2.5 py-1 text-xs text-ink/70">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>

    <section id="work" className="border-t border-ink/15">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="text-4xl sm:text-5xl">The Rooted Skin Academy</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
              A custom-designed training platform with secure payments, student access and an
              administration dashboard to manage customers and purchases.
            </p>
            <Link to="/case-studies" className="link-accent mt-8 inline-flex items-center gap-2">
              Explore the case study <ArrowRight size={16} />
            </Link>
          </div>
          <BrowserMockup
            src="/images/rooted-home.png"
            alt="Home page of The Rooted Skin Academy"
            url="therootedskinacademy.com"
            label="Home page screenshot"
          />
        </div>
      </div>
    </section>

    {/* Process */}
    <section id="process" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <p className="eyebrow mb-4 text-white/50">How we work</p>
        <h2 className="max-w-2xl text-4xl sm:text-5xl">
          Four steps, <em>no surprises.</em>
        </h2>
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="border-t border-white/20 pt-6">
              <span className="font-display text-6xl italic text-white/90">{i + 1}</span>
              <h3 className="mt-6 text-lg font-medium">{step.title}</h3>
              <p className="mt-3 text-white/65">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link to="/faq" className="link-underline mt-10 inline-flex items-center gap-2">
          Read the frequently asked questions <ArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* Founder teaser */}
    <section className="border-b border-ink/15">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <p className="eyebrow">Who you will work with</p>
        </div>
        <div className="md:col-span-8">
          <p className="font-display text-3xl leading-snug sm:text-4xl">
            More than fifteen years in operational leadership and project management, paired with
            hands-on full-stack engineering.
          </p>
          <p className="mt-6 max-w-xl text-ink/70">
            Félix Romero leads every UIXOM project personally, from MERN and Java/Spring Boot
            engineering to Linux hosting and Stripe payments.
          </p>
          <Link to="/about" className="link-accent mt-8 inline-block">
            Meet the founder
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <h2 className="max-w-3xl text-4xl sm:text-6xl">
          Have something to build? <em>Let’s talk it through.</em>
        </h2>
        <p className="mt-6 max-w-xl text-white/70">
          A free, no-obligation technical consultation. Tell us what you need and we will reply
          within one working day.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="btn btn-accent">
            Book a free technical consultation
          </Link>
          <a
            href={CONTACT_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line-inverse"
          >
            WhatsApp
          </a>
          <a href={CONTACT_DETAILS.emailLink} className="btn btn-line-inverse">
            {CONTACT_DETAILS.email}
          </a>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
