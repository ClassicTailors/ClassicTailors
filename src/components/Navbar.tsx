import { useEffect, useState } from 'react';
import { Languages, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, Language } from '../config/businessConfig';
import { translations } from '../config/translations';
import { ClassicTailorLogo } from './ClassicTailorLogo';

interface NavbarProps {
  activeSection: string;
  language: Language;
  onToggleLanguage: () => void;
}

export function Navbar({ activeSection, language, onToggleLanguage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[language];

  const navItems = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.story, href: '#story' },
    { label: t.nav.specializations, href: '#specializations' },
    { label: t.nav.journey, href: '#journey' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl(t.contact.whatsappTemplate.directEnquiry);
  const isSolid = isScrolled || mobileMenuOpen;

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isSolid
          ? 'bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[#172B3A]/12 text-[#172B3A]'
          : 'bg-[#172B3A]/35 backdrop-blur-xs border-b border-[#F7F5EF]/15 text-[#F7F5EF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: ClassicTailor CT Logo (remains consistent across languages) */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-[#B69A63]"
        >
          <ClassicTailorLogo variant={isSolid ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isSolid
                    ? isActive
                      ? 'text-[#172B3A]'
                      : 'text-[#292929]/75 hover:text-[#172B3A]'
                    : isActive
                      ? 'text-[#F7F5EF]'
                      : 'text-[#F7F5EF]/80 hover:text-[#F7F5EF]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B69A63] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + WhatsApp CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={t.languageSwitchAria}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border rounded-xs whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
              isSolid
                ? 'border-[#172B3A]/25 text-[#172B3A] hover:bg-[#E8DDC8]/60'
                : 'border-[#F7F5EF]/35 text-[#F7F5EF] hover:bg-[#F7F5EF]/12'
            }`}
          >
            <Languages className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            <span>{t.languageSwitchLabel}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 rounded-xs transition-colors duration-200 ${
              isSolid
                ? 'bg-[#172B3A] text-[#F7F5EF] hover:bg-[#101F2A]'
                : 'bg-[#B69A63] text-[#172B3A] hover:bg-[#c5aa73]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>{t.nav.whatsappCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xs transition-colors duration-200 cursor-pointer ${
              isSolid
                ? 'text-[#172B3A] hover:bg-[#172B3A]/8'
                : 'text-[#F7F5EF] hover:bg-[#F7F5EF]/10'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#F7F5EF] border-t border-[#172B3A]/10 px-5 py-6"
        >
          <div className="flex flex-col divide-y divide-[#172B3A]/10">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`py-3.5 text-base font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#172B3A] font-semibold'
                      : 'text-[#292929]/80 hover:text-[#172B3A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#A68B5B] font-medium">
                      {t.nav.currentLabel}
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-[#172B3A]/10">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#172B3A] text-[#F7F5EF] rounded-xs hover:bg-[#101F2A] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>{t.nav.whatsappCta}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
