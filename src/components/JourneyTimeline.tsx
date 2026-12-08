import { motion } from 'motion/react';
import { Language } from '../config/businessConfig';
import { translations } from '../config/translations';

interface JourneyTimelineProps {
  language: Language;
}

export function JourneyTimeline({ language }: JourneyTimelineProps) {
  const t = translations[language].journey;

  return (
    <section
      id="journey"
      className="py-24 lg:py-32 bg-[#172B3A] text-[#F7F5EF]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#B69A63] mb-3">
              {t.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F7F5EF] leading-[1.15]">
              {t.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-[#E8DDC8]/85 leading-relaxed tracking-[0.01em]">
              {t.description}
            </p>
          </div>
        </div>

        {/* Timeline Track */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[180px] lg:left-[220px] top-3 bottom-3 w-px bg-[#E8DDC8]/18"
          />

          <ol className="space-y-0 divide-y divide-[#E8DDC8]/14 border-t border-b border-[#E8DDC8]/14">
            {t.stages.map((item, index) => (
              <motion.li
                key={item.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative py-8 sm:py-10 grid grid-cols-1 md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr] gap-4 md:gap-12 items-start"
              >
                <div className="flex md:flex-col items-baseline md:items-start justify-between gap-2 md:pr-6">
                  <span className="text-xs font-medium tracking-[0.12em] text-[#B69A63] tabular-nums">
                    {item.stage}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl text-[#E8DDC8] font-medium">
                    {item.period}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden md:block absolute left-[176px] lg:left-[216px] top-[44px] w-[9px] h-[9px] bg-[#B69A63] border-2 border-[#172B3A]"
                />

                <div className="md:pl-4 max-w-2xl">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7F5EF] leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#E8DDC8]/88 leading-relaxed tracking-[0.01em] mb-3">
                    {item.description}
                  </p>
                  <p className="text-xs text-[#B69A63] font-medium tracking-wide">
                    {t.focusLabel}: {item.focus}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
