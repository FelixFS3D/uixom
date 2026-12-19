import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LogoWordmark } from '../common/Logo';
import { CONTACT_DETAILS } from '../../utils/constants';

const colHeading = 'eyebrow mb-5 text-white/50';
const linkClass = 'link-underline';

const PublicFooter = () => (
  <footer className="bg-ink text-white">
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
      <div className="grid gap-14 border-t border-white/15 pt-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <LogoWordmark className="h-6 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/60">
            An independent software engineering studio in Suffolk, building bespoke web
            platforms for businesses that do not fit a template.
          </p>
        </div>

        <div className="md:col-span-2">
          <h2 className={`${colHeading} font-sans`}>Studio</h2>
          <ul className="space-y-3 text-sm">
            <li><Link className={linkClass} to="/">Home</Link></li>
            <li><a className={linkClass} href="/#services">Services</a></li>
            <li><Link className={linkClass} to="/case-studies">Case studies</Link></li>
            <li><Link className={linkClass} to="/about">About</Link></li>
            <li><Link className={linkClass} to="/faq">FAQ</Link></li>
            <li><Link className={linkClass} to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className={`${colHeading} font-sans`}>Get in touch</h2>
          <ul className="space-y-3 text-sm">
            <li><a className={linkClass} href={CONTACT_DETAILS.emailLink}>{CONTACT_DETAILS.email}</a></li>
            <li>
              <a className={`${linkClass} inline-flex items-center gap-1`} href={CONTACT_DETAILS.whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp <ArrowUpRight size={14} />
              </a>
            </li>
            <li className="pt-1 text-white/60">{CONTACT_DETAILS.location}</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className={`${colHeading} font-sans`}>Legal</h2>
          <ul className="space-y-3 text-sm">
            <li><Link className={linkClass} to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className={linkClass} to="/terms-of-service">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <p className="mt-16 border-t border-white/15 pt-6 text-xs text-white/50">
        © 2026 UIXOM. Based in Woodbridge, Suffolk, UK
      </p>
    </div>
  </footer>
);

export default PublicFooter;
