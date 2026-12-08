import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, Language } from '../config/businessConfig';
import { translations } from '../config/translations';

interface WhatsAppButtonProps {
  language: Language;
}

export function WhatsAppButton({ language }: WhatsAppButtonProps) {
  const t = translations[language];
  const whatsappUrl = buildWhatsAppUrl(t.contact.whatsappTemplate.directEnquiry);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.aria}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-3.5 sm:px-4 h-11 sm:h-12 bg-[#172B3A] text-[#F7F5EF] border border-[#B69A63]/65 shadow-md hover:bg-[#101F2A] transition-colors duration-200 rounded-xs"
    >
      <MessageCircle className="w-4 h-4 text-[#B69A63] shrink-0" strokeWidth={1.85} />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        {t.floatingWhatsapp.label}
      </span>
    </a>
  );
}
