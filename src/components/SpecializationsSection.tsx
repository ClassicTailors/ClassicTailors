import { ArrowRight, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../config/businessConfig';
import { TranslatedSpecialization, translations } from '../config/translations';
import { ResilientImage } from './ResilientImage';

interface SpecializationsSectionProps {
  language: Language;
  onSelectService: (serviceKey: string) => void;
}

export function SpecializationsSection({
  language,
  onSelectService,
}: SpecializationsSectionProps) {
  const t = translations[language].specializations;
  const primaryServices = t.items.filter((s) => s.tier === 'primary');
  const secondaryServices = t.items.filter((s) => s.tier === 'secondary');

  const marqueeService = primaryServices[0];
  const companionPrimaryServices = primaryServices.slice(1);

  const handleEnquire = (service: TranslatedSpecialization) => {
    onSelectService(service.serviceKey);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="specializations"
      className="py-24 lg:py-32 bg-[#E8DDC8]/45 bg-tailor-grid-warm border-y border-[#172B3A]/10 text-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 lg:mb-18">
          <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#A68B5B] mb-3">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#172B3A] leading-[1.15] mb-4">
            {t.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#292929]/80 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Primary Marquee Specialization: Police Uniforms */}
        {marqueeService && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#172B3A] text-[#F7F5EF] border border-[#172B3A] mb-8 overflow-hidden"
          >
            <div className="lg:col-span-7 min-h-[280px] lg:min-h-[420px] overflow-hidden">
              {marqueeService.imageUrl && (
                <ResilientImage
                  src={marqueeService.imageUrl}
                  alt={marqueeService.imageAlt || marqueeService.title}
                  fallbackTitle={marqueeService.title}
                  className="w-full h-full lg:h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              )}
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#B69A63] mb-3 tabular-nums">
                  {marqueeService.number}. {t.primaryBadge}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F7F5EF] leading-tight mb-4">
                  {marqueeService.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#E8DDC8]/90 leading-relaxed mb-6">
                  {marqueeService.summary}
                </p>

                <ul className="space-y-3 mb-8">
                  {marqueeService.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-[#F7F5EF]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#B69A63] shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleEnquire(marqueeService)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#B69A63] text-[#172B3A] text-sm font-semibold rounded-xs hover:bg-[#c5aa73] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.marqueeCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* Companion Primary Police Uniform Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {companionPrimaryServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#F7F5EF] border border-[#172B3A]/12 flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#A68B5B]"
            >
              {service.imageUrl && (
                <div className="aspect-[16/10] overflow-hidden bg-[#E8DDC8]/50">
                  <ResilientImage
                    src={service.imageUrl}
                    alt={service.imageAlt || service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#A68B5B] tracking-wide mb-2 tabular-nums">
                    {service.number}. {t.coreBadge}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#172B3A] leading-snug mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#292929]/80 leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#292929]/88"
                      >
                        <Check
                          className="w-4 h-4 text-[#A68B5B] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#172B3A]/10">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B3A] hover:text-[#A68B5B] transition-colors cursor-pointer"
                  >
                    <span>
                      {t.enquirePrefix} {service.title}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Secondary Tailoring Services */}
        <div className="pt-12 border-t border-[#172B3A]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#A68B5B] mb-2">
                {t.additionalKicker}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#172B3A]">
                {t.additionalHeading}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#292929]/70 max-w-sm">
              {t.additionalSubtext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {secondaryServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F7F5EF] border border-[#172B3A]/12 flex flex-col justify-between transition-colors duration-200 hover:border-[#A68B5B]"
              >
                <div>
                  {service.imageUrl && (
                    <div className="aspect-[16/10] overflow-hidden bg-[#E8DDC8]/50 border-b border-[#172B3A]/10">
                      <ResilientImage
                        src={service.imageUrl}
                        alt={service.imageAlt || service.title}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-medium text-[#A68B5B] mb-2 tabular-nums">
                      {service.number}. {t.additionalBadge}
                    </p>
                    <h4 className="font-serif text-2xl font-semibold text-[#172B3A] mb-3">
                      {service.title}
                    </h4>
                    <p className="text-sm text-[#292929]/80 leading-relaxed mb-5">
                      {service.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-[#292929]/85"
                        >
                          <span aria-hidden="true" className="text-[#A68B5B] mt-0.5">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {service.availabilityNote && (
                      <div className="p-3.5 bg-[#E8DDC8]/55 border border-[#172B3A]/12 text-xs text-[#172B3A]/85 leading-relaxed flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-[#A68B5B] shrink-0 mt-0.5" strokeWidth={1.75} />
                        <span>{service.availabilityNote}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#172B3A]/10">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#172B3A] hover:text-[#A68B5B] transition-colors cursor-pointer"
                  >
                    <span>
                      {service.availabilityNote ? t.confirmAvailability : t.enquireNow}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
