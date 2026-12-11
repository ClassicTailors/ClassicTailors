/**
 * Centralized Business Configuration
 * ----------------------------------------------------------------------------
 * Replace the placeholder values below with your actual shop details,
 * contact numbers, shop address, owner portrait, and real shop photographs.
 */

import heroUniformsImg from '../assets/images/hero_police_uniforms_rack_1796742119210.jpg';
import shopInteriorImg from '../assets/images/shop_interior_tailoring_atelier_1796742120430.jpg';
import trousersDetailImg from '../assets/images/khaki_trousers_precision_detail_1796742122328.jpg';
import ranksDetailImg from '../assets/images/uniform_epaulette_stitch_craft_1796742122604.jpg';
import designerSuitImg from '../assets/images/bespoke_formal_suit_tailoring_1796742124400.jpg';
import ownerPortraitImg from '../assets/images/owner_jitendra_verma_portrait_1796997262396.jpg';

export type Language = 'en' | 'hi';

export type GalleryCategoryKey =
  | 'all'
  | 'police-shirts'
  | 'police-trousers'
  | 'uniform-details'
  | 'shop-interior'
  | 'tailoring-work';

export const businessConfig = {
  /** Brand Identity (stays consistent across languages) */
  businessName: 'ClassicTailor',
  shortMark: 'CT',

  /** Owner Profile */
  owner: {
    name: 'Jitendra Verma aka "Billu"',
    nameHi: 'जितेंद्र वर्मा उर्फ़ "बिल्लू"',
    portraitUrl: ownerPortraitImg as string | null,
  },

  /** Contact Information */
  contact: {
    phones: [
      { display: '+91 97605 64126', href: '+919760564126' },
      { display: '+91 92590 94849', href: '+919259094849' },
      { display: '+91 90274 81986', href: '+919027481986' },
    ],
    /** Primary WhatsApp number displayed and used across CTAs */
    whatsappNumber: '919760564126',
    whatsappDisplay: '+91 97605 64126',
    /** Alternate WhatsApp numbers available on demand */
    alternateWhatsAppNumbers: [
      { display: '+91 92590 94849', digits: '919259094849' },
      { display: '+91 90274 81986', digits: '919027481986' },
    ],
    addressLine1: 'Classic Tailors, Near Sai Temple, Panchkuian',
    addressLine2: 'Rakabganj, Agra, Uttar Pradesh',
    addressLine1Hi: 'क्लासिक टेलर्स, साईं मंदिर के पास, पंचकुइयां',
    addressLine2Hi: 'रकाबगंज, आगरा, उत्तर प्रदेश',
    hours: {
      en: [
        { days: 'Tuesday – Sunday', time: '[09:00 AM ] - [08:30 PM]' },
        { days: 'Monday', time: '[09:00 AM] - [05:00 PM]' },
      ],
      hi: [
        { days: 'मंगलवार – रविवार', time: '[सुबह 9 बजे] - [रात के 08:30 बजे]' },
        { days: 'सोमवार', time: '[सुबह 9 बजे] - [शाम के 5 बजे]' },
      ],
    },
    /**
     * Direct Google Maps "Locate Shop" directions link (free, works on mobile & desktop without API key)
     */
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Classic+Tailors%2C+Near+Sai+Temple%2C+Panchkuian%2C+Rakabganj%2C+Agra%2C+Uttar+Pradesh',
    /**
     * Optional: Paste your Google Maps "Share -> Embed a map" iframe `src` URL here
     * to display an embedded map preview directly on the page.
     */
    googleMapsEmbedUrl: '',
  },

  /**
   * Editable Shop Photography
   * To replace with your real shop photos, place your images in src/assets/images/
   * and update the imports at the top of this file.
   */
  photos: {
    primaryUniforms: heroUniformsImg,
    shopInterior: shopInteriorImg,
    trousersDetail: trousersDetailImg,
    ranksDetail: ranksDetailImg,
    designerSuit: designerSuitImg,
  },
};

export function buildWhatsAppUrl(message: string, targetNumber?: string): string {
  const encoded = encodeURIComponent(message);
  const digits = (targetNumber || businessConfig.contact.whatsappNumber).replace(/\D/g, '');
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
