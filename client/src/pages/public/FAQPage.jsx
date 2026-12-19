import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { faqs } from '../../utils/faqs';

const FAQPage = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 md:pb-24 md:pt-28">
          <p className="eyebrow mb-8">Frequently asked questions</p>
          <h1 className="max-w-3xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
            Everything you need <em>to know.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-ink/70">
            Transparent answers to common questions about security, pricing, timelines and our
            technical approach.
          </p>
        </div>
      </section>

      {faqs.map((group, g) => (
        <section key={group.category} className="border-t border-ink/15">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-12 md:py-20">
            <h2 className="text-3xl md:col-span-4 md:text-4xl">{group.category}</h2>
            <ul className="md:col-span-8">
              {group.questions.map((faq, q) => {
                const id = `${g}-${q}`;
                const isOpen = openId === id;
                return (
                  <li key={faq.question} className="border-b border-ink/15 first:border-t">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${id}`}
                      onClick={() => setOpenId(isOpen ? null : id)}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-lg font-medium">{faq.question}</span>
                      <Plus
                        size={20}
                        className={`mt-1 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p id={`faq-${id}`} className="max-w-2xl pb-6 leading-relaxed text-ink/70">
                        {faq.answer}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <h2 className="max-w-3xl text-4xl sm:text-6xl">
            Still have questions? <em>Ask us directly.</em>
          </h2>
          <p className="mt-6 max-w-xl text-white/70">
            Every project is unique. Let’s discuss your requirements in a confidential,
            no-obligation consultation. All initial consultations are covered by an NDA.
          </p>
          <Link to="/contact" className="btn btn-accent mt-10">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
};

export default FAQPage;
