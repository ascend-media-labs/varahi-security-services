import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/securityData';
import Reveal from './Reveal';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;
type TouchedFields = Partial<Record<FieldName, boolean>>;

const DEFAULT_SERVICE_OPTIONS = [
  'Gate Pass',
  'Visitor Pass',
  'Staff Movement Register',
  'Inward Register',
  'Outward Register',
  'Information Register',
  'Vehicle Movement Register',
  'Complete Safety Check',
];

const SERVICE_OPTIONS =
  SERVICES.length > 0 ? SERVICES.map((s) => s.title) : DEFAULT_SERVICE_OPTIONS;

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0] ?? 'Corporate Security',
  message: '',
};

const VALID_SERVICE_TITLES = new Set(SERVICE_OPTIONS);

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name': {
      if (!trimmed) return 'Full name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters.';
      if (trimmed.length > 80) return 'Full name cannot exceed 80 characters.';
      if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        return 'Use letters, spaces, or periods only (no numbers).';
      }
      return undefined;
    }

    case 'phone': {
      if (!trimmed) return 'Phone number is required.';
      if (!/^[+\d\s()-]+$/.test(trimmed)) {
        return 'Enter digits only (optional + country code).';
      }
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return 'Enter a valid 10 to 15-digit phone number.';
      }
      if (/^(\d)\1{9,}$/.test(digitsOnly)) {
        return 'Please enter a valid contact phone number.';
      }
      return undefined;
    }

    case 'email': {
      if (!trimmed) return 'Email address is required.';
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
        return 'Enter a valid email (e.g. name@company.com).';
      }
      return undefined;
    }

    case 'service': {
      if (!VALID_SERVICE_TITLES.has(value)) {
        return 'Please select a valid security service.';
      }
      return undefined;
    }

    case 'message': {
      if (!trimmed) return 'Please describe your security requirement.';
      if (trimmed.length < 15) {
        const remaining = 15 - trimmed.length;
        return `Enter at least 15 characters (${remaining} more needed).`;
      }
      if (trimmed.length > 1000) {
        return 'Message cannot exceed 1000 characters.';
      }
      return undefined;
    }
  }
}

function validateAll(form: FormValues): FormErrors {
  const fields: FieldName[] = ['name', 'phone', 'email', 'service', 'message'];
  const nextErrors: FormErrors = {};
  for (const field of fields) {
    const err = validateField(field, form[field]);
    if (err) nextErrors[field] = err;
  }
  return nextErrors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleFieldChange = (field: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (submittedData) setSubmittedData(null);

    if (touched[field] || errors[field] || submitAttempted) {
      const nextError = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleFieldBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextError = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: nextError }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({
      name: true,
      phone: true,
      email: true,
      service: true,
      message: true,
    });

    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as FieldName[];
    if (errorKeys.length > 0) {
      const firstErrorId = `contact-${errorKeys[0]}`;
      document.getElementById(firstErrorId)?.focus();
      return;
    }

    const trimmedData = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: values.service,
      message: values.message.trim(),
    };

    setSubmittedData(trimmedData);

    const inquiryMessage = [
      `*New Inquiry - VARAHI SECURITY SERVICES*`,
      ``,
      `*Full Name:* ${trimmedData.name}`,
      `*Phone Number:* ${trimmedData.phone}`,
      `*Email Address:* ${trimmedData.email}`,
      `*Service Required:* ${trimmedData.service}`,
      `*Message:* ${trimmedData.message}`,
    ].join('\n');

    const whatsappRedirectUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;

    if (typeof window !== 'undefined') {
      const newWin = window.open(whatsappRedirectUrl, '_blank');
      if (!newWin || newWin.closed || typeof newWin.closed === 'undefined') {
        window.location.href = whatsappRedirectUrl;
      }
    }

    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  const isFieldValid = (field: FieldName) =>
    Boolean(touched[field] && values[field].trim() && !errors[field]);

  const errorCount = Object.values(errors).filter(Boolean).length;

  const whatsappMessage = encodeURIComponent(
    'Hello VARAHI SECURITY SERVICES, I would like to inquire about your security services.'
  );
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-2.5 sm:py-3 lg:py-3.5 bg-[#FFFFFF] scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <Reveal className="mb-2.5 sm:mb-3">
          <p className="text-xs font-semibold text-[#F00000] tracking-wide mb-0.5 whitespace-nowrap">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] text-[#112B99] tracking-tight leading-tight mb-0.5 sm:whitespace-nowrap"
          >
            Request a Security Consultation
          </h2>
          <p className="text-xs sm:text-[13.5px] text-slate-600 leading-snug lg:whitespace-nowrap">
            Reach out to discuss guarding schedules, site assessments, or event
            protection requirements with our operations desk.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Left Column: Contact Details, WhatsApp CTA & Map Location */}
          <Reveal direction="left" className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] space-y-3 service-card-premium">
              <h3 className="font-display font-bold text-base sm:text-lg text-[#F00000]">
                Head Office & Control Desk
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 leading-none mb-0.5">
                      Office Address
                    </p>
                    <p className="text-xs font-medium text-[#172033] leading-snug">
                      {CONTACT_INFO.addressLine1}
                    </p>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {CONTACT_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 leading-none mb-0.5">
                      Phone Number
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="font-mono text-xs sm:text-[13px] font-semibold text-[#172033] hover:text-[#F00000] transition-colors"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 leading-none mb-0.5">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-xs font-medium text-[#172033] hover:text-[#F00000] transition-colors break-all leading-snug block"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 leading-none mb-0.5">
                      Operations Hours
                    </p>
                    <p className="text-xs text-slate-700 leading-snug">
                      {CONTACT_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#112B99] hover:bg-[#0D2278] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112B99]"
                >
                  <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Clean Google Maps Embed Placeholder Card */}
            <div className="rounded-2xl overflow-hidden border-2 border-[#F00000] bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 flex-1 flex flex-col justify-between min-h-[145px] service-card-premium">
              <div className="relative flex-1 bg-[#E9EEF6] p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden">
                {/* Architectural Grid Pattern */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-45"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="city-grid"
                      width="36"
                      height="36"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 36 0 L 0 0 0 36"
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#city-grid)" />
                  <path
                    d="M 0 90 Q 140 65 280 95 T 520 75"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                  />
                  <path
                    d="M 160 0 L 185 200"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#F00000] bg-white/95 px-2.5 py-1 rounded-md border border-[#F00000]/25">
                    Google Maps Location Placeholder
                  </span>
                </div>

                <div className="relative z-10 mt-3 flex items-end justify-between gap-3">
                  <div className="bg-white/95 backdrop-blur-xs px-3 py-2 rounded-lg border border-[#F00000]/25 max-w-xs">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#F00000] shrink-0"
                        aria-hidden="true"
                      />
                      <p className="font-display font-bold text-[11px] text-[#172033]">
                        VARAHI SECURITY SERVICES
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Madhapur Main Road, Hyderabad 500081
                    </p>
                  </div>

                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#112B99] hover:bg-[#F00000] rounded-lg transition-colors shrink-0"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Static Demo Contact Form */}
          <Reveal direction="right" delay={80} className="lg:col-span-7">
            <div className="h-full p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] service-card-premium flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#F00000] mb-0.5">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mb-3">
                  Complete the form below to send your security inquiry directly to our operations desk via WhatsApp.
                </p>

                {submitAttempted && errorCount > 0 && !submittedData && (
                  <div
                    role="alert"
                    className="mb-2.5 px-3 py-2 rounded-lg bg-red-50 border border-[#F00000]/30 text-[#991B1B] text-xs flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-[#F00000] shrink-0" aria-hidden="true" />
                    <span>
                      Please fix the {errorCount} highlighted{' '}
                      {errorCount === 1 ? 'field' : 'fields'} below before submitting.
                    </span>
                  </div>
                )}

                {submittedData && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs">
                      <p className="font-semibold mb-0.5">
                        Inquiry Sent to WhatsApp for {submittedData.name}!
                      </p>
                      <p className="text-emerald-900/85 leading-snug mb-1.5">
                        Your inquiry details for <strong>{submittedData.service}</strong> have been formatted and sent to WhatsApp. If WhatsApp did not open automatically, click below:
                      </p>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                          [
                            `*New Inquiry - VARAHI SECURITY SERVICES*`,
                            ``,
                            `*Full Name:* ${submittedData.name}`,
                            `*Phone Number:* ${submittedData.phone}`,
                            `*Email Address:* ${submittedData.email}`,
                            `*Service Required:* ${submittedData.service}`,
                            `*Message:* ${submittedData.message}`,
                          ].join('\n')
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-emerald-800 hover:text-emerald-950 underline"
                      >
                        <span>Open WhatsApp Chat Now →</span>
                      </a>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#172033] mb-1"
                      >
                        Full Name <span className="text-[#F00000]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={80}
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          onBlur={() => handleFieldBlur('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="e.g. Rajesh Kumar"
                          className={`w-full px-3 py-2 pr-8 text-xs sm:text-sm bg-white rounded-lg border text-[#172033] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.name
                              ? 'border-[#F00000] focus:ring-[#F00000]/20'
                              : isFieldValid('name')
                                ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/15'
                                : 'border-slate-300 focus:border-[#112B99] focus:ring-[#112B99]/15'
                          }`}
                        />
                        {isFieldValid('name') && (
                          <Check
                            className="w-4 h-4 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1 text-[11px] text-[#F00000] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#172033] mb-1"
                      >
                        Phone Number <span className="text-[#F00000]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          maxLength={20}
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          onBlur={() => handleFieldBlur('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          placeholder="+91 98765 43210"
                          className={`w-full px-3 py-2 pr-8 text-xs sm:text-sm bg-white rounded-lg border text-[#172033] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.phone
                              ? 'border-[#F00000] focus:ring-[#F00000]/20'
                              : isFieldValid('phone')
                                ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/15'
                                : 'border-slate-300 focus:border-[#112B99] focus:ring-[#112B99]/15'
                          }`}
                        />
                        {isFieldValid('phone') && (
                          <Check
                            className="w-4 h-4 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          className="mt-1 text-[11px] text-[#F00000] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#172033] mb-1"
                      >
                        Email Address <span className="text-[#F00000]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={120}
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          onBlur={() => handleFieldBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="name@company.com"
                          className={`w-full px-3 py-2 pr-8 text-xs sm:text-sm bg-white rounded-lg border text-[#172033] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.email
                              ? 'border-[#F00000] focus:ring-[#F00000]/20'
                              : isFieldValid('email')
                                ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/15'
                                : 'border-slate-300 focus:border-[#112B99] focus:ring-[#112B99]/15'
                          }`}
                        />
                        {isFieldValid('email') && (
                          <Check
                            className="w-4 h-4 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1 text-[11px] text-[#F00000] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Type */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#172033] mb-1"
                      >
                        Service Required
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        onBlur={() => handleFieldBlur('service')}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'contact-service-error' : undefined}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white rounded-lg border border-slate-300 text-[#172033] focus:outline-none focus:border-[#112B99] focus:ring-2 focus:ring-[#112B99]/15 transition-colors"
                      >
                        {SERVICE_OPTIONS.map((serviceTitle) => (
                          <option key={serviceTitle} value={serviceTitle}>
                            {serviceTitle}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          className="mt-1 text-[11px] text-[#F00000] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#172033]"
                      >
                        Message <span className="text-[#F00000]">*</span>
                      </label>
                      <span
                        className={`text-[11px] tabular-nums ${
                          values.message.trim().length >= 15
                            ? 'text-emerald-700 font-medium'
                            : 'text-slate-400'
                        }`}
                      >
                        {values.message.trim().length}/1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={2}
                      required
                      maxLength={1000}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      onBlur={() => handleFieldBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell us about your premises, shift requirements, or event dates (min 15 characters)..."
                      className={`w-full px-3 py-2 text-xs sm:text-sm bg-white rounded-lg border text-[#172033] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors resize-y ${
                        errors.message
                          ? 'border-[#F00000] focus:ring-[#F00000]/20'
                          : isFieldValid('message')
                            ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/15'
                            : 'border-slate-300 focus:border-[#112B99] focus:ring-[#112B99]/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1 text-[11px] text-[#F00000] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-slate-500">
                      Submitting will directly connect you to WhatsApp with your inquiry details.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#F00000] hover:bg-[#D10000] rounded-lg shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112B99]"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
