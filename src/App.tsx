import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { JourneyTimeline } from './components/JourneyTimeline';
import { Navbar } from './components/Navbar';
import { SpecializationsSection } from './components/SpecializationsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Language } from './config/businessConfig';
import { translations } from './config/translations';

const LANGUAGE_STORAGE_KEY = 'classictailor_language';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedServiceKey, setSelectedServiceKey] = useState<string>('police-uniforms');
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  useEffect(() => {
    const sectionIds = ['home', 'story', 'specializations', 'journey', 'gallery', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#292929]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#172B3A] focus:text-[#F7F5EF] focus:text-sm focus:font-medium"
      >
        {translations[language].skipToContent}
      </a>

      <Navbar
        activeSection={activeSection}
        language={language}
        onToggleLanguage={toggleLanguage}
      />

      <main id="main-content" className="flex-1">
        <HeroSection language={language} />
        <AboutSection language={language} />
        <SpecializationsSection
          language={language}
          onSelectService={setSelectedServiceKey}
        />
        <JourneyTimeline language={language} />
        <GallerySection language={language} />
        <WhyChooseUs language={language} />
        <ContactSection
          language={language}
          selectedServiceKey={selectedServiceKey}
        />
      </main>

      <Footer language={language} onSelectService={setSelectedServiceKey} />
      <WhatsAppButton language={language} />
    </div>
  );
}
