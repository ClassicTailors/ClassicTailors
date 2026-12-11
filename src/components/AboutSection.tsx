import { User } from 'lucide-react';
import { motion } from 'motion/react';
import { businessConfig, Language } from '../config/businessConfig';
import { translations } from '../config/translations';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  const t = translations[language].about;
  const ownerDisplayName =
    language === 'hi' ? businessConfig.owner.nameHi : businessConfig.owner.name;

  return (
    <section id="story" className="py-24 lg:py-32 bg-[#F7F5EF] bg-tailor-grid text-[#292929]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Shop Photograph + Editable Owner Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] overflow-hidden border border-[#172B3A]/12 bg-[#E8DDC8]/40">
              <ResilientImage
                src={businessConfig.photos.shopInterior}
                alt={t.shopPhotoAlt}
                fallbackTitle={businessConfig.businessName}
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>

            {/* Owner Identity Block */}
            <div className="flex items-center gap-5 p-5 sm:p-6 bg-[#E8DDC8]/45 border border-[#172B3A]/15">
              <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden border border-[#172B3A]/25 bg-[#F7F5EF] flex items-center justify-center">
                {businessConfig.owner.portraitUrl ? (
                  <ResilientImage
                    src={businessConfig.owner.portraitUrl}
                    alt={ownerDisplayName}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#172B3A]/55 text-center px-1">
                    <User className="w-6 h-6 mb-1" strokeWidth={1.5} />
                    <span className="text-[10px] leading-tight font-medium">
                      {t.ownerPhotoPlaceholder}
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#A68B5B] tracking-wide mb-0.5">
                  {t.ownerRole}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#172B3A] leading-tight">
                  {ownerDisplayName}
                </h3>
                <p className="text-xs sm:text-sm text-[#292929]/75 mt-1 leading-relaxed">
                  {t.ownerMeta}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Authentic Personal Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#A68B5B] mb-4">
              {t.kicker}
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#172B3A] leading-[1.15] mb-8">
              {t.heading}
            </h2>

            <div className="space-y-5 text-[15px] sm:text-base text-[#292929]/88 leading-[1.8] max-w-xl">
              {t.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#172B3A]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.highlights.map((item) => (
                <div key={item.value}>
                  <p className="font-serif text-2xl font-semibold text-[#172B3A] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#292929]/70 mt-1 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
