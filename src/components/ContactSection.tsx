import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  businessConfig,
  buildWhatsAppUrl,
  Language,
} from '../config/businessConfig';
import { translations } from '../config/translations';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  language: Language;
  selectedServiceKey: string;
}

interface FormState {
  name: string;
  phone: string;
  serviceKey: string;
  orderType: 'individual' | 'bulk';
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  serviceKey?: string;
  message?: string;
}

export function ContactSection({
  language,
  selectedServiceKey,
}: ContactSectionProps) {
  const t = translations[language].contact;

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    serviceKey: selectedServiceKey || 'police-uniforms',
    orderType: 'individual',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showAlternateWhatsApp, setShowAlternateWhatsApp] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);

  useEffect(() => {
    if (selectedServiceKey) {
      setForm((prev) => ({ ...prev, serviceKey: selectedServiceKey }));
    }
  }, [selectedServiceKey]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = t.errors.name;
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = t.errors.phone;
    }
    if (!data.serviceKey) {
      nextErrors.serviceKey = t.errors.service;
    }
    if (!data.message.trim() || data.message.trim().length < 6) {
      nextErrors.message = t.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const selectedServiceLabel =
      t.serviceOptions.find((opt) => opt.key === form.serviceKey)?.label ||
      form.serviceKey;
    const orderTypeLabel = t.orderTypes[form.orderType];
    const wt = t.whatsappTemplate;

    const formattedMessage = [
      wt.greeting,
      '',
      wt.intro,
      `${wt.name}: ${form.name.trim()}`,
      `${wt.phone}: ${form.phone.trim()}`,
      `${wt.service}: ${selectedServiceLabel}`,
      `${wt.orderType}: ${orderTypeLabel}`,
      `${wt.message}: ${form.message.trim()}`,
    ].join('\n');

    setSubmittedPayload({
      whatsappUrl: buildWhatsAppUrl(formattedMessage),
      formattedMessage,
    });
  };

  const directWhatsAppUrl = buildWhatsAppUrl(t.whatsappTemplate.directEnquiry);
  const hasConfiguredWhatsApp =
    businessConfig.contact.whatsappNumber.replace(/\D/g, '').length >= 10;

  const addressLine1 =
    language === 'hi'
      ? businessConfig.contact.addressLine1Hi
      : businessConfig.contact.addressLine1;
  const addressLine2 =
    language === 'hi'
      ? businessConfig.contact.addressLine2Hi
      : businessConfig.contact.addressLine2;
  const hoursList = businessConfig.contact.hours[language];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#F7F5EF] bg-tailor-grid text-[#292929]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#A68B5B] mb-3">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#172B3A] leading-[1.15] mb-4">
            {t.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#292929]/80 leading-relaxed">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Owner Card + Shop Details + Locate Shop */}
          <div className="lg:col-span-5 space-y-6">
            {businessConfig.owner.portraitUrl && (
              <div className="flex items-center gap-4 p-4 bg-[#E8DDC8]/40 border border-[#172B3A]/12">
                <div className="w-16 h-16 shrink-0 overflow-hidden border border-[#172B3A]/20 bg-[#F7F5EF]">
                  <ResilientImage
                    src={businessConfig.owner.portraitUrl}
                    alt={
                      language === 'hi'
                        ? businessConfig.owner.nameHi
                        : businessConfig.owner.name
                    }
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#A68B5B]">
                    {translations[language].about.ownerRole}
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#172B3A] leading-tight">
                    {language === 'hi'
                      ? businessConfig.owner.nameHi
                      : businessConfig.owner.name}
                  </p>
                </div>
              </div>
            )}

            <div className="divide-y divide-[#172B3A]/12 border-y border-[#172B3A]/12">
              {/* Phone (All 3 Numbers Displayed) */}
              <div className="py-5 flex items-start gap-4">
                <span className="w-10 h-10 shrink-0 bg-[#E8DDC8]/55 border border-[#172B3A]/12 flex items-center justify-center text-[#172B3A]">
                  <Phone className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#A68B5B] mb-1.5">
                    {t.phoneLabel}
                  </p>
                  <ul className="space-y-1">
                    {businessConfig.contact.phones.map((phone) => (
                      <li key={phone.href}>
                        <a
                          href={`tel:${phone.href}`}
                          className="text-base font-semibold text-[#172B3A] hover:text-[#A68B5B] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[#292929]/65 mt-1.5">{t.phoneHint}</p>
                </div>
              </div>

              {/* WhatsApp (Displays Primary Number 97605 64126; Alternates Optional) */}
              <div className="py-5 flex items-start gap-4">
                <span className="w-10 h-10 shrink-0 bg-[#E8DDC8]/55 border border-[#172B3A]/12 flex items-center justify-center text-[#172B3A]">
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-medium text-[#A68B5B] mb-1">
                    {t.whatsappLabel}
                  </p>
                  <p className="text-base font-semibold text-[#172B3A] tabular-nums mb-2.5">
                    {businessConfig.contact.whatsappDisplay}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#172B3A] text-[#F7F5EF] text-xs font-semibold rounded-xs hover:bg-[#101F2A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>{t.whatsappDirectCta}</span>
                    </a>

                    {businessConfig.contact.alternateWhatsAppNumbers.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAlternateWhatsApp((prev) => !prev)}
                        aria-expanded={showAlternateWhatsApp}
                        className="text-xs font-medium text-[#172B3A]/75 hover:text-[#172B3A] underline underline-offset-4 cursor-pointer"
                      >
                        {showAlternateWhatsApp
                          ? t.alternateWhatsAppHide
                          : t.alternateWhatsAppShow}
                      </button>
                    )}
                  </div>

                  {showAlternateWhatsApp && (
                    <div className="mt-3 pt-3 border-t border-[#172B3A]/10 flex flex-wrap gap-x-5 gap-y-2">
                      {businessConfig.contact.alternateWhatsAppNumbers.map((alt) => (
                        <a
                          key={alt.digits}
                          href={buildWhatsAppUrl(
                            t.whatsappTemplate.directEnquiry,
                            alt.digits
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B3A] hover:text-[#A68B5B] transition-colors tabular-nums"
                        >
                          <MessageCircle className="w-3 h-3 text-[#A68B5B]" strokeWidth={1.75} />
                          <span>{alt.display}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Shop Address */}
              <div className="py-5 flex items-start gap-4">
                <span className="w-10 h-10 shrink-0 bg-[#E8DDC8]/55 border border-[#172B3A]/12 flex items-center justify-center text-[#172B3A]">
                  <MapPin className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#A68B5B] mb-1">
                    {t.addressLabel}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#172B3A] leading-snug">
                    {addressLine1}
                  </p>
                  <p className="text-sm text-[#292929]/75 mt-0.5">{addressLine2}</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="py-5 flex items-start gap-4">
                <span className="w-10 h-10 shrink-0 bg-[#E8DDC8]/55 border border-[#172B3A]/12 flex items-center justify-center text-[#172B3A]">
                  <Clock className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div className="w-full">
                  <p className="text-xs font-medium text-[#A68B5B] mb-1.5">
                    {t.hoursLabel}
                  </p>
                  <dl className="space-y-1 text-sm">
                    {hoursList.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <dt className="font-medium text-[#172B3A]">{entry.days}</dt>
                        <dd className="text-[#292929]/75 tabular-nums">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Locate Shop Card / Optional Embedded Map */}
            <div className="border border-[#172B3A]/15 bg-[#E8DDC8]/35 overflow-hidden">
              {businessConfig.contact.googleMapsEmbedUrl ? (
                <iframe
                  title={`${businessConfig.businessName} Shop Location`}
                  src={businessConfig.contact.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-7 sm:p-8 flex flex-col justify-between min-h-[220px]">
                  <div>
                    <div className="w-10 h-10 border border-[#172B3A]/18 bg-[#F7F5EF] flex items-center justify-center text-[#A68B5B] mb-4">
                      <MapPin className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#172B3A] mb-1.5">
                      {t.mapPlaceholderTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292929]/78 leading-relaxed">
                      {t.mapPlaceholderDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#172B3A]/10 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={businessConfig.contact.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#172B3A] text-[#F7F5EF] text-xs font-semibold rounded-xs hover:bg-[#101F2A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#B69A63]" strokeWidth={1.75} />
                      <span>{t.locateShopCta}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form with Bilingual WhatsApp Integration */}
          <div className="lg:col-span-7 bg-[#E8DDC8]/35 border border-[#172B3A]/12 p-7 sm:p-10">
            <div className="mb-8">
              <p className="text-xs font-medium tracking-[0.12em] text-[#A68B5B] mb-2">
                {t.formKicker}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#172B3A] mb-2">
                {t.formHeading}
              </h3>
              <p className="text-sm text-[#292929]/75 leading-relaxed">
                {t.formDescription}
              </p>
            </div>

            {submittedPayload ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#F7F5EF] border border-[#172B3A]/18 p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#172B3A] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h4 className="font-serif text-2xl font-semibold text-[#172B3A]">
                      {t.readyHeading}
                    </h4>
                    <p className="text-sm text-[#292929]/78 mt-1 leading-relaxed">
                      {t.readyDescription}
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#292929] bg-[#E8DDC8]/40 border border-[#172B3A]/12 p-4 leading-relaxed">
                  {submittedPayload.formattedMessage}
                </pre>

                {!hasConfiguredWhatsApp && (
                  <p className="text-xs text-[#292929]/70 leading-relaxed">
                    {t.placeholderNumberNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submittedPayload.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#172B3A] text-[#F7F5EF] text-sm font-semibold rounded-xs hover:bg-[#101F2A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                    <span>{t.openWhatsAppCta}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" strokeWidth={1.75} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="px-5 py-3 border border-[#172B3A]/25 text-[#172B3A] text-sm font-medium rounded-xs hover:bg-[#E8DDC8]/50 transition-colors cursor-pointer"
                  >
                    {t.editEnquiryCta}
                  </button>
                </div>

                {businessConfig.contact.alternateWhatsAppNumbers.length > 0 && (
                  <div className="pt-4 border-t border-[#172B3A]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#292929]/75">
                    <span>{t.sendToAlternateLabel}</span>
                    {businessConfig.contact.alternateWhatsAppNumbers.map((alt) => (
                      <a
                        key={alt.digits}
                        href={buildWhatsAppUrl(
                          submittedPayload.formattedMessage,
                          alt.digits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#172B3A] hover:text-[#A68B5B] underline underline-offset-4 tabular-nums"
                      >
                        {alt.display}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#172B3A] mb-2"
                    >
                      {t.nameLabel} <span className="text-[#A68B5B]">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 bg-[#F7F5EF] border text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none focus:border-[#172B3A] transition-colors ${
                        errors.name ? 'border-red-700' : 'border-[#172B3A]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-800 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold text-[#172B3A] mb-2"
                    >
                      {t.phoneInputLabel} <span className="text-[#A68B5B]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone)
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={t.phoneInputPlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-3 bg-[#F7F5EF] border text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none focus:border-[#172B3A] transition-colors tabular-nums ${
                        errors.phone ? 'border-red-700' : 'border-[#172B3A]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-800 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold text-[#172B3A] mb-2"
                  >
                    {t.serviceLabel} <span className="text-[#A68B5B]">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    value={form.serviceKey}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, serviceKey: e.target.value }))
                    }
                    className="w-full px-4 py-3 bg-[#F7F5EF] border border-[#172B3A]/18 text-sm text-[#292929] focus:outline-none focus:border-[#172B3A] transition-colors"
                  >
                    {t.serviceOptions.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="block text-xs font-semibold text-[#172B3A] mb-2">
                    {t.orderTypeLabel}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['individual', 'bulk'] as const).map((typeKey) => {
                      const isSelected = form.orderType === typeKey;
                      return (
                        <button
                          key={typeKey}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, orderType: typeKey }))
                          }
                          aria-pressed={isSelected}
                          className={`px-4 py-3 text-sm font-medium text-left border transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#172B3A] text-[#F7F5EF] border-[#172B3A]'
                              : 'bg-[#F7F5EF] text-[#292929] border-[#172B3A]/18 hover:border-[#A68B5B]'
                          }`}
                        >
                          {t.orderTypes[typeKey]}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold text-[#172B3A] mb-2"
                  >
                    {t.messageLabel} <span className="text-[#A68B5B]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 bg-[#F7F5EF] border text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none focus:border-[#172B3A] transition-colors resize-y ${
                      errors.message ? 'border-red-700' : 'border-[#172B3A]/18'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-800 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#172B3A] text-[#F7F5EF] text-sm font-semibold rounded-xs hover:bg-[#101F2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                    <span>{t.submitCta}</span>
                  </button>

                  <p className="text-xs text-[#292929]/65">{t.submitFootnote}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
