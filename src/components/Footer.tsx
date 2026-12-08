import { MessageCircle } from 'lucide-react';
import {
  businessConfig,
  buildWhatsAppUrl,
  Language,
} from '../config/businessConfig';
import { translations } from '../config/translations';
import { ClassicTailorLogo } from './ClassicTailorLogo';

interface FooterProps {
  language: Language;
  onSelectService: (serviceKey: string) => void;
}

export function Footer({ language, onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = translations[language];
  const f = t.footer;

  const whatsappUrl = buildWhatsAppUrl(t.contact.whatsappTemplate.directEnquiry);

  const navItems = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.story, href: '#story' },
    { label: t.nav.specializations, href: '#specializations' },
    { label: t.nav.journey, href: '#journey' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const addressLine1 =
    language === 'hi'
      ? businessConfig.contact.addressLine1Hi
      : businessConfig.contact.addressLine1;
  const addressLine2 =
    language === 'hi'
      ? businessConfig.contact.addressLine2Hi
      : businessConfig.contact.addressLine2;
  const primaryHours = businessConfig.contact.hours[language][0];
  const ownerDisplayName =
    language === 'hi' ? businessConfig.owner.nameHi : businessConfig.owner.name;

  const handleSpecializationClick = (serviceKey: string) => {
    onSelectService(serviceKey);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#172B3A] text-[#E8DDC8] border-t border-[#E8DDC8]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#E8DDC8]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center">
              <ClassicTailorLogo variant="light" layout="stacked" />
            </a>

            <p className="font-serif text-lg text-[#E8DDC8] italic">
              “{f.tagline}”
            </p>

            <p className="text-sm text-[#E8DDC8]/78 leading-relaxed max-w-sm">
              {f.intro}
            </p>

            <p className="text-xs text-[#E8DDC8]/60 leading-relaxed max-w-sm">
              {f.independentNotice}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[#F7F5EF] mb-4">
              {f.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#E8DDC8]/80 hover:text-[#F7F5EF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations Column */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#F7F5EF] mb-4">
              {f.specializationsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {t.specializations.items.map((spec) => (
                <li key={spec.id}>
                  <button
                    type="button"
                    onClick={() => handleSpecializationClick(spec.serviceKey)}
                    className="text-left text-[#E8DDC8]/80 hover:text-[#F7F5EF] transition-colors cursor-pointer"
                  >
                    {spec.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#F7F5EF] mb-4">
              {f.contactTitle}
            </h3>
            <div className="space-y-2 text-sm text-[#E8DDC8]/82">
              <div className="flex flex-col space-y-1">
                {businessConfig.contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={`tel:${phone.href}`}
                    className="hover:text-[#F7F5EF] transition-colors tabular-nums w-fit"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
              <p className="leading-relaxed pt-1">
                {addressLine1}
                <br />
                {addressLine2}
              </p>
              <p className="text-xs text-[#E8DDC8]/68 pt-1">
                {primaryHours.days}: {primaryHours.time}
              </p>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B69A63] text-[#172B3A] text-xs font-semibold rounded-xs hover:bg-[#c5aa73] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{f.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E8DDC8]/65">
          <p>
            &copy; {currentYear} {businessConfig.businessName}. {f.rightsReserved}
          </p>
          <p>
            {f.ownerPrefix}: {ownerDisplayName}
            <span aria-hidden="true" className="mx-2 text-[#B69A63]">·</span>
            {f.craftTag}
          </p>
        </div>
      </div>
    </footer>
  );
}
