import { businessConfig, GalleryCategoryKey, Language } from './businessConfig';

export interface TranslatedSpecialization {
  id: string;
  number: string;
  title: string;
  tier: 'primary' | 'secondary';
  summary: string;
  points: string[];
  imageUrl?: string;
  imageAlt?: string;
  availabilityNote?: string;
  serviceKey: string;
}

export interface TranslatedJourneyStage {
  stage: string;
  period: string;
  title: string;
  description: string;
  focus: string;
}

export interface TranslatedGalleryItem {
  id: string;
  title: string;
  caption: string;
  categoryKey: Exclude<GalleryCategoryKey, 'all'>;
  imageUrl: string | null;
  alt: string;
  featured?: boolean;
  isPlaceholderSlot?: boolean;
  placeholderNote?: string;
}

export interface TranslatedStrength {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'shield' | 'ruler' | 'award' | 'layers' | 'handshake';
}

export interface TranslationBundle {
  skipToContent: string;
  languageSwitchLabel: string;
  languageSwitchAria: string;
  nav: {
    home: string;
    story: string;
    specializations: string;
    journey: string;
    gallery: string;
    contact: string;
    whatsappCta: string;
    currentLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    kickerLeft: string;
    kickerRight: string;
    headline: string;
    subheadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    fact1: string;
    fact2: string;
    fact3: string;
    scrollLabel: string;
    photoAlt: string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    ownerRole: string;
    ownerPhotoPlaceholder: string;
    ownerMeta: string;
    shopPhotoAlt: string;
    highlights: Array<{ value: string; label: string }>;
  };
  specializations: {
    kicker: string;
    heading: string;
    subheading: string;
    primaryBadge: string;
    coreBadge: string;
    additionalKicker: string;
    additionalHeading: string;
    additionalSubtext: string;
    additionalBadge: string;
    marqueeCta: string;
    enquirePrefix: string;
    enquireNow: string;
    confirmAvailability: string;
    items: TranslatedSpecialization[];
  };
  journey: {
    kicker: string;
    heading: string;
    description: string;
    focusLabel: string;
    stages: TranslatedJourneyStage[];
  };
  gallery: {
    kicker: string;
    heading: string;
    description: string;
    categories: Record<GalleryCategoryKey, string>;
    featuredLabel: string;
    futureSlotLabel: string;
    viewLabel: string;
    emptyMessage: string;
    closeLightboxAria: string;
    prevPhotoAria: string;
    nextPhotoAria: string;
    items: TranslatedGalleryItem[];
  };
  whyChooseUs: {
    kicker: string;
    heading: string;
    description: string;
    items: TranslatedStrength[];
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    phoneLabel: string;
    phoneHint: string;
    whatsappLabel: string;
    whatsappDirectCta: string;
    alternateWhatsAppShow: string;
    alternateWhatsAppHide: string;
    sendToAlternateLabel: string;
    addressLabel: string;
    hoursLabel: string;
    mapPlaceholderTitle: string;
    mapPlaceholderDesc: string;
    locateShopCta: string;
    formKicker: string;
    formHeading: string;
    formDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phoneInputPlaceholder: string;
    serviceLabel: string;
    orderTypeLabel: string;
    orderTypes: {
      individual: string;
      bulk: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitCta: string;
    submitFootnote: string;
    readyHeading: string;
    readyDescription: string;
    placeholderNumberNote: string;
    openWhatsAppCta: string;
    editEnquiryCta: string;
    errors: {
      name: string;
      phone: string;
      service: string;
      message: string;
    };
    serviceOptions: Array<{ key: string; label: string }>;
    whatsappTemplate: {
      greeting: string;
      intro: string;
      name: string;
      phone: string;
      service: string;
      orderType: string;
      message: string;
      directEnquiry: string;
    };
  };
  footer: {
    tagline: string;
    intro: string;
    independentNotice: string;
    navigationTitle: string;
    specializationsTitle: string;
    contactTitle: string;
    whatsappCta: string;
    rightsReserved: string;
    ownerPrefix: string;
    craftTag: string;
  };
  floatingWhatsapp: {
    label: string;
    aria: string;
  };
}

export const translations: Record<Language, TranslationBundle> = {
  en: {
    skipToContent: 'Skip to main content',
    languageSwitchLabel: 'हिंदी',
    languageSwitchAria: 'Switch website language to Hindi',
    nav: {
      home: 'Home',
      story: 'Our Story',
      specializations: 'Specializations',
      journey: 'Our Journey',
      gallery: 'Gallery',
      contact: 'Contact',
      whatsappCta: 'Enquire on WhatsApp',
      currentLabel: 'Current',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
    },
    hero: {
      kickerLeft: 'Specialized Police Uniform Tailoring',
      kickerRight: '30+ Years of Experience',
      headline: 'Precision in Every Stitch.',
      subheadline:
        'Specialized Police Uniform Tailoring, Crafted Through 30+ Years of Experience.',
      description:
        'From precise measurements to professional finishing, we bring decades of hands-on experience and dedication to every uniform.',
      primaryCta: 'Explore Our Craftsmanship',
      secondaryCta: 'Contact Us',
      fact1: '30+ Years of Tailoring Experience',
      fact2: 'Approx. 10 Years Focused on Police Uniforms',
      fact3: 'Individual & Institutional Orders',
      scrollLabel: 'Scroll to explore',
      photoAlt:
        'Tailored khaki police uniform shirts and trousers neatly hung on wooden hangers inside ClassicTailor',
    },
    about: {
      kicker: 'Our Story · The Craft Behind ClassicTailor',
      heading: 'More Than Tailoring. A Journey of Dedication.',
      paragraphs: [
        'Every craftsman has a beginning. Ours started at the age of 18, with a passion to learn and an eagerness to master the art of tailoring.',
        'Across more than 30 years of hands-on work in tailoring shops, practical experience shaped a deep understanding of fabric, measurements, fitting, stitching, and finishing.',
        'From designer suits and school uniforms to specialized police uniforms, the journey has been guided by continuous learning and dedication.',
        'Today, with approximately a decade of focused specialization in police uniforms, our commitment remains on precision, quality, and attention to every detail.',
      ],
      ownerRole: 'Founder & Master Tailor',
      ownerPhotoPlaceholder: 'Owner Photo',
      ownerMeta: '30+ Years Experience · Started at Age 18 · Approx. 10 Years in Police Uniforms',
      shopPhotoAlt:
        'Interior of ClassicTailor workshop featuring khaki fabric bolts, cutting table, and neatly hung uniforms',
      highlights: [
        {
          value: '30+ Years',
          label: 'Hands-on tailoring experience built since age 18',
        },
        {
          value: '~10 Years',
          label: 'Dedicated specialization in police uniform tailoring',
        },
        {
          value: 'Bespoke Fit',
          label: 'Measured individually with disciplined finishing',
        },
      ],
    },
    specializations: {
      kicker: 'Our Specializations · Core Craft',
      heading: 'Crafting Uniforms with Experience and Precision.',
      subheading:
        'Police uniform tailoring stands at the heart of ClassicTailor, backed by 30+ years of experience across bespoke formal wear and school uniforms.',
      primaryBadge: 'Primary Specialization',
      coreBadge: 'Core Uniform Service',
      additionalKicker: 'Additional Tailoring Services',
      additionalHeading: 'Formal Wear, School Uniforms & Accessories',
      additionalSubtext:
        'Craftsmanship carried forward from over three decades of tailoring mastery.',
      additionalBadge: 'Additional Craft',
      marqueeCta: 'Enquire for Police Uniforms',
      enquirePrefix: 'Enquire About',
      enquireNow: 'Enquire Now',
      confirmAvailability: 'Confirm Availability',
      items: [
        {
          id: 'police-uniforms',
          number: '01',
          title: 'Police Uniforms',
          tier: 'primary',
          summary:
            'Our core specialization built over approximately a decade of dedicated uniform tailoring — crafted for clean posture, disciplined drape, and everyday durability.',
          points: [
            'Professional uniform stitching with reinforced seams',
            'Individual custom measurements and balanced fitting',
            'Support for varied uniform styles and duty requirements',
          ],
          imageUrl: businessConfig.photos.primaryUniforms,
          imageAlt: 'Crisp tailored khaki police uniform shirts and trousers on wooden hangers',
          serviceKey: 'police-uniforms',
        },
        {
          id: 'police-trousers',
          number: '02',
          title: 'Police Uniform Trousers',
          tier: 'primary',
          summary:
            'Cut and stitched for long duty hours with crisp front creases, dependable pocket construction, and an assured, comfortable fit.',
          points: [
            'Precision waist, rise, and drape fitting',
            'Thoughtful fabric handling and durable pocket lining',
            'Clean lockstitch finishing and neat hemming',
          ],
          imageUrl: businessConfig.photos.trousersDetail,
          imageAlt: 'Tailored khaki uniform trousers with crisp seams on a tailor cutting table',
          serviceKey: 'police-trousers',
        },
        {
          id: 'ranks-insignia',
          number: '03',
          title: 'Ranks & Insignia',
          tier: 'primary',
          summary:
            'Disciplined placement and secure hand-and-machine finishing so shoulder flaps, chevrons, badges, and uniform detailing sit symmetrically.',
          points: [
            'Accurate alignment and symmetrical placement',
            'Careful attention to epaulettes, collars, and pocket flaps',
            'Neat, secure finishing built for regular wear',
          ],
          imageUrl: businessConfig.photos.ranksDetail,
          imageAlt: 'Detailed khaki shoulder epaulette stitching and matte brass button craftsmanship',
          serviceKey: 'ranks-insignia',
        },
        {
          id: 'designer-suits',
          number: '04',
          title: 'Designer Suits',
          tier: 'secondary',
          summary:
            'Drawing from 30+ years in fine menswear tailoring, we craft tailored formal suits and jackets shaped to individual proportions.',
          points: [
            'Custom pattern drafting and hand-finished details',
            'Formal business and occasion wear',
            'Personalized trials and fitting refinements',
          ],
          imageUrl: businessConfig.photos.designerSuit,
          imageAlt: 'Deep navy bespoke tailored jacket on a tailor form',
          serviceKey: 'designer-suits',
        },
        {
          id: 'school-uniforms',
          number: '05',
          title: 'School Uniforms',
          tier: 'secondary',
          summary:
            'Consistent, neat, and durable school uniform stitching suited for both individual families and institutional requirements.',
          points: [
            'Individual and institutional order capability',
            'Consistent sizing, stitching, and neat finishing',
            'Practical construction built for daily school wear',
          ],
          serviceKey: 'school-uniforms',
        },
        {
          id: 'uniform-accessories',
          number: '06',
          title: 'Uniform Accessories',
          tier: 'secondary',
          summary:
            'Essential uniform finishing items and accessories arranged strictly based on current in-shop availability.',
          points: [
            'Available selectively on direct enquiry',
            'Guidance on matching uniform specifications',
          ],
          availabilityNote:
            'Availability Notice: Specific accessories and ready items are offered only after confirming actual stock with the shop.',
          serviceKey: 'uniform-accessories',
        },
      ],
    },
    journey: {
      kicker: 'Our Journey · 30+ Years in the Craft',
      heading: 'From Learning at Age 18 to Specialized Uniform Craft.',
      description:
        'Over three decades of experience earned directly at the cutting table — moving step by step from foundational tailoring to dedicated expertise in police uniforms.',
      focusLabel: 'Focus',
      stages: [
        {
          stage: 'Stage 01',
          period: 'Age 18',
          title: 'The Beginning',
          description:
            'Stepped into tailoring shops at the age of 18 with a sincere desire to learn the craft from the ground up — observing cuts, handling fabrics, and building discipline stitch by stitch.',
          focus: 'Foundational shop apprenticeship',
        },
        {
          stage: 'Stage 02',
          period: 'Formative Decades',
          title: 'Learning the Craft',
          description:
            'Working across different tailoring workshops built deep practical skill across accurate measurements, pattern balance, designer suits, formal clothing, and school uniforms.',
          focus: 'Designer suits, formal wear & school uniforms',
        },
        {
          stage: 'Stage 03',
          period: 'New Direction',
          title: 'Entering the Police Uniform Industry',
          description:
            'Recognized the distinct standards required for uniform wear and transitioned focus toward dedicated police uniform tailoring.',
          focus: 'Dedicated uniform stitching & khaki textiles',
        },
        {
          stage: 'Stage 04',
          period: 'Approx. 10 Years Focus',
          title: 'Specialization',
          description:
            'Refined specialized expertise in police uniform fitting, balanced trouser tailoring, crisp shoulder construction, and accurate placement of ranks and insignia.',
          focus: 'Fitting, ranks, insignia & clean finishing',
        },
        {
          stage: 'Stage 05',
          period: 'Today · 30+ Years Total',
          title: 'Continuing the Craft',
          description:
            'Serving individual personnel and institutional requirements with over 30 years of tailoring wisdom, measured precision, and respect for every uniform that leaves the cutting table.',
          focus: 'Personal service & enduring craftsmanship',
        },
      ],
    },
    gallery: {
      kicker: 'Shop Gallery · Real Work, Real Craftsmanship',
      heading: 'Inside Our Workshop & Uniform Collection.',
      description:
        'Explore our uniform racks, tailoring details, and workshop space. Click any photograph to inspect the stitching and finish closely.',
      categories: {
        all: 'All',
        'police-shirts': 'Police Shirts',
        'police-trousers': 'Police Trousers',
        'uniform-details': 'Uniform Details',
        'shop-interior': 'Shop Interior',
        'tailoring-work': 'Tailoring Work',
      },
      featuredLabel: 'Featured Shop View',
      futureSlotLabel: 'Future Photo Slot',
      viewLabel: 'View',
      emptyMessage: 'No photographs in this category yet.',
      closeLightboxAria: 'Close photograph lightbox',
      prevPhotoAria: 'Previous photograph',
      nextPhotoAria: 'Next photograph',
      items: [
        {
          id: 'shop-photo-1',
          title: 'Displayed Police Shirts & Trousers',
          caption:
            'Featured Shop Photograph 1 — Crisp khaki police uniform shirts and tailored trousers prepared and hung for collection. Replace in businessConfig.ts with your actual shop photo.',
          categoryKey: 'police-shirts',
          imageUrl: businessConfig.photos.primaryUniforms,
          alt: 'Displayed khaki police uniform shirts and trousers hanging on wooden hangers',
          featured: true,
        },
        {
          id: 'shop-photo-2',
          title: 'Workshop Interior & Uniform Collection',
          caption:
            'Featured Shop Photograph 2 — Inside the tailoring workshop showing organized fabric bolts, cutting table, and ready uniform racks. Replace in businessConfig.ts with your actual shop photo.',
          categoryKey: 'shop-interior',
          imageUrl: businessConfig.photos.shopInterior,
          alt: 'Tailoring shop interior with khaki fabric shelving, cutting table, and hung uniforms',
          featured: true,
        },
        {
          id: 'trousers-craft',
          title: 'Tailored Khaki Uniform Trousers',
          caption:
            'Structured waistband, sharp pressed crease, and neat side pocket detailing cut for long-wearing comfort.',
          categoryKey: 'police-trousers',
          imageUrl: businessConfig.photos.trousersDetail,
          alt: 'Folded khaki police uniform trousers with measuring tape on wooden workbench',
        },
        {
          id: 'epaulette-detail',
          title: 'Shoulder Epaulette & Stitch Precision',
          caption:
            'Close attention to epaulette alignment, reinforced buttonholes, pocket flaps, and uniform hardware.',
          categoryKey: 'uniform-details',
          imageUrl: businessConfig.photos.ranksDetail,
          alt: 'Close-up of khaki uniform shoulder strap, matte brass button, and tailor chalk markings',
        },
        {
          id: 'formal-tailoring',
          title: 'Bespoke Formal Jacket Craft',
          caption:
            'Rooted in traditional menswear tailoring — structured lapel roll and personalized formal suit construction.',
          categoryKey: 'tailoring-work',
          imageUrl: businessConfig.photos.designerSuit,
          alt: 'Tailored deep navy formal jacket mounted on a dressmaker dummy in the workshop',
        },
        {
          id: 'future-slot-1',
          title: 'Reserved for Future Shop Photograph',
          caption:
            'Editable slot ready for an upcoming real photograph from the shop — such as fabric selections, stitching tables, or uniform collar details.',
          categoryKey: 'uniform-details',
          imageUrl: null,
          alt: 'Reserved gallery frame for future uniform detailing photograph',
          isPlaceholderSlot: true,
          placeholderNote: 'Editable gallery slot · Add real uniform detail photo in businessConfig.ts',
        },
        {
          id: 'future-slot-2',
          title: 'Reserved for Future Workshop Photograph',
          caption:
            'Editable slot reserved for authentic tailoring-in-progress photography directly from your shop floor.',
          categoryKey: 'tailoring-work',
          imageUrl: null,
          alt: 'Reserved gallery frame for future tailoring work photograph',
          isPlaceholderSlot: true,
          placeholderNote: 'Editable gallery slot · Add real tailoring work photo in businessConfig.ts',
        },
      ],
    },
    whyChooseUs: {
      kicker: 'Why Choose ClassicTailor',
      heading: '30+ Years of Experience, Measured in Every Detail.',
      description:
        'Uniform tailoring demands consistency, restraint, and practical knowledge earned through decades at the cutting table. Here is what guides every order we take.',
      items: [
        {
          id: 'practical-experience',
          title: '30+ Years of Practical Tailoring Experience',
          description:
            'Over three decades of hands-on craft learned inside working tailoring shops since age 18 — grounded in real garment construction rather than shortcuts.',
          icon: 'compass',
        },
        {
          id: 'police-knowledge',
          title: 'Specialized Police Uniform Knowledge',
          description:
            'Approximately a decade devoted specifically to police uniform tailoring, khaki fabric behavior, and disciplined uniform proportions.',
          icon: 'shield',
        },
        {
          id: 'measurements-fitting',
          title: 'Attention to Measurements & Fitting',
          description:
            'Every garment is cut to individual measurements so shoulders sit cleanly, collars hold crisp shape, and trousers move comfortably.',
          icon: 'ruler',
        },
        {
          id: 'ranks-insignia',
          title: 'Focus on Ranks & Insignia Details',
          description:
            'Careful spacing, symmetry, and secure stitching for epaulettes, pockets, ranks, and uniform insignia with neat finishing.',
          icon: 'award',
        },
        {
          id: 'multi-category',
          title: 'Experience Across Tailoring Categories',
          description:
            'Versatility honed across designer suits, formal wear, and school uniforms brings refined finishing to every uniform stitched.',
          icon: 'layers',
        },
        {
          id: 'personal-service',
          title: 'Personalized Customer Service',
          description:
            'Direct conversation with the craftsman measuring and stitching your garment — ensuring clear communication and dependable delivery.',
          icon: 'handshake',
        },
      ],
    },
    contact: {
      kicker: 'Contact & Enquiry',
      heading: 'Visit the Shop or Send a Direct Enquiry.',
      description:
        'Reach out for individual police uniform measurements, trouser tailoring, ranks and insignia work, or institutional uniform requirements.',
      phoneLabel: 'Phone',
      phoneHint: 'Call during shop hours for fittings & enquiries',
      whatsappLabel: 'WhatsApp',
      whatsappDirectCta: 'Message on WhatsApp',
      alternateWhatsAppShow: 'Alternate WhatsApp numbers',
      alternateWhatsAppHide: 'Hide alternate numbers',
      sendToAlternateLabel: 'Or send to alternate WhatsApp:',
      addressLabel: 'Shop Address',
      hoursLabel: 'Business Hours',
      mapPlaceholderTitle: 'Locate Our Shop in Agra',
      mapPlaceholderDesc:
        'Classic Tailors, Near Sai Temple, Panchkuian, Rakabganj, Agra, Uttar Pradesh. Open directly in Google Maps for turn-by-turn directions.',
      locateShopCta: 'Locate Shop on Google Maps',
      formKicker: 'Tailoring Enquiry Form',
      formHeading: 'Prepare Your WhatsApp Enquiry',
      formDescription:
        'Fill in your requirements below to generate a prefilled WhatsApp message with your uniform and fitting details.',
      nameLabel: 'Customer Name',
      namePlaceholder: 'Your full name',
      phoneInputLabel: 'Phone Number',
      phoneInputPlaceholder: '10-digit mobile number',
      serviceLabel: 'Service Required',
      orderTypeLabel: 'Order Type',
      orderTypes: {
        individual: 'Individual Order',
        bulk: 'Bulk / Institutional Order',
      },
      messageLabel: 'Message & Requirements',
      messagePlaceholder:
        'Share uniform style, quantity, fitting timeline, or ranks and insignia detailing needed...',
      submitCta: 'Generate WhatsApp Enquiry',
      submitFootnote: 'Creates a prefilled WhatsApp message — no account required.',
      readyHeading: 'Your Enquiry Message Is Ready',
      readyDescription:
        'Review your message summary below and continue directly on WhatsApp to send it to our workshop.',
      placeholderNumberNote:
        'Note: Business WhatsApp number is currently a placeholder. Configure contact.whatsappNumber in businessConfig.ts to route directly to your shop number.',
      openWhatsAppCta: 'Open in WhatsApp',
      editEnquiryCta: 'Edit Enquiry',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid 10-digit phone or WhatsApp number.',
        service: 'Please select the service you require.',
        message: 'Please share a short note about your uniform or tailoring requirements.',
      },
      serviceOptions: [
        { key: 'police-uniforms', label: 'Police Uniforms (Full Set)' },
        { key: 'police-trousers', label: 'Police Uniform Trousers' },
        { key: 'ranks-insignia', label: 'Ranks & Insignia Stitching' },
        { key: 'designer-suits', label: 'Designer Suits & Formal Wear' },
        { key: 'school-uniforms', label: 'School Uniforms' },
        { key: 'uniform-accessories', label: 'Uniform Accessories (Subject to Availability)' },
        { key: 'other', label: 'Other Tailoring Requirements' },
      ],
      whatsappTemplate: {
        greeting: `Hello ${businessConfig.businessName},`,
        intro: 'I would like to make a tailoring enquiry:',
        name: 'Name',
        phone: 'Phone',
        service: 'Service Required',
        orderType: 'Order Type',
        message: 'Message',
        directEnquiry: `Hello ${businessConfig.businessName}, I would like to enquire about police uniform tailoring.`,
      },
    },
    footer: {
      tagline: 'Precision in Every Stitch. Pride in Every Uniform.',
      intro:
        'Dedicated Indian uniform tailoring built on 30+ years of practical workshop experience — specializing in police uniforms, trousers, and precise ranks and insignia finishing.',
      independentNotice:
        'An independent tailoring and uniform crafting business — not affiliated with or endorsed by any official police department or government body.',
      navigationTitle: 'Navigation',
      specializationsTitle: 'Specializations',
      contactTitle: 'Shop Contact',
      whatsappCta: 'Enquire on WhatsApp',
      rightsReserved: 'All rights reserved.',
      ownerPrefix: 'Owner',
      craftTag: '30+ Years · Custom Uniform & Bespoke Tailoring',
    },
    floatingWhatsapp: {
      label: 'WhatsApp Enquiry',
      aria: 'Enquire on WhatsApp',
    },
  },

  hi: {
    skipToContent: 'मुख्य सामग्री पर जाएं',
    languageSwitchLabel: 'English',
    languageSwitchAria: 'वेबसाइट की भाषा अंग्रेज़ी में बदलें',
    nav: {
      home: 'मुख्य पृष्ठ',
      story: 'हमारी कहानी',
      specializations: 'विशेषज्ञताएं',
      journey: 'हमारा सफ़र',
      gallery: 'गैलरी',
      contact: 'संपर्क',
      whatsappCta: 'व्हाट्सएप पर पूछताछ',
      currentLabel: 'वर्तमान',
      openMenuAria: 'मेनू खोलें',
      closeMenuAria: 'मेनू बंद करें',
    },
    hero: {
      kickerLeft: 'विशेषज्ञ पुलिस यूनिफ़ॉर्म टेलरिंग',
      kickerRight: '30+ वर्षों का अनुभव',
      headline: 'हर टांके में सटीकता।',
      subheadline:
        '30+ वर्षों के अनुभव से तैयार विशेष पुलिस यूनिफ़ॉर्म टेलरिंग।',
      description:
        'सटीक नाप से लेकर बेहतरीन फ़िनिशिंग तक, हम हर यूनिफ़ॉर्म में दशकों का अनुभव और समर्पण लाते हैं।',
      primaryCta: 'हमारी कारीगरी देखें',
      secondaryCta: 'संपर्क करें',
      fact1: '30+ वर्षों का सिलाई अनुभव',
      fact2: 'पुलिस यूनिफ़ॉर्म में लगभग 10 वर्षों की विशेषज्ञता',
      fact3: 'व्यक्तिगत एवं थोक ऑर्डर',
      scrollLabel: 'नीचे स्क्रॉल करें',
      photoAlt:
        'ClassicTailor की दुकान में लकड़ी के हैंगर पर सजे खाकी पुलिस यूनिफ़ॉर्म शर्ट और पैंट',
    },
    about: {
      kicker: 'हमारी कहानी · ClassicTailor की कारीगरी',
      heading: 'सिर्फ़ सिलाई नहीं, समर्पण का एक सफ़र।',
      paragraphs: [
        'हर कारीगर की एक शुरुआत होती है। हमारी शुरुआत 18 वर्ष की आयु में सिलाई की कला को सीखने और उसमें निपुणता हासिल करने के जुनून के साथ हुई।',
        '30 से अधिक वर्षों तक अलग-अलग टेलरिंग दुकानों में व्यावहारिक कार्य करते हुए कपड़े, सटीक नाप, फ़िटिंग, सिलाई और फ़िनिशिंग की गहरी समझ विकसित हुई।',
        'डिज़ाइनर सूट और स्कूल यूनिफ़ॉर्म से लेकर विशेष पुलिस यूनिफ़ॉर्म तक, यह सफ़र निरंतर सीखने और लगन से गढ़ा गया है।',
        'आज, पुलिस यूनिफ़ॉर्म में लगभग एक दशक की विशेष विशेषज्ञता के साथ, हमारा पूरा ध्यान सटीकता, गुणवत्ता और हर बारीकी पर बना हुआ है।',
      ],
      ownerRole: 'संस्थापक एवं मास्टर टेलर',
      ownerPhotoPlaceholder: 'मालिक की फ़ोटो',
      ownerMeta: '30+ वर्षों का अनुभव · 18 वर्ष की आयु से शुरुआत · पुलिस यूनिफ़ॉर्म में लगभग 10 वर्ष',
      shopPhotoAlt:
        'ClassicTailor वर्कशॉप का आंतरिक दृश्य — खाकी कपड़ों के थान, कटिंग टेबल और तैयार यूनिफ़ॉर्म',
      highlights: [
        {
          value: '30+ वर्ष',
          label: '18 वर्ष की आयु से अर्जित व्यावहारिक सिलाई अनुभव',
        },
        {
          value: '~10 वर्ष',
          label: 'पुलिस यूनिफ़ॉर्म टेलरिंग में समर्पित विशेषज्ञता',
        },
        {
          value: 'सटीक फ़िटिंग',
          label: 'व्यक्तिगत नाप और सलीकेदार फ़िनिशिंग',
        },
      ],
    },
    specializations: {
      kicker: 'हमारी विशेषज्ञताएं · मुख्य कारीगरी',
      heading: 'अनुभव और सटीकता के साथ यूनिफ़ॉर्म निर्माण।',
      subheading:
        'ClassicTailor के केंद्र में पुलिस यूनिफ़ॉर्म टेलरिंग है, जिसे 30+ वर्षों के औपचारिक सूट और स्कूल यूनिफ़ॉर्म अनुभव का बल प्राप्त है।',
      primaryBadge: 'मुख्य विशेषज्ञता',
      coreBadge: 'प्रमुख यूनिफ़ॉर्म सेवा',
      additionalKicker: 'अन्य टेलरिंग सेवाएं',
      additionalHeading: 'डिज़ाइनर सूट, स्कूल यूनिफ़ॉर्म और एक्सेसरीज़',
      additionalSubtext:
        'तीन दशकों से अधिक की पारंपरिक टेलरिंग निपुणता पर आधारित सेवाएं।',
      additionalBadge: 'अतिरिक्त सेवा',
      marqueeCta: 'पुलिस यूनिफ़ॉर्म के लिए पूछताछ करें',
      enquirePrefix: 'पूछताछ करें:',
      enquireNow: 'अभी पूछताछ करें',
      confirmAvailability: 'उपलब्धता की पुष्टि करें',
      items: [
        {
          id: 'police-uniforms',
          number: '01',
          title: 'पुलिस यूनिफ़ॉर्म',
          tier: 'primary',
          summary:
            'लगभग एक दशक की समर्पित यूनिफ़ॉर्म टेलरिंग से बनी हमारी मुख्य विशेषज्ञता — साफ़-सुथरे रूप, संतुलित फ़िटिंग और टिकाऊ मज़बूती के लिए तैयार।',
          points: [
            'मज़बूत सिलाई के साथ पेशेवर यूनिफ़ॉर्म स्टिचिंग',
            'व्यक्तिगत कस्टम नाप और आरामदायक संतुलित फ़िटिंग',
            'विभिन्न यूनिफ़ॉर्म शैलियों और ड्यूटी आवश्यकताओं के अनुरूप सिलाई',
          ],
          imageUrl: businessConfig.photos.primaryUniforms,
          imageAlt: 'लकड़ी के हैंगर पर करीने से सजी खाकी पुलिस यूनिफ़ॉर्म शर्ट और पैंट',
          serviceKey: 'police-uniforms',
        },
        {
          id: 'police-trousers',
          number: '02',
          title: 'पुलिस यूनिफ़ॉर्म पैंट',
          tier: 'primary',
          summary:
            'लंबी ड्यूटी के घंटों के लिए सटीक क्रीज़, टिकाऊ जेब निर्माण और आरामदायक फ़िटिंग के साथ तैयार खाकी पैंट।',
          points: [
            'कमर, लंबाई और आरामदायक फ़िटिंग का सटीक संतुलन',
            'बेहतर कपड़े की समझ और मज़बूत पॉकेट अस्तर',
            'साफ़ लॉकस्टिच सिलाई और करीनेदार फ़िनिशिंग',
          ],
          imageUrl: businessConfig.photos.trousersDetail,
          imageAlt: 'कटिंग टेबल पर सटीक क्रीज़ और नाप के फीते के साथ खाकी पुलिस पैंट',
          serviceKey: 'police-trousers',
        },
        {
          id: 'ranks-insignia',
          number: '03',
          title: 'रैंक एवं प्रतीक चिह्न (Ranks & Insignia)',
          tier: 'primary',
          summary:
            'शोल्डर फ्लैप, रैंक, बैज और यूनिफ़ॉर्म के हर विवरण की सटीक स्थिति और मज़बूत सिलाई ताकि हर चिह्न संतुलित दिखे।',
          points: [
            'सटीक स्थान और सममित (Symmetrical) सिलाई',
            'कंधे के फ्लैप, कॉलर और जेब की बारीक फ़िनिशिंग',
            'नियमित उपयोग के लिए मज़बूत एवं साफ़ कारीगरी',
          ],
          imageUrl: businessConfig.photos.ranksDetail,
          imageAlt: 'खाकी यूनिफ़ॉर्म के कंधे के फ्लैप, बटन और सिलाई की बारीक कारीगरी',
          serviceKey: 'ranks-insignia',
        },
        {
          id: 'designer-suits',
          number: '04',
          title: 'डिज़ाइनर सूट',
          tier: 'secondary',
          summary:
            '30+ वर्षों की मेन्सवियर टेलरिंग परंपरा के साथ व्यक्तिगत नाप पर तैयार फ़ॉर्मल सूट और जैकेट।',
          points: [
            'कस्टम कटिंग और बारीक फ़िनिशिंग',
            'औपचारिक एवं विशेष अवसरों के परिधान',
            'व्यक्तिगत ट्रायल और सटीक फ़िटिंग',
          ],
          imageUrl: businessConfig.photos.designerSuit,
          imageAlt: 'टेलरिंग वर्कशॉप में तैयार गहरे नेवी रंग का औपचारिक सूट जैकेट',
          serviceKey: 'designer-suits',
        },
        {
          id: 'school-uniforms',
          number: '05',
          title: 'स्कूल यूनिफ़ॉर्म',
          tier: 'secondary',
          summary:
            'व्यक्तिगत परिवारों और विद्यालयों दोनों की आवश्यकताओं के लिए एकसमान, टिकाऊ और साफ़ स्कूल यूनिफ़ॉर्म सिलाई।',
          points: [
            'व्यक्तिगत एवं संस्थागत ऑर्डर की सुविधा',
            'एकसमान साइज़, मज़बूत टांके और साफ़ फ़िनिशिंग',
            'दैनिक उपयोग के लिए टिकाऊ निर्माण',
          ],
          serviceKey: 'school-uniforms',
        },
        {
          id: 'uniform-accessories',
          number: '06',
          title: 'यूनिफ़ॉर्म एक्सेसरीज़',
          tier: 'secondary',
          summary:
            'आवश्यक यूनिफ़ॉर्म एक्सेसरीज़ और संबंधित सामग्री केवल दुकान पर वास्तविक उपलब्धता की पुष्टि के बाद प्रदान की जाती है।',
          points: [
            'सीधी पूछताछ पर चुनिंदा सामग्री की उपलब्धता',
            'यूनिफ़ॉर्म के अनुरूप सही विकल्प पर मार्गदर्शन',
          ],
          availabilityNote:
            'उपलब्धता सूचना: विशेष एक्सेसरीज़ और तैयार सामग्री केवल दुकान पर वर्तमान स्टॉक की पुष्टि के बाद उपलब्ध कराई जाती है।',
          serviceKey: 'uniform-accessories',
        },
      ],
    },
    journey: {
      kicker: 'हमारा सफ़र · 30+ वर्षों की कारीगरी',
      heading: '18 वर्ष की आयु में शुरुआत से पुलिस यूनिफ़ॉर्म विशेषज्ञता तक।',
      description:
        'तीन दशकों से अधिक का अनुभव जो सीधे कटिंग टेबल पर अर्जित किया गया — शुरुआती सिलाई से पुलिस यूनिफ़ॉर्म की विशिष्ट कारीगरी तक।',
      focusLabel: 'प्रमुख क्षेत्र',
      stages: [
        {
          stage: 'चरण 01',
          period: 'आयु 18 वर्ष',
          title: 'शुरुआत',
          description:
            '18 वर्ष की आयु में सिलाई की कला को जड़ से सीखने के संकल्प के साथ टेलरिंग दुकानों में कार्य आरंभ किया — कटिंग, कपड़े की परख और हर टांके में अनुशासन सीखा।',
          focus: 'टेलरिंग वर्कशॉप में बुनियादी प्रशिक्षण',
        },
        {
          stage: 'चरण 02',
          period: 'अभ्यास के दशक',
          title: 'कारीगरी में निपुणता',
          description:
            'विभिन्न टेलरिंग दुकानों में कार्य करते हुए सटीक नाप, फ़िटिंग, डिज़ाइनर सूट, फ़ॉर्मल कपड़ों और स्कूल यूनिफ़ॉर्म में गहरी व्यावहारिक दक्षता हासिल की।',
          focus: 'डिज़ाइनर सूट, फ़ॉर्मल वियर और स्कूल यूनिफ़ॉर्म',
        },
        {
          stage: 'चरण 03',
          period: 'नई दिशा',
          title: 'पुलिस यूनिफ़ॉर्म क्षेत्र में प्रवेश',
          description:
            'यूनिफ़ॉर्म सिलाई के विशिष्ट मानकों और बारीकियों को समझते हुए अपना ध्यान विशेष रूप से पुलिस यूनिफ़ॉर्म टेलरिंग की ओर केंद्रित किया।',
          focus: 'समर्पित यूनिफ़ॉर्म सिलाई और खाकी वस्त्र',
        },
        {
          stage: 'चरण 04',
          period: 'लगभग 10 वर्षों की विशेषज्ञता',
          title: 'विशेषज्ञता का विकास',
          description:
            'पुलिस यूनिफ़ॉर्म की फ़िटिंग, पैंट की सटीक कटिंग, कंधे की बनावट, तथा रैंक और प्रतीक चिह्नों (Insignia) की सटीक फ़िनिशिंग में विशेष महारत हासिल की।',
          focus: 'फ़िटिंग, रैंक, प्रतीक चिह्न और सटीक फ़िनिशिंग',
        },
        {
          stage: 'चरण 05',
          period: 'वर्तमान · कुल 30+ वर्ष',
          title: 'परंपरा की निरंतरता',
          description:
            'आज 30+ वर्षों के समग्र अनुभव के साथ व्यक्तिगत एवं संस्थागत ग्राहकों को उसी ईमानदारी, सटीकता और सम्मान के साथ सेवा प्रदान कर रहे हैं।',
          focus: 'व्यक्तिगत सेवा और विश्वसनीय कारीगरी',
        },
      ],
    },
    gallery: {
      kicker: 'दुकान गैलरी · वास्तविक कार्य, सच्ची कारीगरी',
      heading: 'हमारी वर्कशॉप और यूनिफ़ॉर्म संग्रह की झलक।',
      description:
        'हमारे यूनिफ़ॉर्म रैक, सिलाई की बारीकियों और वर्कशॉप के दृश्य देखें। सिलाई और फ़िनिशिंग को पास से देखने के लिए किसी भी फ़ोटो पर क्लिक करें।',
      categories: {
        all: 'सभी',
        'police-shirts': 'पुलिस शर्ट',
        'police-trousers': 'पुलिस पैंट',
        'uniform-details': 'यूनिफ़ॉर्म विवरण',
        'shop-interior': 'दुकान का दृश्य',
        'tailoring-work': 'सिलाई कार्य',
      },
      featuredLabel: 'प्रमुख दुकान दृश्य',
      futureSlotLabel: 'आगामी फ़ोटो स्थान',
      viewLabel: 'देखें',
      emptyMessage: 'इस श्रेणी में अभी कोई फ़ोटो उपलब्ध नहीं है।',
      closeLightboxAria: 'फ़ोटो व्यू बंद करें',
      prevPhotoAria: 'पिछली फ़ोटो',
      nextPhotoAria: 'अगली फ़ोटो',
      items: [
        {
          id: 'shop-photo-1',
          title: 'तैयार पुलिस शर्ट और पैंट संग्रह',
          caption:
            'प्रमुख दुकान फ़ोटो 1 — हैंगर पर करीने से तैयार खाकी पुलिस यूनिफ़ॉर्म शर्ट और पैंट। अपनी वास्तविक दुकान की फ़ोटो लगाने के लिए businessConfig.ts में बदलें।',
          categoryKey: 'police-shirts',
          imageUrl: businessConfig.photos.primaryUniforms,
          alt: 'लकड़ी के हैंगर पर सजी खाकी पुलिस शर्ट और पैंट',
          featured: true,
        },
        {
          id: 'shop-photo-2',
          title: 'दुकान का आंतरिक दृश्य एवं यूनिफ़ॉर्म संग्रह',
          caption:
            'प्रमुख दुकान फ़ोटो 2 — टेलरिंग वर्कशॉप के अंदर व्यवस्थित कपड़ों के थान, कटिंग टेबल और तैयार यूनिफ़ॉर्म। अपनी वास्तविक फ़ोटो businessConfig.ts में जोड़ें।',
          categoryKey: 'shop-interior',
          imageUrl: businessConfig.photos.shopInterior,
          alt: 'खाकी कपड़ों, कटिंग टेबल और यूनिफ़ॉर्म के साथ दुकान का आंतरिक दृश्य',
          featured: true,
        },
        {
          id: 'trousers-craft',
          title: 'सटीक सिलाई वाली खाकी पुलिस पैंट',
          caption:
            'लंबी ड्यूटी के आराम के लिए सुडौल वेस्टबैंड, सटीक क्रीज़ और साफ़ पॉकेट फ़िनिशिंग।',
          categoryKey: 'police-trousers',
          imageUrl: businessConfig.photos.trousersDetail,
          alt: 'लकड़ी की टेबल पर नाप के फीते के साथ खाकी पुलिस यूनिफ़ॉर्म पैंट',
        },
        {
          id: 'epaulette-detail',
          title: 'कंधे के फ्लैप और सिलाई की बारीकी',
          caption:
            'शोल्डर फ्लैप की सटीक स्थिति, मज़बूत काज-बटन और जेब की बारीक सिलाई पर विशेष ध्यान।',
          categoryKey: 'uniform-details',
          imageUrl: businessConfig.photos.ranksDetail,
          alt: 'खाकी यूनिफ़ॉर्म के कंधे के फ्लैप, बटन और सिलाई का नज़दीकी दृश्य',
        },
        {
          id: 'formal-tailoring',
          title: 'कस्टम फ़ॉर्मल जैकेट टेलरिंग',
          caption:
            'पारंपरिक मेन्सवियर कारीगरी पर आधारित — सटीक लैपल और व्यक्तिगत नाप के अनुसार फ़ॉर्मल सूट।',
          categoryKey: 'tailoring-work',
          imageUrl: businessConfig.photos.designerSuit,
          alt: 'वर्कशॉप में मैनीक्विन पर तैयार गहरा नेवी फ़ॉर्मल जैकेट',
        },
        {
          id: 'future-slot-1',
          title: 'भविष्य की दुकान फ़ोटो के लिए आरक्षित स्थान',
          caption:
            'दुकान की आने वाली वास्तविक फ़ोटो — जैसे कपड़े के नमूने, कॉलर या रैंक डिटेलिंग — जोड़ने के लिए तैयार स्थान।',
          categoryKey: 'uniform-details',
          imageUrl: null,
          alt: 'आगामी यूनिफ़ॉर्म विवरण फ़ोटो के लिए आरक्षित स्थान',
          isPlaceholderSlot: true,
          placeholderNote: 'संपादन योग्य स्थान · businessConfig.ts में वास्तविक फ़ोटो जोड़ें',
        },
        {
          id: 'future-slot-2',
          title: 'भविष्य के सिलाई कार्य फ़ोटो के लिए स्थान',
          caption:
            'आपकी दुकान में चल रहे वास्तविक सिलाई कार्य की फ़ोटो प्रदर्शित करने के लिए आरक्षित स्थान।',
          categoryKey: 'tailoring-work',
          imageUrl: null,
          alt: 'आगामी सिलाई कार्य फ़ोटो के लिए आरक्षित स्थान',
          isPlaceholderSlot: true,
          placeholderNote: 'संपादन योग्य स्थान · businessConfig.ts में वास्तविक फ़ोटो जोड़ें',
        },
      ],
    },
    whyChooseUs: {
      kicker: 'ClassicTailor को क्यों चुनें',
      heading: '30+ वर्षों का अनुभव, हर बारीकी में झलकता है।',
      description:
        'यूनिफ़ॉर्म सिलाई में एकरूपता, अनुशासन और दशकों के व्यावहारिक अनुभव की आवश्यकता होती है। हमारे हर कार्य का आधार यही छह सिद्धांत हैं।',
      items: [
        {
          id: 'practical-experience',
          title: '30+ वर्षों का व्यावहारिक सिलाई अनुभव',
          description:
            '18 वर्ष की आयु से वास्तविक टेलरिंग दुकानों में अर्जित तीन दशकों से अधिक का अनुभव — बिना किसी शॉर्टकट के सटीक सिलाई।',
          icon: 'compass',
        },
        {
          id: 'police-knowledge',
          title: 'पुलिस यूनिफ़ॉर्म की विशेष समझ',
          description:
            'लगभग एक दशक से पुलिस यूनिफ़ॉर्म के कपड़े, कटिंग और अनुशासित बनावट पर विशेष ध्यान।',
          icon: 'shield',
        },
        {
          id: 'measurements-fitting',
          title: 'नाप और फ़िटिंग पर पूरा ध्यान',
          description:
            'हर परिधान व्यक्तिगत नाप पर काटा जाता है ताकि कंधे, कॉलर और पैंट आरामदायक और सटीक बैठें।',
          icon: 'ruler',
        },
        {
          id: 'ranks-insignia',
          title: 'रैंक और प्रतीक चिह्नों की सटीकता',
          description:
            'शोल्डर फ्लैप, जेब, रैंक और प्रतीक चिह्नों की सही दूरी, संतुलन और मज़बूत फ़िनिशिंग।',
          icon: 'award',
        },
        {
          id: 'multi-category',
          title: 'विभिन्न टेलरिंग श्रेणियों का अनुभव',
          description:
            'डिज़ाइनर सूट, फ़ॉर्मल वियर और स्कूल यूनिफ़ॉर्म का व्यापक अनुभव हर यूनिफ़ॉर्म में बेहतर फ़िनिशिंग लाता है।',
          icon: 'layers',
        },
        {
          id: 'personal-service',
          title: 'व्यक्तिगत और विश्वसनीय सेवा',
          description:
            'नाप लेने और सिलाई करने वाले कारीगर से सीधा संवाद — स्पष्ट जानकारी और समय पर डिलीवरी।',
          icon: 'handshake',
        },
      ],
    },
    contact: {
      kicker: 'संपर्क एवं पूछताछ',
      heading: 'दुकान पर पधारें या सीधी पूछताछ भेजें।',
      description:
        'व्यक्तिगत पुलिस यूनिफ़ॉर्म के नाप, पैंट सिलाई, रैंक व प्रतीक चिह्न कार्य या थोक यूनिफ़ॉर्म आवश्यकताओं के लिए संपर्क करें।',
      phoneLabel: 'फ़ोन नंबर',
      phoneHint: 'नाप और जानकारी के लिए दुकान के समय में कॉल करें',
      whatsappLabel: 'व्हाट्सएप',
      whatsappDirectCta: 'व्हाट्सएप पर संदेश भेजें',
      alternateWhatsAppShow: 'अन्य व्हाट्सएप नंबर देखें',
      alternateWhatsAppHide: 'अन्य नंबर छुपाएं',
      sendToAlternateLabel: 'या अन्य व्हाट्सएप नंबर पर भेजें:',
      addressLabel: 'दुकान का पता',
      hoursLabel: 'दुकान का समय',
      mapPlaceholderTitle: 'आगरा में हमारी दुकान खोजें',
      mapPlaceholderDesc:
        'क्लासिक टेलर्स, साईं मंदिर के पास, पंचकुइयां, रकाबगंज, आगरा, उत्तर प्रदेश। सीधे रास्ता देखने के लिए गूगल मैप्स खोलें।',
      locateShopCta: 'गूगल मैप्स पर दुकान खोजें',
      formKicker: 'टेलरिंग पूछताछ फ़ॉर्म',
      formHeading: 'अपना व्हाट्सएप संदेश तैयार करें',
      formDescription:
        'नीचे अपनी आवश्यकता भरें — इससे आपके यूनिफ़ॉर्म और फ़िटिंग विवरण के साथ तैयार व्हाट्सएप संदेश बन जाएगा।',
      nameLabel: 'ग्राहक का नाम',
      namePlaceholder: 'अपना पूरा नाम लिखें',
      phoneInputLabel: 'मोबाइल नंबर',
      phoneInputPlaceholder: '10 अंकों का मोबाइल नंबर',
      serviceLabel: 'आवश्यक सेवा',
      orderTypeLabel: 'ऑर्डर का प्रकार',
      orderTypes: {
        individual: 'व्यक्तिगत ऑर्डर',
        bulk: 'थोक / संस्थागत ऑर्डर',
      },
      messageLabel: 'संदेश एवं विवरण',
      messagePlaceholder:
        'यूनिफ़ॉर्म का प्रकार, संख्या, समय-सीमा या रैंक व प्रतीक चिह्न से जुड़ी जानकारी लिखें...',
      submitCta: 'व्हाट्सएप पूछताछ तैयार करें',
      submitFootnote: 'सीधे भेजने के लिए तैयार व्हाट्सएप संदेश बनाता है — किसी खाते की आवश्यकता नहीं।',
      readyHeading: 'आपका पूछताछ संदेश तैयार है',
      readyDescription:
        'नीचे अपना संदेश जांचें और सीधे व्हाट्सएप पर हमारी वर्कशॉप को भेजें।',
      placeholderNumberNote:
        'नोट: अभी दुकान का व्हाट्सएप नंबर प्लेसहोल्डर है। सीधे अपने नंबर पर संदेश प्राप्त करने के लिए businessConfig.ts में contact.whatsappNumber अपडेट करें।',
      openWhatsAppCta: 'व्हाट्सएप में खोलें',
      editEnquiryCta: 'विवरण बदलें',
      errors: {
        name: 'कृपया अपना नाम दर्ज करें।',
        phone: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
        service: 'कृपया आवश्यक सेवा चुनें।',
        message: 'कृपया अपनी यूनिफ़ॉर्म या सिलाई की आवश्यकता के बारे में संक्षिप्त जानकारी लिखें।',
      },
      serviceOptions: [
        { key: 'police-uniforms', label: 'पुलिस यूनिफ़ॉर्म (पूरा सेट)' },
        { key: 'police-trousers', label: 'पुलिस यूनिफ़ॉर्म पैंट' },
        { key: 'ranks-insignia', label: 'रैंक एवं प्रतीक चिह्न सिलाई' },
        { key: 'designer-suits', label: 'डिज़ाइनर सूट एवं फ़ॉर्मल वियर' },
        { key: 'school-uniforms', label: 'स्कूल यूनिफ़ॉर्म' },
        { key: 'uniform-accessories', label: 'यूनिफ़ॉर्म एक्सेसरीज़ (उपलब्धता के अनुसार)' },
        { key: 'other', label: 'अन्य टेलरिंग आवश्यकताएं' },
      ],
      whatsappTemplate: {
        greeting: `नमस्ते ${businessConfig.businessName},`,
        intro: 'मुझे टेलरिंग के संबंध में जानकारी चाहिए:',
        name: 'नाम',
        phone: 'मोबाइल नंबर',
        service: 'आवश्यक सेवा',
        orderType: 'ऑर्डर का प्रकार',
        message: 'विवरण',
        directEnquiry: `नमस्ते ${businessConfig.businessName}, मुझे पुलिस यूनिफ़ॉर्म टेलरिंग के बारे में जानकारी चाहिए।`,
      },
    },
    footer: {
      tagline: 'हर टांके में सटीकता। हर यूनिफ़ॉर्म में गर्व।',
      intro:
        '30+ वर्षों के व्यावहारिक अनुभव पर आधारित समर्पित भारतीय यूनिफ़ॉर्म टेलरिंग — पुलिस यूनिफ़ॉर्म, पैंट और रैंक व प्रतीक चिह्न की सटीक सिलाई में विशेषज्ञता।',
      independentNotice:
        'यह एक स्वतंत्र टेलरिंग एवं यूनिफ़ॉर्म निर्माण व्यवसाय है — किसी आधिकारिक पुलिस विभाग या सरकारी संस्था से संबद्ध नहीं है।',
      navigationTitle: 'नेविगेशन',
      specializationsTitle: 'विशेषज्ञताएं',
      contactTitle: 'दुकान संपर्क',
      whatsappCta: 'व्हाट्सएप पर पूछताछ',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      ownerPrefix: 'संचालक',
      craftTag: '30+ वर्ष · विशेष यूनिफ़ॉर्म एवं कस्टम टेलरिंग',
    },
    floatingWhatsapp: {
      label: 'व्हाट्सएप पूछताछ',
      aria: 'व्हाट्सएप पर पूछताछ करें',
    },
  },
};
