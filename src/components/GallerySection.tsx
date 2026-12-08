import { useEffect, useMemo, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GalleryCategoryKey, Language } from '../config/businessConfig';
import { TranslatedGalleryItem, translations } from '../config/translations';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  language: Language;
}

const GALLERY_CATEGORY_KEYS: GalleryCategoryKey[] = [
  'all',
  'police-shirts',
  'police-trousers',
  'uniform-details',
  'shop-interior',
  'tailoring-work',
];

export function GallerySection({ language }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryKey>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const t = translations[language].gallery;

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return t.items;
    }
    return t.items.filter((item) => item.categoryKey === activeCategory);
  }, [activeCategory, t.items]);

  const viewableImages = useMemo(
    () => filteredItems.filter((item) => Boolean(item.imageUrl)),
    [filteredItems]
  );

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return viewableImages.findIndex((item) => item.id === lightboxId);
  }, [lightboxId, viewableImages]);

  const activeItem: TranslatedGalleryItem | null =
    activeLightboxIndex >= 0 ? viewableImages[activeLightboxIndex] : null;

  useEffect(() => {
    if (!lightboxId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxId(null);
      } else if (event.key === 'ArrowRight' && viewableImages.length > 1) {
        setLightboxId(
          viewableImages[(activeLightboxIndex + 1) % viewableImages.length].id
        );
      } else if (event.key === 'ArrowLeft' && viewableImages.length > 1) {
        setLightboxId(
          viewableImages[
            (activeLightboxIndex - 1 + viewableImages.length) % viewableImages.length
          ].id
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxId, activeLightboxIndex, viewableImages]);

  const showPrev = () => {
    if (viewableImages.length <= 1 || activeLightboxIndex < 0) return;
    const prevIdx =
      (activeLightboxIndex - 1 + viewableImages.length) % viewableImages.length;
    setLightboxId(viewableImages[prevIdx].id);
  };

  const showNext = () => {
    if (viewableImages.length <= 1 || activeLightboxIndex < 0) return;
    const nextIdx = (activeLightboxIndex + 1) % viewableImages.length;
    setLightboxId(viewableImages[nextIdx].id);
  };

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#F7F5EF] bg-tailor-grid text-[#292929]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#A68B5B] mb-3">
              {t.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#172B3A] leading-[1.15] mb-3">
              {t.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#292929]/78 leading-relaxed">
              {t.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E8DDC8]/55 border border-[#172B3A]/10"
          >
            {GALLERY_CATEGORY_KEYS.map((categoryKey) => {
              const isSelected = activeCategory === categoryKey;
              return (
                <button
                  key={categoryKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(categoryKey)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#172B3A] text-[#F7F5EF]'
                      : 'text-[#292929]/78 hover:text-[#172B3A] hover:bg-[#F7F5EF]/70'
                  }`}
                >
                  {t.categories[categoryKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border border-[#172B3A]/12 bg-[#E8DDC8]/25">
            <p className="font-serif text-xl text-[#172B3A]">{t.emptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
            {filteredItems.map((item, index) => {
              const isFeatured = activeCategory === 'all' && item.featured;
              const colSpanClass = isFeatured ? 'lg:col-span-6' : 'lg:col-span-4';
              const categoryLabel = t.categories[item.categoryKey];

              if (item.isPlaceholderSlot || !item.imageUrl) {
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
                    className={`${colSpanClass} border border-dashed border-[#172B3A]/25 bg-[#E8DDC8]/30 p-7 flex flex-col justify-between min-h-[290px]`}
                  >
                    <div>
                      <div className="w-10 h-10 border border-[#172B3A]/20 bg-[#F7F5EF] flex items-center justify-center mb-5 text-[#A68B5B]">
                        <Camera className="w-4 h-4" strokeWidth={1.6} />
                      </div>
                      <p className="text-xs font-medium text-[#A68B5B] mb-2">
                        {categoryLabel}
                        <span aria-hidden="true" className="mx-2">·</span>
                        {t.futureSlotLabel}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#172B3A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#292929]/75 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                    <p className="text-xs text-[#172B3A]/60 pt-5 mt-5 border-t border-[#172B3A]/10">
                      {item.placeholderNote}
                    </p>
                  </motion.div>
                );
              }

              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
                  className={`${colSpanClass} group bg-[#F7F5EF] border border-[#172B3A]/12 overflow-hidden flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxId(item.id)}
                    aria-label={`${t.viewLabel}: ${item.title}`}
                    className={`relative block w-full overflow-hidden bg-[#172B3A] text-left cursor-pointer ${
                      isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#172B3A]/0 group-hover:bg-[#172B3A]/25 transition-colors duration-200 flex items-end justify-end p-4"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B3A]/90 text-[#F7F5EF] text-xs font-medium">
                        <Expand className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>{t.viewLabel}</span>
                      </span>
                    </div>
                  </button>

                  <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#A68B5B] mb-1.5">
                        {categoryLabel}
                        {item.featured && (
                          <>
                            <span aria-hidden="true" className="mx-2">·</span>
                            <span>{t.featuredLabel}</span>
                          </>
                        )}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#172B3A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#292929]/75 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeItem.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-[70] bg-[#101F2A]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#172B3A] border border-[#E8DDC8]/20 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E8DDC8]/15 text-[#F7F5EF]">
              <div className="min-w-0">
                <p className="text-xs text-[#B69A63] font-medium">
                  {t.categories[activeItem.categoryKey]}
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="tabular-nums">
                    {activeLightboxIndex + 1} / {viewableImages.length}
                  </span>
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold truncate">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label={t.closeLightboxAria}
                className="w-10 h-10 flex items-center justify-center text-[#E8DDC8] hover:text-[#F7F5EF] hover:bg-[#F7F5EF]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="relative bg-[#101F2A] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <ResilientImage
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                loading="eager"
                className="max-h-[68vh] w-auto object-contain"
              />

              {viewableImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={t.prevPhotoAria}
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#172B3A]/85 hover:bg-[#172B3A] border border-[#E8DDC8]/25 text-[#F7F5EF] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t.nextPhotoAria}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#172B3A]/85 hover:bg-[#172B3A] border border-[#E8DDC8]/25 text-[#F7F5EF] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 text-xs sm:text-sm text-[#E8DDC8]/90 leading-relaxed">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
