import { Link } from 'react-router-dom';
import { CONTACT_DETAILS } from '../../utils/constants';

const LegalPage = ({ title, intro, children }) => (
  <div className="px-5 pb-24 pt-20 sm:px-8 md:pt-28">
    <article className="mx-auto max-w-3xl text-ink/80">
      <Link to="/" className="eyebrow link-underline text-ink">
        UIXOM
      </Link>
      <h1 className="mt-8 text-5xl text-ink sm:text-6xl">{title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink/65">{intro}</p>
      <div className="mt-12 space-y-10 leading-7">{children}</div>
      <p className="mt-14 border-t border-ink/15 pt-6 text-sm text-ink/50">
        Last updated: December 2026
      </p>
    </article>
  </div>
);

const LegalSection = ({ title, children }) => (
  <section>
    <h2 className="mb-3 font-display text-2xl text-ink">{title}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

export const PrivacyPolicyPage = () => (
  <LegalPage
    title="Privacy Policy"
    intro="This notice explains how UIXOM handles personal information when you browse this website or contact the studio about a project. We aim to handle it fairly, securely and in line with UK data-protection law."
  >
    <LegalSection title="Who is responsible for your information?">
      <p>
        UIXOM, operated by Félix Romero, is responsible for the information described in this
        notice. The studio is based in Woodbridge, Suffolk, United Kingdom. For privacy enquiries,
        contact <a className="link-underline" href={CONTACT_DETAILS.emailLink}>{CONTACT_DETAILS.email}</a>.
      </p>
    </LegalSection>

    <LegalSection title="What information do we collect, and why?">
      <p>
        If you use the contact form, we collect your name, email address and the
        project information you choose to provide. We use these details to respond to your enquiry,
        discuss a potential engagement and, where relevant, prepare or perform a contract.
      </p>
      <p>
        The contact form stores enquiries in UIXOM’s request-management system. If email
        notifications are enabled, the information may also be sent to UIXOM and to you by email so
        the enquiry can be handled and acknowledged.
      </p>
      <p>
        We do not ask you to submit sensitive personal information through the contact form. Please
        avoid including it in your message.
      </p>
    </LegalSection>

    <LegalSection title="Our lawful basis">
      <p>
        We process enquiry details because it is necessary to take steps at your request before
        entering into a contract, and to pursue our legitimate interests in responding to and
        managing business enquiries. We may also retain relevant records where needed to meet legal
        obligations or establish, exercise or defend legal claims.
      </p>
    </LegalSection>

    <LegalSection title="Who may receive your information?">
      <p>
        Access is limited to people who need the information to deal with your enquiry. Technical
        providers that host or operate the website, database or email service may process it on our
        behalf under appropriate arrangements. We do not sell your personal information. If a
        provider processes data outside the UK, we will use a lawful transfer mechanism and
        appropriate safeguards where required.
      </p>
    </LegalSection>

    <LegalSection title="How long do we keep it?">
      <p>
        We keep enquiry information only for as long as it is needed to respond, manage any resulting
        project and meet applicable legal or record-keeping requirements. The period depends on the
        nature of the enquiry and whether it leads to a contract; information is then securely
        deleted or anonymised when no longer needed.
      </p>
    </LegalSection>

    <LegalSection title="Your rights">
      <p>
        Depending on the circumstances, you may have the right to request access to, correction or
        deletion of your personal information, restrict or object to its processing, or request a
        portable copy. To exercise a right, email us using the address below. You may also complain
        to the UK Information Commissioner’s Office (ICO) at{' '}
        <a
          className="link-underline"
          href="https://ico.org.uk/make-a-complaint/"
          target="_blank"
          rel="noreferrer"
        >
          ico.org.uk
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="Cookies and changes">
      <p>
        This website does not currently use analytics or advertising cookies. Essential technical
        data may be processed by the hosting and security services needed to deliver the site. We
        will update this notice if our data practices change; the latest version will appear here.
      </p>
    </LegalSection>

    <p>
      Privacy contact:{' '}
      <a className="link-underline" href={CONTACT_DETAILS.emailLink}>
        {CONTACT_DETAILS.email}
      </a>
      {' · '}{CONTACT_DETAILS.location}
    </p>
  </LegalPage>
);

export const TermsOfServicePage = () => (
  <LegalPage
    title="Terms of Service"
    intro="These terms apply to your use of the UIXOM website. They do not replace a separate written proposal or contract for software engineering work."
  >
    <LegalSection title="About UIXOM">
      <p>
        UIXOM is a software engineering studio operated by Félix Romero and based in Woodbridge,
        Suffolk, United Kingdom. You can contact the studio at{' '}
        <a className="link-underline" href={CONTACT_DETAILS.emailLink}>{CONTACT_DETAILS.email}</a>.
      </p>
    </LegalSection>

    <LegalSection title="Website content">
      <p>
        The information on this website is provided for general information about UIXOM and its
        services. We take reasonable care with it, but do not guarantee that every item is complete,
        current or suitable for a particular purpose. Project examples describe specific work and
        should not be read as a promise of identical results.
      </p>
      <p>
        Website content and design belong to UIXOM or the relevant rights holder. You may view and
        share links to the site for lawful, personal or business use; copying or commercial
        exploitation of content requires permission unless the law allows it.
      </p>
    </LegalSection>

    <LegalSection title="Enquiries and project work">
      <p>
        Sending an enquiry does not create a contract. Any engagement will be governed by an
        accepted written proposal or separate agreement setting out scope, fees, milestones,
        delivery, intellectual-property rights and support arrangements. Those agreed terms take
        precedence over this website notice for the relevant work.
      </p>
      <p>
        Please ensure information you submit is accurate and that you have the right to share it.
        Do not use the website or contact form unlawfully, disrupt its operation or submit material
        that you are not authorised to disclose.
      </p>
    </LegalSection>

    <LegalSection title="Third-party websites">
      <p>
        Links to external websites are provided for convenience. UIXOM does not control their
        content, availability or privacy practices; visiting them is subject to their own terms.
      </p>
    </LegalSection>

    <LegalSection title="Liability and applicable law">
      <p>
        Nothing in these terms excludes or limits liability where it would be unlawful to do so,
        including any rights you have as a consumer. To the extent permitted by law, UIXOM is not
        liable for indirect loss arising from use of this informational website.
      </p>
      <p>
        These terms are governed by the laws of England and Wales, and the courts of England and
        Wales have jurisdiction, subject to any mandatory rights or protections that apply to you.
      </p>
    </LegalSection>

    <p>
      Questions about these terms? Email{' '}
            <a className="link-underline" href={CONTACT_DETAILS.emailLink}>
        {CONTACT_DETAILS.email}
      </a>
      .
    </p>
  </LegalPage>
);
