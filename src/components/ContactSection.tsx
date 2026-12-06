import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BOOKING_SERVICES,
  BOOKING_TIME_SLOTS,
  BOOKING_WHY_ITEMS,
  BRAND,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import {
  EASE_CINEMATIC,
  MagneticWrapper,
  RevealBlock,
} from './motion/MotionPrimitives';

const WHY_BOOK_ICONS = [Calendar, MessageCircle, ShieldCheck];

interface ContactSectionProps {
  selectedPackageName: string;
  inquiryContextNote: string;
  inquiryTriggerCount: number;
}

interface FormValues {
  name: string;
  email: string;
  whatsappPhone: string;
  storeBrand: string;
  packageChoice: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  whatsappPhone?: string;
  preferredDate?: string;
  message?: string;
}

interface SubmissionReceipt {
  id: string;
  receivedAt: string;
  inquiry: {
    name: string;
    email: string;
    whatsappPhone: string;
    storeBrand: string;
    packageChoice: string;
    preferredDate: string;
    preferredTime: string;
  };
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getTomorrowIsoDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

function getTodayIsoDate(): string {
  return new Date().toISOString().split('T')[0];
}

function matchPackageToBookingService(packageName: string): string {
  if (!packageName) return BOOKING_SERVICES[2].name;
  const direct = BOOKING_SERVICES.find(
    (s) => s.pricingPackageName === packageName || s.name === packageName
  );
  if (direct) return direct.name;

  const lower = packageName.toLowerCase();
  if (lower.includes('starter') || lower.includes('landing')) return BOOKING_SERVICES[0].name;
  if (lower.includes('redesign') || lower.includes('cro')) return BOOKING_SERVICES[1].name;
  if (lower.includes('plus') || lower.includes('liquid') || lower.includes('scale')) {
    return BOOKING_SERVICES[3].name;
  }
  if (lower.includes('speed') || lower.includes('seo')) return BOOKING_SERVICES[4].name;
  return BOOKING_SERVICES[2].name;
}

export function ContactSection({
  selectedPackageName,
  inquiryContextNote,
  inquiryTriggerCount,
}: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const minDate = useMemo(() => getTodayIsoDate(), []);
  const defaultDate = useMemo(() => getTomorrowIsoDate(), []);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    whatsappPhone: '',
    storeBrand: '',
    packageChoice: matchPackageToBookingService(selectedPackageName),
    preferredDate: defaultDate,
    preferredTime: BOOKING_TIME_SLOTS[1],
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
          nextMessage = `Interested in: ${inquiryContextNote}\n\nProject objectives & key goals:\n`;
        }
      } else if (hasAutoPrefix) {
        nextMessage = '';
      }

      return {
        ...prev,
        packageChoice: matchPackageToBookingService(selectedPackageName),
        message: nextMessage,
      };
    });
  }, [inquiryTriggerCount, selectedPackageName, inquiryContextNote]);

  const buildBookingBody = (data: {
    id?: string;
    name: string;
    email: string;
    whatsappPhone: string;
    storeBrand: string;
    packageChoice: string;
    preferredDate: string;
    preferredTime: string;
    message: string;
  }) => {
    return [
      data.id ? `Booking Reference: ${data.id}` : 'New Shopify Project Booking',
      `Selected Service: ${data.packageChoice}`,
      `Kickoff Date & Time: ${data.preferredDate} at ${data.preferredTime}`,
      `Full Name: ${data.name || 'Not provided'}`,
      `Business Email: ${data.email || 'Not provided'}`,
      `WhatsApp / Phone: ${data.whatsappPhone || 'Not provided'}`,
      `Store URL / Brand Name: ${data.storeBrand || 'Not provided'}`,
      '',
      'Project Objectives:',
      data.message || 'Looking to discuss a new Shopify project.',
    ].join('\n');
  };

  const liveMailtoHref = useMemo(() => {
    const subject = `Shopify Project Booking: ${values.packageChoice} (${values.preferredDate})`;
    const body = buildBookingBody(values);
    return `mailto:${BRAND.emailPlaceholder}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values]);

  const liveWhatsappHref = useMemo(() => {
    const text = `Hi Pelumi (K Bright), I want to book a Shopify project:\n\n${buildBookingBody(values)}`;
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }, [values]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please provide a business email so Pelumi can reply.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@brand.com).';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred kickoff date.';
    }

    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message =
        'Please share your project objectives (at least 15 characters).';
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

  const triggerMailtoLaunch = (href: string) => {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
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
        body: JSON.stringify({
          ...values,
          timeline: `${values.preferredDate} · ${values.preferredTime}`,
        }),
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
          data.error || 'Could not confirm your booking. Please review the form and try again.'
        );
        return;
      }

      const confirmedReceipt: SubmissionReceipt = {
        id: data.id || `KB-${Date.now().toString().slice(-6)}`,
        receivedAt: data.receivedAt || new Date().toISOString(),
        inquiry: {
          name: data.inquiry?.name || values.name,
          email: data.inquiry?.email || values.email,
          whatsappPhone: data.inquiry?.whatsappPhone || values.whatsappPhone,
          storeBrand: data.inquiry?.storeBrand || values.storeBrand,
          packageChoice: data.inquiry?.packageChoice || values.packageChoice,
          preferredDate: data.inquiry?.preferredDate || values.preferredDate,
          preferredTime: data.inquiry?.preferredTime || values.preferredTime,
        },
        message: values.message,
      };

      setReceipt(confirmedReceipt);

      const confirmedSubject = `[${confirmedReceipt.id}] Shopify Booking: ${confirmedReceipt.inquiry.packageChoice}`;
      const confirmedBody = buildBookingBody({
        id: confirmedReceipt.id,
        ...confirmedReceipt.inquiry,
        message: confirmedReceipt.message,
      });
      triggerMailtoLaunch(
        `mailto:${BRAND.emailPlaceholder}?subject=${encodeURIComponent(
          confirmedSubject
        )}&body=${encodeURIComponent(confirmedBody)}`
      );
    } catch {
      setSubmitError(
        `Network error while booking. You can send directly via email (${BRAND.emailPlaceholder}) or WhatsApp below.`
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
      whatsappPhone: '',
      storeBrand: '',
      packageChoice: BOOKING_SERVICES[2].name,
      preferredDate: defaultDate,
      preferredTime: BOOKING_TIME_SLOTS[1],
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
      <div id="booking" className="absolute -top-20 left-0" aria-hidden="true" />
      {/* Subtle burgundy radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Column: Why Book Directly + Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Direct Online Booking"
              title="Book Your Shopify Project Directly Online."
              description="No endless back-and-forth emails. Select your Shopify service, pick a date and time slot that fits your schedule, and lock in your project kickoff with Pelumi Babalola (K Bright)."
            />

            {/* Why Book Directly List */}
            <RevealBlock delay={0.08} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                Why Book Directly
              </p>
              <div className="space-y-3.5">
                {BOOKING_WHY_ITEMS.map((item, idx) => {
                  const Icon = WHY_BOOK_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-subtle-border glass-card p-4 sm:p-5 flex items-start gap-3.5"
                    >
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-deep-burgundy border border-wine-red text-soft-rose shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-warm-ivory">{item.title}</h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-secondary-light">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>

            {/* Direct Contact Info Box */}
            <RevealBlock
              delay={0.14}
              className="rounded-xl border border-muted-rose/45 glass-burgundy p-6 sm:p-7 space-y-5 text-warm-ivory"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                  Direct Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${BRAND.emailPlaceholder}`}
                    data-cursor-text="Email"
                    className="text-sm sm:text-base font-semibold text-warm-ivory hover:text-soft-rose transition-colors truncate min-w-0 flex-1"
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

              <div className="pt-4 border-t border-muted-rose/35">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                  WhatsApp Direct
                </p>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="WhatsApp"
                  className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-warm-ivory hover:text-soft-rose transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-dusty-blush shrink-0" />
                  <span>{BRAND.whatsappDisplay}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-muted-rose/35 flex items-center gap-2 text-xs text-soft-rose">
                <ShieldCheck className="w-4 h-4 text-dusty-blush shrink-0" />
                <span>{BRAND.locationLine}</span>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: 3-Step Direct Online Booking System */}
          <RevealBlock delay={0.14} className="lg:col-span-7">
            <div className="rounded-xl border border-subtle-border glass-card p-6 sm:p-8 lg:p-9">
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
                    className="space-y-6 py-2"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="w-6 h-6 text-dusty-blush shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-2xl font-medium text-warm-ivory">
                          Shopify Project Booking Confirmed
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed font-normal text-secondary-light">
                          Thank you, {receipt.inquiry.name}. Your booking slot for{' '}
                          <span className="text-warm-ivory font-medium">
                            {receipt.inquiry.packageChoice}
                          </span>{' '}
                          has been reserved under reference{' '}
                          <span className="font-semibold text-dusty-blush tabular-nums">
                            {receipt.id}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <dl className="rounded-xl border border-subtle-border bg-near-black/80 p-5 space-y-3 text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Reference ID</dt>
                        <dd className="text-warm-ivory font-medium tabular-nums">{receipt.id}</dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Shopify Service</dt>
                        <dd className="text-warm-ivory font-medium">
                          {receipt.inquiry.packageChoice}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Reserved Slot</dt>
                        <dd className="text-warm-ivory font-medium tabular-nums">
                          {receipt.inquiry.preferredDate} · {receipt.inquiry.preferredTime}
                        </dd>
                      </div>
                      {receipt.inquiry.storeBrand ? (
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                          <dt className="text-muted-text">Brand / Store</dt>
                          <dd className="text-warm-ivory font-medium">
                            {receipt.inquiry.storeBrand}
                          </dd>
                        </div>
                      ) : null}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-muted-text">Reply Email</dt>
                        <dd className="text-warm-ivory font-medium break-all sm:break-normal">
                          {receipt.inquiry.email}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3.5">
                      <a
                        href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Pelumi (K Bright), I just booked my Shopify project (${receipt.id}):\n\n${buildBookingBody({
                            id: receipt.id,
                            ...receipt.inquiry,
                            message: receipt.message,
                          })}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-text="WhatsApp"
                        className="btn-sheen inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Instant WhatsApp Confirmation</span>
                      </a>

                      <a
                        href={`mailto:${BRAND.emailPlaceholder}?subject=${encodeURIComponent(
                          `[${receipt.id}] Shopify Booking: ${receipt.inquiry.packageChoice}`
                        )}&body=${encodeURIComponent(
                          buildBookingBody({
                            id: receipt.id,
                            ...receipt.inquiry,
                            message: receipt.message,
                          })
                        )}`}
                        data-cursor-text="Email"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-warm-ivory bg-elevated-surface hover:bg-burgundy border border-subtle-border rounded-lg transition-colors"
                      >
                        <Mail className="w-4 h-4 text-dusty-blush" />
                        <span>Email Details to {BRAND.emailPlaceholder}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-secondary-light hover:text-warm-ivory transition-colors cursor-pointer"
                      >
                        Book Another Slot
                      </button>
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
                    className="space-y-8"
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

                    {/* Select Shopify Service */}
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                          Select Your Shopify Service
                        </span>
                        <span className="text-xs text-muted-text tabular-nums">5 Options</span>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5" role="radiogroup" aria-label="Shopify booking service options">
                        {BOOKING_SERVICES.map((svc) => {
                          const isSelected = values.packageChoice === svc.name;
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() =>
                                setValues((prev) => ({ ...prev, packageChoice: svc.name }))
                              }
                              data-cursor-text="Select"
                              className={`w-full text-left rounded-lg border px-4 py-3.5 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                                isSelected
                                  ? 'border-wine-red bg-deep-burgundy/75 shadow-[0_10px_28px_-14px_rgba(116,1,23,0.7)]'
                                  : 'border-subtle-border bg-near-black/75 hover:border-muted-rose/60'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-semibold text-warm-ivory">
                                    {svc.name}
                                  </span>
                                  {svc.popular ? (
                                    <span className="text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded bg-wine-red text-warm-ivory">
                                      MOST POPULAR
                                    </span>
                                  ) : null}
                                </div>
                                <p className="mt-0.5 text-xs text-secondary-light">
                                  {svc.turnaround}
                                </p>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-sm font-semibold text-soft-rose tabular-nums">
                                  {svc.priceLabel}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                    isSelected
                                      ? 'border-dusty-blush bg-wine-red'
                                      : 'border-muted-text'
                                  }`}
                                >
                                  {isSelected ? (
                                    <span className="w-1.5 h-1.5 rounded-full bg-warm-ivory" />
                                  ) : null}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Pick Kickoff Date & Time Slot */}
                    <div className="space-y-4 pt-6 border-t border-subtle-border">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                        Pick Kickoff Date &amp; Time Slot
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="booking-date"
                            className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.08em] text-secondary-light mb-2"
                          >
                            <Calendar className="w-3.5 h-3.5 text-dusty-blush" />
                            <span>Preferred Date</span>
                          </label>
                          <input
                            id="booking-date"
                            name="preferredDate"
                            type="date"
                            min={minDate}
                            value={values.preferredDate}
                            onChange={(e) => {
                              setValues((prev) => ({ ...prev, preferredDate: e.target.value }));
                              if (errors.preferredDate) {
                                setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.preferredDate)}
                            className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory focus:border-wine-red transition-colors"
                          />
                          {errors.preferredDate ? (
                            <p className="mt-1 text-xs text-soft-rose">{errors.preferredDate}</p>
                          ) : null}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-time"
                            className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.08em] text-secondary-light mb-2"
                          >
                            <Clock className="w-3.5 h-3.5 text-dusty-blush" />
                            <span>Time Slot</span>
                          </label>
                          <select
                            id="booking-time"
                            name="preferredTime"
                            value={values.preferredTime}
                            onChange={(e) =>
                              setValues((prev) => ({ ...prev, preferredTime: e.target.value }))
                            }
                            className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory focus:border-wine-red transition-colors"
                          >
                            {BOOKING_TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Project & Client Details */}
                    <div className="space-y-5 pt-6 border-t border-subtle-border">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                        Your Details &amp; Project Objectives
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-warm-ivory mb-2"
                          >
                            Full Name
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Jordan Taylor"
                            value={values.name}
                            onChange={(e) => {
                              setValues((prev) => ({ ...prev, name: e.target.value }));
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory placeholder:text-muted-text transition-colors ${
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
                            Business Email
                          </label>
                          <input
                            ref={emailInputRef}
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="founder@yourbrand.com"
                            value={values.email}
                            onChange={(e) => {
                              setValues((prev) => ({ ...prev, email: e.target.value }));
                              if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory placeholder:text-muted-text transition-colors ${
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

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-whatsapp"
                            className="block text-sm font-medium text-warm-ivory mb-2"
                          >
                            WhatsApp / Phone Number
                          </label>
                          <input
                            id="contact-whatsapp"
                            name="whatsappPhone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+1 (555) 234-5678"
                            value={values.whatsappPhone}
                            onChange={(e) =>
                              setValues((prev) => ({ ...prev, whatsappPhone: e.target.value }))
                            }
                            className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory placeholder:text-muted-text focus:border-wine-red transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-store"
                            className="block text-sm font-medium text-warm-ivory mb-2"
                          >
                            Store URL / Brand Name
                          </label>
                          <input
                            id="contact-store"
                            name="storeBrand"
                            type="text"
                            placeholder="yourbrand.com / Brand Name"
                            value={values.storeBrand}
                            onChange={(e) =>
                              setValues((prev) => ({ ...prev, storeBrand: e.target.value }))
                            }
                            className="w-full rounded-lg border border-subtle-border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory placeholder:text-muted-text focus:border-wine-red transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <label
                            htmlFor="contact-message"
                            className="block text-sm font-medium text-warm-ivory"
                          >
                            Project Objectives
                          </label>
                          <span className="text-xs text-muted-text tabular-nums">
                            {values.message.trim().length} chars
                          </span>
                        </div>
                        <textarea
                          ref={messageInputRef}
                          id="contact-message"
                          name="message"
                          rows={4}
                          placeholder="Share your Shopify goals, product count, reference stores, or CRO bottlenecks..."
                          value={values.message}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, message: e.target.value }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          className={`w-full rounded-lg border bg-near-black/85 px-4 py-3 text-sm sm:text-base text-warm-ivory placeholder:text-muted-text transition-colors resize-y ${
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

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                        <MagneticWrapper className="w-full sm:flex-1" strength={0.18}>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            data-cursor-text={isSubmitting ? 'Booking' : 'Book'}
                            className="btn-sheen group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-warm-ivory bg-wine-red hover:bg-dark-wine disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-[0_12px_28px_-14px_rgba(116,1,23,0.75)]"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>CONFIRMING BOOKING...</span>
                              </>
                            ) : (
                              <>
                                <Mail className="w-4 h-4" />
                                <span>CONFIRM &amp; BOOK SHOPIFY PROJECT</span>
                              </>
                            )}
                          </button>
                        </MagneticWrapper>

                        <a
                          href={liveWhatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-text="WhatsApp"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-warm-ivory glass-burgundy hover:border-dusty-blush/60 border border-muted-rose/45 rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-4 h-4 text-soft-rose" />
                          <span>WHATSAPP CONFIRM</span>
                        </a>
                      </div>

                      <p className="text-xs text-muted-text">
                        Sends booking details to{' '}
                        <a
                          href={liveMailtoHref}
                          className="text-dusty-blush hover:text-warm-ivory underline underline-offset-2"
                        >
                          {BRAND.emailPlaceholder}
                        </a>{' '}
                        and reserves your calendar slot immediately.
                      </p>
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
