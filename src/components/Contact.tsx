'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle, Mail, MapPin, MessageCircle, Phone, Send, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { externalLinkProps, site } from '@/data/site';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwoonea';
const STATUS_RESET_MS = 6000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'name' | 'email' | 'subject' | 'message';
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) errors.name = 'Name is required';

  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email';

  if (!values.subject.trim()) errors.subject = 'Subject is required';

  if (!values.message.trim()) errors.message = 'Message is required';
  else if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';

  return errors;
}

const contactMethods = [
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: 'Phone / WhatsApp', value: site.phone.display, href: site.phone.whatsappUrl },
  { icon: MapPin, label: 'Location', value: site.location, href: null },
];

export default function Contact() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  useEffect(() => {
    if (status !== 'success' && status !== 'error') return;

    const timeout = window.setTimeout(() => setStatus('idle'), STATUS_RESET_MS);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    setValues((current) => ({ ...current, [name]: event.target.value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('sending');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        // FormData includes the hidden _gotcha honeypot field Formspree uses to filter spam.
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error(`Formspree responded with ${response.status}`);

      setValues(emptyForm);
      setStatus('success');
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Let's Connect"
          icon={Zap}
          title="Get In Touch"
          description="Have a project in mind? Let's work together to bring your ideas to life."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="card p-8">
              <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
                <MessageCircle className="h-6 w-6 text-slate-700 dark:text-slate-200" aria-hidden="true" />
                Let&apos;s Talk
              </h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                I&apos;m always interested in hearing about new projects and opportunities. Whether you have a
                question or just want to say hi, feel free to reach out!
              </p>
            </div>

            <ul className="space-y-4">
              {contactMethods.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="card flex items-center gap-4 p-5">
                  <span className="inline-flex rounded-md bg-slate-900 p-3 text-white dark:bg-slate-100 dark:text-slate-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        {...externalLinkProps(href)}
                        className="break-all font-semibold text-slate-900 transition-colors hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-slate-900 dark:text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={site.phone.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-emerald-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          <form onSubmit={handleSubmit} noValidate className="card space-y-6 p-8">
            <Field
              name="name"
              label="Your Name"
              value={values.name}
              error={errors.name}
              onChange={handleChange}
              autoComplete="name"
              placeholder="John Doe"
            />
            <Field
              name="email"
              label="Your Email"
              type="email"
              value={values.email}
              error={errors.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="john@example.com"
            />
            <Field
              name="subject"
              label="Subject"
              value={values.subject}
              error={errors.subject}
              onChange={handleChange}
              placeholder="Project Inquiry"
            />
            <Field
              name="message"
              label="Message"
              multiline
              value={values.message}
              error={errors.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
            />

            {/* Honeypot: hidden from people, filled in by bots. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`inline-flex w-full items-center justify-center gap-3 rounded-md px-8 py-4 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                status === 'success'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white'
              }`}
            >
              {status === 'sending' ? (
                <>
                  <span
                    className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent"
                    aria-hidden="true"
                  />
                  Sending...
                </>
              ) : status === 'success' ? (
                <>
                  <CheckCircle className="h-5 w-5" aria-hidden="true" />
                  Message Sent!
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400">
                  <CheckCircle className="h-5 w-5" aria-hidden="true" />
                  Thank you! I&apos;ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center justify-center gap-2 rounded-md border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder: string;
  type?: 'text' | 'email';
  autoComplete?: string;
  multiline?: boolean;
}

function Field({ name, label, error, multiline = false, type = 'text', ...inputProps }: FieldProps) {
  const errorId = `${name}-error`;
  const sharedProps = {
    id: name,
    name,
    required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `w-full rounded-md border bg-white px-4 py-3 text-slate-900 transition-colors placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:bg-slate-800 dark:text-white dark:focus:border-slate-300 dark:focus:ring-slate-100/10 ${
      error ? 'border-red-500 dark:border-red-500' : 'border-slate-200 dark:border-slate-600'
    } ${multiline ? 'resize-none' : ''}`,
    ...inputProps,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label} <span aria-hidden="true">*</span>
      </label>
      {multiline ? <textarea rows={5} {...sharedProps} /> : <input type={type} {...sharedProps} />}
      {error && (
        <p id={errorId} className="mt-1 flex items-center gap-1 text-sm text-red-600 dark:text-red-400">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
