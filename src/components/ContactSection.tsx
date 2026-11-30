import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  Send,
} from 'lucide-react';
import { BRAND, PRICING_PACKAGES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  selectedPackageName: string;
  inquiryContextNote: string;
  inquiryTriggerCount: number;
}

interface FormValues {
  name: string;
  email: string;
  packageChoice: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  packageChoice?: string;
  message?: string;
}

interface SubmissionReceipt {
  id: string;
  receivedAt: string;
  inquiry: {
    name: string;
    email: string;
    packageChoice: string;
    timeline: string;
  };
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  selectedPackageName,
  inquiryContextNote,
  inquiryTriggerCount,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    packageChoice: selectedPackageName || PRICING_PACKAGES[1].name,
    timeline: 'Flexible / Exploring scope',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (inquiryTriggerCount === 0) return;

    setReceipt(null);
    setErrors({});
    setSubmitError('');
    setValues((prev) => {
      const hasAutoPrefix = prev.message.startsWith('Interested in:');
      let nextMessage = prev.message;

      if (inquiryContextNote) {
        if (!prev.message || hasAutoPrefix) {
          nextMessage = `Interested in: ${inquiryContextNote}\n\nProject goals & key requirements:\n`;
        }
      } else if (hasAutoPrefix) {
        nextMessage = '';
      }

      return {
        ...prev,
        packageChoice: selectedPackageName || prev.packageChoice,
        message: nextMessage,
      };
    });
  }, [inquiryTriggerCount, selectedPackageName, inquiryContextNote]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please provide an email address so Pelumi can reply.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }

    if (!form.packageChoice) {
      nextErrors.packageChoice = 'Please choose a package or inquiry type.';
    }

    if (!form.message.trim() || form.message.trim().length < 20) {
      nextErrors.message =
        'Please share a short project summary (at least 20 characters).';
    }

    return nextErrors;
  };

  const focusFirstInvalid = (nextErrors: FormErrors) => {
    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.email) {
      emailInputRef.current?.focus();
    } else if (nextErrors.message) {
      messageInputRef.current?.focus();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalid(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        id?: string;
        receivedAt?: string;
        error?: string;
        fieldErrors?: FormErrors;
        inquiry?: SubmissionReceipt['inquiry'];
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          focusFirstInvalid(data.fieldErrors);
        }
        setSubmitError(
          data.error || 'Could not submit your inquiry. Please review the form and try again.'
        );
        return;
      }

      if (!data.id || !data.receivedAt || !data.inquiry) {
        setSubmitError('Unexpected server response. Please try again.');
        return;
      }

      setReceipt({
        id: data.id,
        receivedAt: data.receivedAt,
        inquiry: data.inquiry,
        message: values.message,
      });
    } catch {
      setSubmitError(
        'Network error while submitting your inquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
    setSubmitError('');
    setValues({
      name: '',
      email: '',
      packageChoice: PRICING_PACKAGES[1].name,
      timeline: 'Flexible / Exploring scope',
      message: '',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.emailPlaceholder);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-[#03060D] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="09"
              eyebrow="Start a Project"
              title="Tell me about what you are building."
              description="Share your goals, timeline, and the package that fits best. You will hear directly from Pelumi within one business day."
            />

            <div className="rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7D8FB5]">
                  Direct Email (Placeholder)
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${BRAND.emailPlaceholder}`}
                    className="text-base font-semibold text-white hover:text-[#60A5FA] transition-colors truncate min-w-0 flex-1"
                  >
                    {BRAND.emailPlaceholder}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#D6E0F5] bg-[#0D1A38] hover:bg-[#142650] border border-[#1E3160] rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#152242]">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7D8FB5]">
                  Practice Details
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#E2EAFF]">
                  {BRAND.name} · {BRAND.owner}
                </p>
                <p className="mt-1 text-xs text-[#8CA0C9]">{BRAND.locationLine}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#192950] bg-gradient-to-b from-[#081229] to-[#060D1E] p-6 sm:p-9 shadow-[0_28px_60px_-30px_rgba(0,0,0,0.8)]">
              {receipt ? (
                <div role="status" aria-live="polite" className="space-y-6 py-4">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Project Inquiry Received
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A7B4D1]">
                        Thank you, {receipt.inquiry.name}. Your inquiry for{' '}
                        <span className="text-white font-medium">
                          {receipt.inquiry.packageChoice}
                        </span>{' '}
                        has been recorded by the server under reference{' '}
                        <span className="font-mono text-[#93C5FD] tabular-nums">
                          {receipt.id}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="rounded-xl border border-[#162344] bg-[#040812] p-5 space-y-3.5 text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#8CA0C9]">Reference ID</dt>
                      <dd className="font-mono text-white font-medium tabular-nums">
                        {receipt.id}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#8CA0C9]">Reply Email</dt>
                      <dd className="text-white font-medium break-all sm:break-normal">
                        {receipt.inquiry.email}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#8CA0C9]">Selected Package</dt>
                      <dd className="text-white font-medium">
                        {receipt.inquiry.packageChoice}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#8CA0C9]">Target Timeline</dt>
                      <dd className="text-white font-medium">{receipt.inquiry.timeline}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href={`mailto:${BRAND.emailPlaceholder}?subject=${encodeURIComponent(
                        `[${receipt.id}] Project Inquiry: ${receipt.inquiry.packageChoice}`
                      )}&body=${encodeURIComponent(
                        `Name: ${receipt.inquiry.name}\nTimeline: ${receipt.inquiry.timeline}\n\n${receipt.message}`
                      )}`}
                      className="px-5 py-2.5 text-sm font-semibold text-[#D6E0F5] bg-[#0D1A38] hover:bg-[#142650] border border-[#1E3160] rounded-lg transition-colors"
                    >
                      Open Copy in Email Client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {submitError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-500/50 bg-rose-950/40 px-4 py-3.5 text-sm text-rose-200"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#E2EAFF] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-lg border bg-[#040812] px-4 py-3 text-sm text-white placeholder:text-[#5B6D94] transition-colors ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-400'
                            : 'border-[#1C2C54] focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#E2EAFF] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        ref={emailInputRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-lg border bg-[#040812] px-4 py-3 text-sm text-white placeholder:text-[#5B6D94] transition-colors ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-400'
                            : 'border-[#1C2C54] focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-package"
                        className="block text-sm font-medium text-[#E2EAFF] mb-2"
                      >
                        Package / Engagement
                      </label>
                      <select
                        id="contact-package"
                        name="packageChoice"
                        value={values.packageChoice}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, packageChoice: e.target.value }));
                          if (errors.packageChoice) {
                            setErrors((prev) => ({ ...prev, packageChoice: undefined }));
                          }
                        }}
                        className="w-full rounded-lg border border-[#1C2C54] bg-[#040812] px-4 py-3 text-sm text-white focus:border-[#3B82F6] transition-colors"
                      >
                        {PRICING_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.name}>
                            {pkg.name} ({pkg.pricePlaceholder})
                          </option>
                        ))}
                        <option value="Custom Scope / General Inquiry">
                          Custom Scope / General Inquiry
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-sm font-medium text-[#E2EAFF] mb-2"
                      >
                        Target Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={values.timeline}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="w-full rounded-lg border border-[#1C2C54] bg-[#040812] px-4 py-3 text-sm text-white focus:border-[#3B82F6] transition-colors"
                      >
                        <option value="Immediate (Next 2 weeks)">
                          Immediate (Next 2 weeks)
                        </option>
                        <option value="Within 1 month">Within 1 month</option>
                        <option value="1–3 months">1–3 months</option>
                        <option value="Flexible / Exploring scope">
                          Flexible / Exploring scope
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#E2EAFF]"
                      >
                        Project Details
                      </label>
                      <span className="font-mono text-xs text-[#7D8FB5] tabular-nums">
                        {values.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      ref={messageInputRef}
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Describe your website goals, pages needed, key integrations, or any existing URL you are replacing..."
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full rounded-lg border bg-[#040812] px-4 py-3 text-sm text-white placeholder:text-[#5B6D94] transition-colors resize-y ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-[#1C2C54] focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#7D8FB5]">
                      Validated client-side and persisted via POST /api/contact.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_30px_-10px_rgba(37,99,235,0.6)]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Inquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
