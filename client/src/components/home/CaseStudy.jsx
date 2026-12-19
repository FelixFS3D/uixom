import { ArrowUpRight } from 'lucide-react';
import BrowserMockup from '../common/BrowserMockup';

const LIVE_URL = 'https://therootedskinacademy.com';

const solution = [
  'A bespoke visual identity and responsive design created for the academy',
  'An administration dashboard for managing customers and purchases',
  'A student dashboard providing access to purchased training',
  'Interactive Skin-Type Assessment Quiz, built with React, Vite and Tailwind CSS',
  'Stripe Checkout (cards, Apple Pay, Google Pay) wired to webhooks',
  'Automatic account creation and content unlocking after payment',
  'Node.js, Express and MongoDB backend on a private Hetzner VPS',
  'Secure video-on-demand delivered through Cloudflare',
];

const CaseStudy = () => (
  <section id="work" className="border-t border-ink/15">
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow mb-4">Selected work · Case studies</p>
      <h2 className="max-w-3xl text-4xl sm:text-5xl">
        The Rooted Skin Academy <em>— full-stack EdTech &amp; e-commerce platform</em>
      </h2>

      <div className="mt-14 grid gap-6 lg:grid-cols-5">
        <BrowserMockup
          className="lg:col-span-3"
          src="/images/rooted-home.png"
          alt="Home page of The Rooted Skin Academy"
          url="therootedskinacademy.com"
          label="Home page screenshot"
        />
        <BrowserMockup
          className="lg:col-span-2 lg:mt-16"
          src="/images/rooted-dashboard.png"
          alt="Student dashboard of The Rooted Skin Academy"
          url="therootedskinacademy.com/dashboard"
          label="Student dashboard screenshot"
        />
      </div>

      <div className="mt-16 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="eyebrow mb-3">The brief</h3>
          <p className="text-lg leading-relaxed text-ink/75">
            The client needed her own online training platform, with a payment gateway and an
            administration dashboard to manage customers and purchases, rather than relying on
            an off-the-shelf academy platform.
          </p>
          <a
            href={LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent mt-10"
          >
            Live preview / visit site <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="md:col-span-7">
          <h3 className="eyebrow mb-3">The solution</h3>
          <ul>
            {solution.map((item) => (
              <li key={item} className="border-t border-ink/15 py-4 text-ink/75 last:border-b">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default CaseStudy;
