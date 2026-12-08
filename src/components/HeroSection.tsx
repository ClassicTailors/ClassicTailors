import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { businessConfig, Language } from '../config/businessConfig';
import { translations } from '../config/translations';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language].hero;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end lg:items-center overflow-hidden bg-[#172B3A]"
    >
      {/* Background Shop Photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={businessConfig.photos.primaryUniforms}
          alt={t.photoAlt}
          loading="eager"
          fallbackTitle={businessConfig.businessName}
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#172B3A]/95 via-[#172B3A]/78 to-[#172B3A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172B3A]/90 via-transparent to-[#172B3A]/45"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-32 pb-20 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#E8DDC8] mb-5">
            {t.kickerLeft}
            <span aria-hidden="true" className="mx-2.5 text-[#B69A63]">·</span>
            {t.kickerRight}
          </p>

          <h1 className="font-serif font-semibold text-[#F7F5EF] leading-[1.1] tracking-[-0.015em] text-[clamp(2.4rem,5vw,4.4rem)] mb-6">
            {t.headline}
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#E8DDC8] leading-snug mb-5 max-w-xl">
            {t.subheadline}
          </p>

          <p className="text-sm sm:text-base text-[#F7F5EF]/85 leading-relaxed max-w-lg mb-10 tracking-[0.01em]">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#specializations"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B69A63] text-[#172B3A] text-sm font-semibold rounded-xs hover:bg-[#c5aa73] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-[#F7F5EF]/45 text-[#F7F5EF] text-sm font-medium rounded-xs hover:bg-[#F7F5EF]/10 hover:border-[#F7F5EF]/75 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t.secondaryCta}
            </a>
          </div>

          <div className="mt-14 pt-6 border-t border-[#F7F5EF]/18 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#E8DDC8]/85">
            <span className="tabular-nums">{t.fact1}</span>
            <span aria-hidden="true" className="text-[#B69A63]">·</span>
            <span className="tabular-nums">{t.fact2}</span>
            <span aria-hidden="true" className="text-[#B69A63]">·</span>
            <span>{t.fact3}</span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#story"
        aria-label={t.scrollLabel}
        className="hidden md:inline-flex items-center gap-2.5 absolute bottom-8 right-8 z-10 text-xs font-medium tracking-wider text-[#E8DDC8]/80 hover:text-[#F7F5EF] transition-colors"
      >
        <span>{t.scrollLabel}</span>
        <span className="w-8 h-8 border border-[#E8DDC8]/30 flex items-center justify-center">
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} />
        </span>
      </a>
    </section>
  );
}
