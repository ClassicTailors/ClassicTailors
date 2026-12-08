import {
  Award,
  Compass,
  Handshake,
  Layers,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../config/businessConfig';
import { TranslatedStrength, translations } from '../config/translations';

interface WhyChooseUsProps {
  language: Language;
}

function renderStrengthIcon(icon: TranslatedStrength['icon']) {
  const props = { className: 'w-5 h-5 text-[#172B3A]', strokeWidth: 1.5 };
  switch (icon) {
    case 'compass':
      return <Compass {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'ruler':
      return <Ruler {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
  }
}

export function WhyChooseUs({ language }: WhyChooseUsProps) {
  const t = translations[language].whyChooseUs;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="py-24 lg:py-32 bg-[#E8DDC8]/40 bg-tailor-grid-warm border-y border-[#172B3A]/10 text-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#A68B5B] mb-3">
              {t.kicker}
            </p>
            <h2
              id="why-choose-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#172B3A] leading-[1.18] mb-5"
            >
              {t.heading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#292929]/80 leading-relaxed">
              {t.description}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {t.items.map((strength, index) => (
              <motion.div
                key={strength.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 2) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-6 border-t border-[#172B3A]/18"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 bg-[#F7F5EF] border border-[#172B3A]/12 flex items-center justify-center">
                    {renderStrengthIcon(strength.icon)}
                  </span>
                  <span className="text-xs font-medium text-[#A68B5B] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#172B3A] leading-snug mb-2.5">
                  {strength.title}
                </h3>
                <p className="text-sm text-[#292929]/80 leading-relaxed">
                  {strength.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
