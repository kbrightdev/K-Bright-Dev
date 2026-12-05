import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND, PRICING_PACKAGES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import {
  EASE_CINEMATIC,
  MagneticWrapper,
  RevealBlock,
} from './motion/MotionPrimitives';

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
  const prefersReduced = useReducedMotion();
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
    <section
      id="contact"
      className="relative py-24 sm:py-28 bg-near-black border-b border-subtle-border overflow-hidden"
    >
      {/* Subtle burgundy radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Glassmorphic Deep Burgundy Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="09"
              eyebrow="Start a Project"
              title="Tell me about what you are building."
              description="Share your goals, timeline, and the package that fits best. You will hear directly from Pelumi within one business day."
            />

            <RevealBlock
              delay={0.12}
              className="rounded-xl border border-muted-rose/45 glass-burgundy p-7 space-y-5 text-warm-ivory"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                  Direct Email (Placeholder)
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${BRAND.emailPlaceholder}`}
                    data-cursor-text="Email"
                    className="text-base font-semibold text-warm-ivory hover:text-soft-rose transition-colors truncate min-w-0 flex-1"
                  >
                    {BRAND.emailPlaceholder}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor-text={copiedEmail ? 'Copied' : 'Copy'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-warm-ivory bg-near-black/60 hover:bg-near-black/85 border border-muted-rose/45 rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-soft-rose" />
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

              <div className="pt-5 border-t border-muted-rose/35">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                  Practice Details
                </p>
                <p className="mt-1.5 text-sm font-medium text-warm-ivory">
                  {BRAND.name} · {BRAND.owner}
                </p>
                <p className="mt-1 text-xs text-soft-rose">{BRAND.locationLine}</p>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Validated Contact Form in Glassmorphic Card */}
          <RevealBlock delay={0.14} className="lg:col-span-7">
            <div className="rounded-xl border border-subtle-border glass-card p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {receipt ? (
                  <motion.div
                    key="receipt"
                    role="status"
                    aria-live="polite"
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="w-6 h-6 text-dusty-blush shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-2xl font-medium text-warm-ivory">
                          Project Inquiry Received
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed font-normal text-secondary-light">
                          Thank you, {receipt.inquiry.name}. Your inquiry for{' '}
                          <span className="text-warm-ivory font-medium">
                            {receipt.inquiry.packageChoice}
                          </span>{' '}
                          has been recorded by the server under reference{' '}
                          <span className="font-semibold text-dusty-blush tabular-nums">
                            {receipt.id}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <dl className="rounded-xl border border-subtle-border bg-near-black/80 p-5 space-y-3.5 text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Reference ID</dt>
                        <dd className="text-warm-ivory font-medium tabular-nums">{receipt.id}</dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Reply Email</dt>
                        <dd className="text-warm-ivory font-medium break-all sm:break-normal">
                          {receipt.inquiry.email}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Selected Package</dt>
                        <dd className="text-warm-ivory font-medium">
                          {receipt.inquiry.packageChoice}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Target Timeline</dt>
                        <dd className="text-warm-ivory font-medium">{receipt.inquiry.timeline}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn-sheen px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                      <a
                        href={`mailto:${BRAND.emailPlaceholder}?subject=${encodeURIComponent(
                          `[${receipt.id}] Project Inquiry: ${receipt.inquiry.packageChoice}`
                        )}&body=${encodeURIComponent(
                          `Name: ${receipt.inquiry.name}\nTimeline: ${receipt.inquiry.timeline}\n\n${receipt.message}`
                        )}`}
                        className="px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-elevated-surface hover:bg-burgundy border border-subtle-border rounded-lg transition-colors"
                      >
                        Open Copy in Email Client
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <AnimatePresence>
                      {submitError ? (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-start gap-3 rounded-xl border border-wine-red bg-deep-burgundy/65 px-4 py-3.5 text-sm text-soft-rose"
                        >
                          <AlertCircle className="w-5 h-5 text-dusty-blush shrink-0 mt-0.5" />
                          <span>{submitError}</span>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-warm-ivory mb-2"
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
                          className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-base text-warm-ivory placeholder:text-muted-text transition-colors ${
                            errors.name
                              ? 'border-wine-red focus:border-dusty-blush'
                              : 'border-subtle-border focus:border-wine-red'
                          }`}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-soft-rose"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-dusty-blush shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-warm-ivory mb-2"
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
                          className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-base text-warm-ivory placeholder:text-muted-text transition-colors ${
                            errors.email
                              ? 'border-wine-red focus:border-dusty-blush'
                              : 'border-subtle-border focus:border-wine-red'
                          }`}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-soft-rose"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-dusty-blush shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-package"
                          className="block text-sm font-medium text-warm-ivory mb-2"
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
                          className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-base text-warm-ivory focus:border-wine-red transition-colors"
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
                          className="block text-sm font-medium text-warm-ivory mb-2"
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
                          className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-base text-warm-ivory focus:border-wine-red transition-colors"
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
                          className="block text-sm font-medium text-warm-ivory"
                        >
                          Project Details
                        </label>
                        <span className="text-xs text-muted-text tabular-nums">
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
                        className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-base text-warm-ivory placeholder:text-muted-text transition-colors resize-y ${
                          errors.message
                            ? 'border-wine-red focus:border-dusty-blush'
                            : 'border-subtle-border focus:border-wine-red'
                        }`}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-soft-rose"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-dusty-blush shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-muted-text">
                        Validated client-side and persisted via POST /api/contact.
                      </p>
                      <MagneticWrapper className="w-full sm:w-auto" strength={0.2}>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          data-cursor-text={isSubmitting ? 'Sending' : 'Send'}
                          className="btn-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_28px_-14px_rgba(116,1,23,0.75)]"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Sending Inquiry...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Project Inquiry</span>
                              <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </>
                          )}
                        </button>
                      </MagneticWrapper>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
