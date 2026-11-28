export const BRAND = {
  name: 'AVERO',
  category: 'Premium Ladies Beauty Parlour',
  tagline: 'BEAUTY BEYOND ORDINARY.',
  description:
    'Experience the art of beauty, elegance and self-care. AVERO brings professional beauty treatments, luxurious experiences and confidence together.',
  whatsappNumber: '919876543210', // Configurable WhatsApp concierge number (country code + number without +)
  phoneDisplay: '+91 98765 43210',
  email: 'amankumarroy548@gmail.com',
  address: '24 Rose Terrace, Linking Road, Bandra West',
  city: 'Mumbai, Maharashtra 400050',
  hours: 'Tuesday – Sunday · 10:00 AM – 8:30 PM',
  hoursMonday: 'Monday · Private Bridal Sessions',
  instagramHandle: '@avero.beautystudio',
};

export const DEVELOPER = {
  creditLine: 'Designed & Developed by Aman Kumar',
  question: 'Want a premium website for your business?',
  closing: "Let's create something extraordinary together.",
  name: 'Aman Kumar',
  email: 'amankumarroy548@gmail.com',
  mailtoHref:
    'mailto:amankumarroy548@gmail.com?subject=Website%20Development%20Inquiry',
};

export const BEAUTY_MEDIA = {
  salonHero: '/src/assets/images/avero_hero_salon_1795716405559.jpg',
  indianBridal: '/src/assets/images/avero_indian_bridal_1795716406123.jpg',
  makeupArtistry: '/src/assets/images/avero_makeup_artistry_1795716406318.jpg',
  skincareFacial: '/src/assets/images/avero_skincare_facial_1795716407031.jpg',
  hairStyling: '/src/assets/images/avero_hair_styling_1795716410600.jpg',
  nailArt: '/src/assets/images/avero_nail_art_1795716408923.jpg',
  partyGlam: '/src/assets/images/avero_party_glam_1795716409802.jpg',
  transformationBanner: '/src/assets/images/avero_transformation_banner_1795716411188.jpg',
  expertMeera: '/src/assets/images/avero_expert_meera_1795716411816.jpg',
  expertSana: '/src/assets/images/avero_expert_sana_1795716413315.jpg',
  sareeDraping: '/src/assets/images/avero_saree_draping_1795716413844.jpg',
};

export const HERO_REEL_SCENES = [
  {
    src: BEAUTY_MEDIA.salonHero,
    alt: 'AVERO luxury ladies beauty parlour interior with arched gold mirrors and cream travertine counters',
    motion: 'zoom',
  },
  {
    src: BEAUTY_MEDIA.makeupArtistry,
    alt: 'Professional makeup artist applying luminous highlighter in warm studio light',
    motion: 'pan',
  },
  {
    src: BEAUTY_MEDIA.transformationBanner,
    alt: 'Indian bridal makeup and floral hair styling transformation in a luxury bridal suite',
    motion: 'zoom',
  },
  {
    src: BEAUTY_MEDIA.skincareFacial,
    alt: 'Botanical skincare facial and rose-quartz glow ritual at AVERO',
    motion: 'pan',
  },
  {
    src: BEAUTY_MEDIA.hairStyling,
    alt: 'Luxury hair styling and silk blowout waves at AVERO salon',
    motion: 'zoom',
  },
  {
    src: BEAUTY_MEDIA.nailArt,
    alt: 'Pearl blush almond manicure with delicate gold leaf nail art',
    motion: 'pan',
  },
];

export const TRANSFORMATION_REEL_SCENES = [
  {
    src: BEAUTY_MEDIA.transformationBanner,
    alt: 'Bridal beauty transformation in the AVERO bridal suite',
    motion: 'zoom',
  },
  {
    src: BEAUTY_MEDIA.makeupArtistry,
    alt: 'Bespoke luxury makeup application at AVERO',
    motion: 'pan',
  },
  {
    src: BEAUTY_MEDIA.hairStyling,
    alt: 'Glossy salon blowout and hair styling artistry',
    motion: 'zoom',
  },
  {
    src: BEAUTY_MEDIA.skincareFacial,
    alt: 'Rejuvenating botanical skincare facial ritual',
    motion: 'pan',
  },
];

export const NAV_PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'bridal', label: 'Bridal Studio' },
  { id: 'experts', label: 'Our Experts' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Makeup & Bridal',
  'Skincare',
  'Haircare',
  'Nails & Grooming',
];

export const SERVICES = [
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    category: 'Makeup & Bridal',
    price: '₹18,500',
    duration: '180 min',
    image: BEAUTY_MEDIA.indianBridal,
    description:
      'HD and airbrush Indian bridal artistry crafted for long-wear radiance, balanced under both warm wedding lighting and high-resolution photography.',
  },
  {
    id: 'party-makeup',
    title: 'Party Makeup',
    category: 'Makeup & Bridal',
    price: '₹4,500',
    duration: '75 min',
    image: BEAUTY_MEDIA.partyGlam,
    description:
      'Luminous evening glamour tailored to your outfit palette—soft smoked rose-gold lids, satin skin finish, and featherlight lashes.',
  },
  {
    id: 'engagement-makeup',
    title: 'Engagement Makeup',
    category: 'Makeup & Bridal',
    price: '₹11,000',
    duration: '120 min',
    image: BEAUTY_MEDIA.makeupArtistry,
    description:
      'Romantic glass-skin complexion, sculpted blush tones, and bespoke hair styling curated for ring ceremonies and cocktail receptions.',
  },
  {
    id: 'facial-skincare',
    title: 'Facial & Skincare',
    category: 'Skincare',
    price: '₹3,200',
    duration: '60 min',
    image: BEAUTY_MEDIA.skincareFacial,
    description:
      'Clinical botanical facials combining ultrasonic cleansing, rose-quartz lymphatic drainage, and hyaluronic infusion for lasting luminosity.',
  },
  {
    id: 'haircut-styling',
    title: 'Haircut & Hair Styling',
    category: 'Haircare',
    price: '₹1,800',
    duration: '60 min',
    image: BEAUTY_MEDIA.hairStyling,
    description:
      'Precision bespoke haircuts, signature silk blowouts, and soft editorial waves designed to flatter facial contours and natural movement.',
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa & Treatment',
    category: 'Haircare',
    price: '₹2,600',
    duration: '75 min',
    image: BEAUTY_MEDIA.expertMeera,
    description:
      'Deep argan-keratin restoration, scalp micro-mist therapy, and bond-repair masks that revive dry, colour-treated, or heat-stressed hair.',
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    category: 'Nails & Grooming',
    price: '₹2,100',
    duration: '65 min',
    image: BEAUTY_MEDIA.nailArt,
    description:
      'Warm rose-petal soak, meticulous cuticle conditioning, shea butter massage, and mirror-shine gel or breathable luxury polish.',
  },
  {
    id: 'nail-art',
    title: 'Nail Art',
    category: 'Nails & Grooming',
    price: '₹2,400',
    duration: '75 min',
    image: BEAUTY_MEDIA.nailArt,
    description:
      'Custom almond and ballerina nail extensions finished with pearl chrome, French champagne tips, and delicate 24k gold-leaf detailing.',
  },
  {
    id: 'waxing-threading',
    title: 'Waxing & Threading',
    category: 'Nails & Grooming',
    price: '₹950',
    duration: '40 min',
    image: BEAUTY_MEDIA.skincareFacial,
    description:
      'Gentle Italian roll-on and Rica botanical wax rituals paired with precision organic cotton threading for smooth, calm skin.',
  },
  {
    id: 'pre-bridal-packages',
    title: 'Pre-Bridal Packages',
    category: 'Makeup & Bridal',
    price: '₹14,500',
    duration: '3 Sessions',
    image: BEAUTY_MEDIA.transformationBanner,
    description:
      'A three-week bridal skin, hair spa, body polishing, and manicure preparation calendar engineered for effortless wedding-day glow.',
  },
  {
    id: 'saree-draping',
    title: 'Saree Draping',
    category: 'Makeup & Bridal',
    price: '₹1,600',
    duration: '40 min',
    image: BEAUTY_MEDIA.sareeDraping,
    description:
      'Immaculate silk, Kanjeevaram, organza, and lehenga dupatta box-pleating pinned securely for graceful movement all evening.',
  },
  {
    id: 'eyebrow-eyelash',
    title: 'Eyebrow & Eyelash Services',
    category: 'Nails & Grooming',
    price: '₹1,450',
    duration: '45 min',
    image: BEAUTY_MEDIA.partyGlam,
    description:
      'Architectural brow mapping, brow lamination, keratin lash lifts, and wispy silk eyelash extensions customized to your eye shape.',
  },
];

export const BRIDAL_FEATURES = [
  {
    index: '01.',
    title: 'Bridal Makeup',
    detail: 'Breathable HD & Airbrush luxury formulations that stay fresh for 16+ hours across every ceremony.',
    price: 'From ₹18,500',
  },
  {
    index: '02.',
    title: 'Engagement Makeup',
    detail: 'Soft champagne shimmer eyes, luminous cheekbones, and sculpted waves designed for close-up portraits.',
    price: 'From ₹11,000',
  },
  {
    index: '03.',
    title: 'Reception Makeup',
    detail: 'Modern editorial glamour with statement satin lips and sleek couture hairstyles for evening receptions.',
    price: 'From ₹13,500',
  },
  {
    index: '04.',
    title: 'Pre-Bridal Skincare',
    detail: 'Dermatologist-aligned radiance facials, de-tan rituals, and barrier hydration started four weeks prior.',
    price: 'From ₹9,500',
  },
  {
    index: '05.',
    title: 'Bridal Hair Styling',
    detail: 'Intricate South & North Indian floral buns, mogra braids, passas, and secure veil pinning.',
    price: 'Included / ₹3,500',
  },
  {
    index: '06.',
    title: 'Bridal Packages',
    detail: 'End-to-end wedding week beauty collections covering Mehendi, Haldi, Sangeet, Wedding, and Reception looks.',
    price: 'From ₹24,999',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01.',
    title: 'Professional Beauticians',
    description:
      'Internationally trained makeup directors, hair stylists, and clinical estheticians with over a decade of bridal and editorial craft.',
  },
  {
    index: '02.',
    title: 'Premium Beauty Products',
    description:
      'Strictly authentic luxury formulations including Charlotte Tilbury, Dior Backstage, Kérastase, Dermalogica, and OPI GelColor.',
  },
  {
    index: '03.',
    title: 'Personalized Treatments',
    description:
      'Every salon visit opens with a quiet skin-tone, hair-texture, and style consultation—never one-size-fits-all templates.',
  },
  {
    index: '04.',
    title: 'Hygienic Environment',
    description:
      'Hospital-grade autoclave tool sterilization, single-use disposables, and freshly laundered cream linens for every guest.',
  },
  {
    index: '05.',
    title: 'Modern Beauty Techniques',
    description:
      'Micro-fine airbrush finishes, lymphatic gua sha sculpting, keratin lash lifts, and bond-building hair therapies.',
  },
  {
    index: '06.',
    title: 'Comfortable Experience',
    description:
      'Private bridal dressing suites, sunlit travertine stations, organic rose-chamomile tea service, and unhurried scheduling.',
  },
];

export const EXPERTS = [
  {
    id: 'ananya-kapoor',
    name: 'Ananya Kapoor',
    role: 'Celebrity Bridal Makeup Director',
    experience: '11 Years Experience',
    specialization: 'Indian Bridal Airbrush & Soft-Glam Artistry',
    bio: 'Trained in Mumbai and Milan, Ananya leads AVERO’s Bridal Studio, celebrated for skin-like luminous wedding looks that remain effortless from pheras to reception.',
    image: BEAUTY_MEDIA.makeupArtistry,
  },
  {
    id: 'meera-nair',
    name: 'Meera Nair',
    role: 'Senior Hair & Styling Director',
    experience: '10 Years Experience',
    specialization: 'Silk Blowouts, Bridal Floral Buns & Hair Restoration',
    bio: 'Specializes in precision cuts, glossy blowout volume, and traditional floral hair architecture tailored to heavy bridal jewellery and dupattas.',
    image: BEAUTY_MEDIA.expertMeera,
  },
  {
    id: 'sana-qureshi',
    name: 'Sana Qureshi',
    role: 'Clinical Esthetician & Skincare Lead',
    experience: '9 Years Experience',
    specialization: 'Pre-Bridal Glow Facials & Barrier Rejuvenation',
    bio: 'Designs customized four-week pre-bridal skincare calendars blending botanical actives, lymphatic facial massage, and calm barrier hydration.',
    image: BEAUTY_MEDIA.expertSana,
  },
  {
    id: 'kavya-deshmukh',
    name: 'Kavya Deshmukh',
    role: 'Saree Draping & Nail Artistry Specialist',
    experience: '8 Years Experience',
    specialization: 'Couture Saree Pleating & Minimalist Gel Nail Art',
    bio: 'Known for crisp, featherlight Kanjeevaram and bridal lehenga draping alongside delicate pearl-blush and gold-leaf bridal nail artistry.',
    image: BEAUTY_MEDIA.sareeDraping,
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Bridal',
  'Makeup',
  'Hair',
  'Skincare',
  'Nail Art',
  'Salon Interiors',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Royal Ivory Bridal Look',
    category: 'Bridal',
    caption: 'Luminous HD bridal finish paired with blush roses and antique kundan jewellery.',
    image: BEAUTY_MEDIA.indianBridal,
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'gal-2',
    title: 'Sunlit Travertine Salon Floor',
    category: 'Salon Interiors',
    caption: 'Arched brushed-gold mirrors, plush blush velvet chairs, and morning daylight at AVERO.',
    image: BEAUTY_MEDIA.salonHero,
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Evening Rose-Gold Glam',
    category: 'Makeup',
    caption: 'Satin glass skin, rose-gold eye shimmer, and sculpted Hollywood waves.',
    image: BEAUTY_MEDIA.partyGlam,
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'gal-4',
    title: 'Signature Silk Blowout',
    category: 'Hair',
    caption: 'Voluminous glossy chestnut waves styled with heat-shield botanical serum.',
    image: BEAUTY_MEDIA.hairStyling,
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Mogra Braid & Silk Draping',
    category: 'Bridal',
    caption: 'Pastel rose-gold silk saree pleating paired with fresh jasmine bridal braiding.',
    image: BEAUTY_MEDIA.sareeDraping,
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'gal-6',
    title: 'Rose-Quartz Botanical Facial',
    category: 'Skincare',
    caption: 'Deep hydration and jade gua sha lymphatic contour therapy in our quiet facial suite.',
    image: BEAUTY_MEDIA.skincareFacial,
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Pearl Blush & 24k Gold Foil Nails',
    category: 'Nail Art',
    caption: 'Almond gel manicure accented with hand-placed gold leaf detail.',
    image: BEAUTY_MEDIA.nailArt,
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-8',
    title: 'Private Bridal Dressing Suite',
    category: 'Salon Interiors',
    caption: 'Our serene wedding-morning dressing sanctuary designed for brides and family.',
    image: BEAUTY_MEDIA.transformationBanner,
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'gal-9',
    title: 'Studio Highlight Artistry',
    category: 'Makeup',
    caption: 'Custom complexion matching and luminous finishing touches before an evening gala.',
    image: BEAUTY_MEDIA.makeupArtistry,
    aspect: 'aspect-[4/3]',
  },
];

export const PACKAGES = [
  {
    id: 'avero-bridal-glow',
    name: 'AVERO Bridal Glow',
    price: '₹24,999',
    originalPrice: '₹29,500',
    duration: 'Full Wedding Prep + Wedding Day',
    featured: true,
    summary:
      'Our flagship bridal collection uniting pre-bridal radiance prep with complete wedding-day HD/Airbrush artistry.',
    includes: [
      'HD or Airbrush Bridal Makeup by Senior Director',
      'Bridal Hair Styling with Fresh Floral Placement',
      'Couture Saree or Lehenga Dupatta Draping',
      'Pre-Bridal Hydra-Radiance Facial & Body Polish',
      'Bridal Gel Manicure & Minimalist Nail Art',
      'Complimentary Jewellery Setting & Touch-Up Kit',
    ],
  },
  {
    id: 'avero-party-glam',
    name: 'AVERO Party Glam',
    price: '₹5,499',
    originalPrice: '₹6,800',
    duration: '120 min',
    featured: false,
    summary:
      'Effortless red-carpet and festive readiness designed for weddings, receptions, and evening celebrations.',
    includes: [
      'Soft-Glam or Dewy Party Makeup with Lashes',
      'Signature Blowout, Soft Curls, or Sleek Updo',
      'Precision Saree or Dupatta Draping',
      'Express Radiance Sheet Mask Prep',
    ],
  },
  {
    id: 'avero-skin-radiance',
    name: 'AVERO Skin Radiance',
    price: '₹6,999',
    originalPrice: '₹8,400',
    duration: '110 min',
    featured: false,
    summary:
      'Restorative botanical skincare ritual formulated to brighten dull skin, calm sensitivity, and restore supple glow.',
    includes: [
      'Luxury Glass-Skin Hydra & Rose-Quartz Facial',
      'Gentle Enzymatic Brightening Peel & De-Tan',
      'Under-Eye Peptide Cooling Therapy',
      'Organic Eyebrow Shaping & Upper Lip Threading',
    ],
  },
  {
    id: 'avero-hair-revival',
    name: 'AVERO Hair Revival',
    price: '₹4,499',
    originalPrice: '₹5,500',
    duration: '105 min',
    featured: false,
    summary:
      'Intensive scalp and strand nourishment restoring mirror shine, bounce, and weightless softness.',
    includes: [
      'Kérastase-Grade Deep Keratin & Argan Hair Spa',
      'Micro-Mist Scalp Aromatherapy Massage',
      'Precision Refresh Haircut & Split-End Trim',
      'Signature Silk Volume Blowout Styling',
    ],
  },
  {
    id: 'avero-complete-beauty',
    name: 'AVERO Complete Beauty Package',
    price: '₹14,999',
    originalPrice: '₹18,200',
    duration: 'Half-Day Retreat (4 hrs)',
    featured: false,
    summary:
      'A head-to-toe luxury self-care retreat combining AVERO’s finest skincare, hair revival, nail artistry, and grooming.',
    includes: [
      'Signature Rose-Gold Botanical Radiance Facial',
      'Deep Nourishing Hair Spa & Silk Blowout',
      'Luxury Spa Manicure, Pedicure & Gel Nail Art',
      'Full Arms & Legs Rica Waxing + Brow Shaping',
      'Complimentary Rose Tea & Artisanal Refreshments',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Rhea Malhotra',
    service: 'AVERO Bridal Glow Package',
    location: 'Mumbai',
    quote:
      'Ananya and her team kept my wedding morning completely calm and joyful. My skin looked like my own—only luminous—and my makeup and mogra bun stayed flawless through fourteen hours of ceremonies and dancing.',
  },
  {
    id: 'rev-2',
    name: 'Nandini Deshpande',
    service: 'Pre-Bridal Skincare & Hair Revival',
    location: 'Pune',
    quote:
      'Sana built a three-week skincare calendar for my sensitive skin before my engagement. Every room smells subtly of rose and clean linen, tools are spotless, and the glow lasted weeks after my event.',
  },
  {
    id: 'rev-3',
    name: 'Aisha Merchant',
    service: 'Party Makeup & Saree Draping',
    location: 'Bandra West',
    quote:
      'I have visited luxury salons in London and Dubai, and AVERO matches that standard effortlessly. My Kanjeevaram pleats sat like a dream and the soft rose-gold makeup photographed beautifully.',
  },
  {
    id: 'rev-4',
    name: 'Shruti Kulkarni',
    service: 'AVERO Complete Beauty Package',
    location: 'South Mumbai',
    quote:
      'Four uninterrupted hours of pure calm. From the warm rose-petal manicure to Meera’s silk blowout, you genuinely walk out feeling composed, pampered, and radiant.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: BEAUTY_MEDIA.indianBridal,
    label: 'Ivory Bridal Radiance',
    category: 'Bridal Studio',
  },
  {
    id: 'ig-2',
    image: BEAUTY_MEDIA.nailArt,
    label: 'Pearl Blush & Gold Foil',
    category: 'Nail Art',
  },
  {
    id: 'ig-3',
    image: BEAUTY_MEDIA.hairStyling,
    label: 'Signature Silk Waves',
    category: 'Hair Atelier',
  },
  {
    id: 'ig-4',
    image: BEAUTY_MEDIA.skincareFacial,
    label: 'Rose-Quartz Glow Ritual',
    category: 'Skincare Suite',
  },
  {
    id: 'ig-5',
    image: BEAUTY_MEDIA.partyGlam,
    label: 'Evening Champagne Glam',
    category: 'Makeup Artistry',
  },
  {
    id: 'ig-6',
    image: BEAUTY_MEDIA.salonHero,
    label: 'Morning Light at AVERO',
    category: 'Salon Interiors',
  },
];
