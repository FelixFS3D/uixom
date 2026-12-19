import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createRequest } from '../../api/requestsApi';
import { CONTACT_DETAILS } from '../../utils/constants';

const emptyForm = { name: '', email: '', description: '' };

const ContactPage = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: createRequest,
    onSuccess: () => {
      setSubmitted(true);
      setFormData(emptyForm);
    },
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  if (submitted) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
        <p className="eyebrow mb-6">Message received</p>
        <h1 className="text-5xl sm:text-6xl">
          Thank you. <em>We’ll be in touch.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/70">
          We have received your request and will reply within one working day.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="btn btn-line mt-10 self-start">
          Send another request
        </button>
      </section>
    );
  }

  return (
    <section>
      <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-20 sm:px-8 md:grid-cols-12 md:pb-32 md:pt-28">
        <div className="md:col-span-5">
          <p className="eyebrow mb-8">Contact</p>
          <h1 className="text-5xl leading-[1.04] sm:text-6xl">
            Let’s talk about your <em>next project.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/70">
            Tell us what you are looking to build. We will get back to you within one working day.
          </p>

          <dl className="mt-12 space-y-6 border-t border-ink/15 pt-8">
            <div>
              <dt className="eyebrow mb-1 text-ink/50">Email</dt>
              <dd>
                <a href={CONTACT_DETAILS.emailLink} className="link-underline">
                  {CONTACT_DETAILS.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1 text-ink/50">WhatsApp</dt>
              <dd>
                <a
                  href={CONTACT_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Message on WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1 text-ink/50">Studio</dt>
              <dd>{CONTACT_DETAILS.location}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 md:col-span-6 md:col-start-7">
          {mutation.isError && (
            <p role="alert" className="border border-ink px-4 py-3 text-sm">
              {mutation.error?.response?.data?.message || 'Error sending request'}
            </p>
          )}

          <div>
            <label htmlFor="name" className="field-label">Full name</label>
            <input id="name" name="name" required value={formData.name} onChange={handleChange} className="field" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="field" />
          </div>
          <div>
            <label htmlFor="description" className="field-label">Project description</label>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              value={formData.description}
              onChange={handleChange}
              className="field resize-none"
              placeholder="Your goals, timeline and estimated budget…"
            />
          </div>

          <button type="submit" disabled={mutation.isPending} className="btn btn-accent w-full sm:w-auto">
            {mutation.isPending ? 'Sending…' : 'Send request'}
          </button>

          <p className="text-sm text-ink/60">
            By submitting this form, you agree that we may use your details to respond to your
            enquiry. Read our{' '}
            <Link className="link-underline" to="/privacy-policy">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
