import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { FOUNDER_PROFILE, CONTACT_DETAILS } from '../../utils/constants';
import ImageSlot from '../../components/common/ImageSlot';
import { LogoLetter } from '../../components/common/Logo';

const pillars = [
  {
    letter: 'U',
    title: 'User-centred design',
    description:
      'We start with the people who will use your product, designing accessible, intuitive experiences around their real needs.',
  },
  {
    letter: 'I',
    title: 'Independent solutions',
    description:
      'Bespoke websites and software built around your business, with technology choices and ownership that put you in control.',
  },
  {
    letter: 'X',
    title: 'Experience and engineering',
    description:
      'Thoughtful design meets dependable full-stack engineering to create fast, secure and scalable digital products.',
  },
  {
    letter: 'O',
    title: 'Open collaboration',
    description:
      'We work directly with you, sharing progress, decisions and costs transparently from the first conversation to launch.',
  },
  {
    letter: 'M',
    title: 'Meaningful results',
    description:
      'We focus on practical solutions that support your day-to-day work and can evolve alongside your business.',
  },
];

const technicalStack = [
  {
    title: 'Backend Robustness',
    description: 'Utilizing Java & Spring Boot for secure, scalable, and mission-critical logic.',
  },
  {
    title: 'Frontend Agility',
    description: 'Leveraging the MERN stack for fast, responsive, and engaging user interfaces.',
  },
  {
    title: 'Infrastructure Control',
    description:
      'Expertise in On-Premise environments and Virtualization (Proxmox) for ultimate data ownership.',
  },
];

const socialClass = 'btn btn-line !px-5 !py-3';

const AboutPage = () => (
  <>
    {/* Intro */}
    <section>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-28">
        <p className="eyebrow mb-8">About the studio</p>
        <h1 className="max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
          Engineering the future of <em>business operations.</em>
        </h1>
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <p className="font-display text-2xl leading-snug md:col-span-5 md:text-3xl">
            UIXOM is a boutique software engineering studio dedicated to building high-performance
            digital infrastructure.
          </p>
          <div className="space-y-5 text-lg leading-relaxed text-ink/70 md:col-span-6 md:col-start-7">
            <p>
              We believe that the most powerful tools are those built with purpose. While much of
              the industry relies on generic, one-size-fits-all templates, we take a different
              path. We architect bespoke systems from the ground up, ensuring that your technology
              adapts to your business — not the other way around.
            </p>
            <p>
              At the core of UIXOM is a commitment to technical excellence and data sovereignty. We
              don’t just write code; we design resilient ecosystems that empower businesses to
              scale securely in an increasingly complex digital landscape.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Founder */}
    <section className="border-t border-ink/15">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <ImageSlot
            src="/images/felix-romero.jpg"
            alt={`Portrait of ${FOUNDER_PROFILE.name}`}
            label="Portrait coming soon"
            ratio="aspect-[4/5]"
            className="mb-8 rounded-xl"
            imgClassName="object-cover object-top"
          />
          <p className="eyebrow mb-4">Founder &amp; Lead Engineer</p>
          <h2 className="text-4xl sm:text-5xl">{FOUNDER_PROFILE.name}</h2>
          <p className="mt-3 text-ink/70">{FOUNDER_PROFILE.role}</p>
          <p className="mt-1 text-sm text-ink/50">{CONTACT_DETAILS.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {FOUNDER_PROFILE.linkedinUrl && (
              <a
                href={FOUNDER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {FOUNDER_PROFILE.githubUrl && (
              <a
                href={FOUNDER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <Github size={16} /> GitHub
              </a>
            )}
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <h3 className="font-display text-3xl leading-snug sm:text-4xl">
            Operational experience, <em>brought into the engineering room.</em>
          </h3>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/70">
            <p>
              Félix brings more than 15 years of experience in operational leadership and managing
              projects. He combines that business perspective with his work as a full-stack
              engineer, starting with the problem rather than a pre-made template.
            </p>
            <p>
              His work spans the MERN stack and Java/Spring Boot, Linux VPS deployments on Hetzner,
              Cloudflare and Stripe integrations. The focus is on building digital products that
              are scalable, fast and grounded in how a business actually operates.
            </p>
            <p>
              From early architecture through deployment, clients work directly with the engineer
              shaping their product — with clear communication, practical decisions and ownership
              of the finished solution.
            </p>
          </div>
          <Link to="/contact" className="link-accent mt-8 inline-flex items-center gap-2">
            Arrange a free technical consultation <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* Pillars */}
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <p className="eyebrow mb-4 text-white/50">UIXOM philosophy</p>
        <h2 className="text-4xl sm:text-5xl">
          Five pillars, <em>one word.</em>
        </h2>
        <ul className="mt-16">
          {pillars.map((p) => (
            <li
              key={p.letter}
              className="grid items-baseline gap-4 border-t border-white/20 py-8 last:border-b sm:grid-cols-[7rem_1fr] md:grid-cols-[9rem_1fr_1.4fr] md:gap-10"
            >
              <span aria-label={p.letter} role="img" className="inline-flex w-24 justify-center">
                <LogoLetter letter={p.letter} className="h-16 w-auto md:h-20" />
              </span>
              <h3 className="text-xl font-medium">{p.title}</h3>
              <p className="text-white/65 sm:col-start-2 md:col-start-3">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Quote */}
    <section>
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 md:py-36">
        <p className="eyebrow mb-8">Why UIXOM</p>
        <blockquote className="font-display text-3xl leading-tight sm:text-5xl">
          “We bridge the gap between complex <em>enterprise-grade backend engineering</em> and
          intuitive, modern user experiences.”
        </blockquote>
      </div>
    </section>

    {/* Stack */}
    <section className="border-t border-ink/15">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-4">Technical foundation</p>
            <h2 className="text-4xl sm:text-5xl">
              The double-stack <em>approach.</em>
            </h2>
            <p className="mt-5 text-ink/70">
              Our studio combines the best of both worlds for maximum performance and scalability.
            </p>
          </div>
          <dl className="md:col-span-8">
            {technicalStack.map((s) => (
              <div
                key={s.title}
                className="grid gap-2 border-t border-ink/15 py-7 last:border-b sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <dt className="font-display text-2xl">{s.title}</dt>
                <dd className="text-ink/70">{s.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <h2 className="max-w-3xl text-4xl sm:text-6xl">
          Ready to build something <em>extraordinary?</em>
        </h2>
        <p className="mt-6 max-w-xl text-white/70">
          Let’s discuss how we can engineer a solution tailored precisely to your business needs.
        </p>
        <Link to="/contact" className="btn btn-accent mt-10">
          Book a free technical consultation
        </Link>
      </div>
    </section>
  </>
);

export default AboutPage;
