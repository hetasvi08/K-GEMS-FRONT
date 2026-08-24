export interface MockProduct {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryName?: string;
  rating?: number;
  reviewsCount?: number;
  badge?: string;
  image?: string;
  gallery?: string[];
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  description: string;
  features?: string[];
  specifications?: Record<string, string>;
  stock?: number;
  isFeatured?: boolean;
  beforeAfter?: {
    beforeImage?: string;
    afterImage?: string;
    beforeLabel?: string;
    afterLabel?: string;
    title?: string;
    description?: string;
  };
  reviews?: any[];
}

export const PRODUCTS: MockProduct[] = [
  {
    id: 'prod-1',
    title: 'Aura Sculptural Ceramic Vase',
    subtitle: 'Hand-thrown matte alabaster vase with natural organic curve',
    price: 185,
    originalPrice: 220,
    category: 'ceramics',
    categoryName: 'Handcrafted Ceramics',
    rating: 4.9,
    reviewsCount: 42,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Matte Alabaster', hex: '#F4F1EA' },
      { name: 'Warm Charcoal', hex: '#3A3837' },
      { name: 'Terracotta Clay', hex: '#A36853' }
    ],
    sizes: ['Small (22cm)', 'Medium (30cm)', 'Large (42cm)'],
    description: 'Sculpted by master artisans in Småland, Sweden, the Aura Ceramic Vase captures minimalist Nordic elegance. Crafted from sustainably sourced stoneware clay and finished with a silk-touch matte glaze, each vessel features unique subtle variations.',
    features: [
      'Hand-thrown organic stoneware clay',
      'Water-tight interior glazing suitable for fresh or dried florals',
      'Non-slip padded felt base to protect delicate tabletops',
      'Crafted using 100% renewable geothermal energy'
    ],
    specifications: {
      'Material': '100% Natural Stoneware Clay',
      'Dimensions': '30cm Height x 18cm Diameter',
      'Weight': '1.8 kg',
      'Origin': 'Handmade in Sweden',
      'Care': 'Hand wash with lukewarm water & soft cloth'
    },
    stock: 14,
    isFeatured: true,
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
      afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      beforeLabel: 'Standard Room Layout',
      afterLabel: 'Aura Scandinavian Redesign',
      title: 'Transform Your Living Sanctuary',
      description: 'See how adding the Aura Sculptural Vase elevates cold minimalist spaces into warm, welcoming sanctuaries of light and architectural texture.'
    },
    reviews: [
      {
        id: 'rev-1',
        author: 'Astrid Lindqvist',
        rating: 5,
        date: '2 weeks ago',
        title: 'Breathtaking craftsmanship',
        comment: 'The texture and weight of this vase are extraordinary. It commands attention without overwhelming the room. Worth every krona.',
        verified: true,
        location: 'Stockholm, Sweden'
      },
      {
        id: 'rev-2',
        author: 'Julian Vance',
        rating: 5,
        date: '1 month ago',
        title: 'True Scandinavian minimalism',
        comment: 'Packaged exquisitely with a handwritten thank-you card. The matte glaze feels like silk beneath your fingers.',
        verified: true,
        location: 'Copenhagen, Denmark'
      }
    ]
  },
  {
    id: 'prod-2',
    title: 'Nordic Pure Cashmere Throw Blanket',
    subtitle: 'Ultra-soft 100% Mongolian cashmere weave with hand-fringed trim',
    price: 340,
    originalPrice: 390,
    category: 'textiles',
    categoryName: 'Cashmere & Linen Textiles',
    rating: 5.0,
    reviewsCount: 58,
    badge: 'Artisanal',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Oatmeal Beige', hex: '#D8CEBE' },
      { name: 'Soft Sage', hex: '#A3B19B' },
      { name: 'Cloud White', hex: '#F5F5F0' }
    ],
    sizes: ['Standard (140 x 180 cm)', 'Grand (160 x 220 cm)'],
    description: 'Experience unmatched tactile warmth with our Grade-A 100% Mongolian Cashmere throw. Loomed gently to preserve natural fiber elasticity and hand-finished with delicate eyelash fringe detail.',
    features: [
      'Unbleached 100% Grade-A Mongolian Cashmere',
      'Ultra-breathable thermoregulating weave',
      'OEKO-TEX® Standard 100 certified free of harmful chemicals',
      'Includes complimentary cedar storage bag'
    ],
    specifications: {
      'Composition': '100% Pure Mongolian Cashmere',
      'Dimensions': '140 cm x 180 cm',
      'Weight': '650 grams',
      'Certification': 'OEKO-TEX Certified',
      'Care': 'Dry clean or gentle cold hand wash with cashmere shampoo'
    },
    stock: 8,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-3',
        author: 'Elena Rostova',
        rating: 5,
        date: '3 days ago',
        title: 'Pure indulgence',
        comment: 'This is the softest blanket I have ever touched. Keeps you cozy without overheating during Scandinavian winters.',
        verified: true,
        location: 'Oslo, Norway'
      }
    ]
  },
  {
    id: 'prod-3',
    title: 'Fjord Birch & Wild Pine Botanical Diffuser',
    subtitle: 'Slow-evaporating essential oil reed diffuser in frosted glass',
    price: 95,
    category: 'scents',
    categoryName: 'Botanical Scents',
    rating: 4.8,
    reviewsCount: 31,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Amber Frosted', hex: '#C2895B' },
      { name: 'Smoked Onyx', hex: '#2B2B2B' }
    ],
    sizes: ['250ml (Lasts 4 months)', '500ml (Lasts 9 months)'],
    description: 'Immerse your space in the restorative ambiance of untouched Nordic forests. Hand-blended with wild pine needle, silver birch bark, crisp amber, and crushed juniper berries.',
    features: [
      '100% organic botanical essential oils',
      'Alcohol-free slow dispersion base formula',
      'Includes 10 natural rattan reed sticks',
      'Refillable mouth-blown glass flacon'
    ],
    specifications: {
      'Volume': '250 ml / 8.4 fl oz',
      'Longevity': 'Diffuses continuously for up to 16 weeks',
      'Fragrance Notes': 'Wild Pine, Silver Birch, Crisp Amber, Juniper',
      'Origin': 'Blended in Grasse & Bottled in Gothenburg'
    },
    stock: 25,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-4',
        author: 'Freja Møller',
        rating: 5,
        date: '3 weeks ago',
        title: 'Calming and natural scent',
        comment: 'Fills the room with a clean, woodland freshness without feeling synthetic or heavy. Will definitely purchase refills.',
        verified: true,
        location: 'Aarhus, Denmark'
      }
    ]
  },
  {
    id: 'prod-4',
    title: 'Söder Hand-Blown Opal Glass Pendant Light',
    subtitle: 'Diffused ambient ceiling light with brushed brass brass fittings',
    price: 460,
    originalPrice: 520,
    category: 'lighting',
    categoryName: 'Sculptural Lighting',
    rating: 4.9,
    reviewsCount: 19,
    badge: 'Limited Edition',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Opal White & Brass', hex: '#EAE6DF' },
      { name: 'Smoked Grey & Bronze', hex: '#63605C' }
    ],
    sizes: ['Diameter 28 cm', 'Diameter 38 cm'],
    description: 'Inspired by early 20th-century Nordic architectural lamps, the Söder Pendant combines hand-blown opal triplex glass with solid hand-brushed brass hardware for warm shadow-free illumination.',
    features: [
      'Mouth-blown three-layer opal glass shade',
      'Solid architectural brass hardware',
      'Adjustable 3-meter woven textile cord',
      'Compatible with dimmable LED E27 bulbs'
    ],
    specifications: {
      'Shade Diameter': '38 cm',
      'Height': '32 cm',
      'Bulb Socket': 'E27 (Max 40W, LED recommended)',
      'Cord Length': '300 cm adjustable braided linen cord',
      'Voltage': '110V - 240V Universal'
    },
    stock: 5,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-5',
        author: 'Henrik Nyström',
        rating: 5,
        date: '2 months ago',
        title: 'Architectural masterpiece',
        comment: 'The quality of light emitted by the triple-layer opal glass is ethereal. It transformed our dining space completely.',
        verified: true,
        location: 'Helsinki, Finland'
      }
    ]
  },
  {
    id: 'prod-5',
    title: 'Arctic Hydration Botanical Face Nectar',
    subtitle: 'Cold-pressed cloudberry & sea buckthorn nutrient facial serum',
    price: 110,
    category: 'skincare',
    categoryName: 'Organic Botanical Skincare',
    rating: 4.9,
    reviewsCount: 76,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Golden Amber Bottle', hex: '#DAA520' }
    ],
    sizes: ['30ml / 1.0 fl oz', '50ml / 1.7 fl oz'],
    description: 'Harness the power of wild-harvested Subarctic botanicals. Rich in Vitamin C, Omega 3-6-9 fatty acids, and antioxidants, this lightweight facial oil restores natural skin luminescence.',
    features: [
      'Wild-harvested Lapland Cloudberries & Sea Buckthorn',
      'Cold-pressed without chemicals or preservatives',
      'Fast-absorbing non-comedogenic oil elixir',
      '100% vegan, cruelty-free, bio-degradable glass bottle'
    ],
    specifications: {
      'Volume': '50ml / 1.7 fl oz',
      'Skin Type': 'All skin types, including sensitive skin',
      'Key Ingredients': 'Arctic Cloudberry Seed Oil, Sea Buckthorn, Rosehip, Squalane',
      'Usage': 'Apply 3-4 drops morning and night on cleansed skin'
    },
    stock: 18,
    isFeatured: false,
    reviews: [
      {
        id: 'rev-6',
        author: 'Saga Berg',
        rating: 5,
        date: '5 days ago',
        title: 'Instant radiant glow',
        comment: 'My dry skin loves this elixir! Absorbs quickly and leaves a dewy finish without feeling greasy.',
        verified: true,
        location: 'Reykjavik, Iceland'
      }
    ]
  },
  {
    id: 'prod-6',
    title: 'Gotland Organic Raw Linen Bedding Set',
    subtitle: 'Washed European flax linen duvet cover & twin pillowcases',
    price: 290,
    originalPrice: 330,
    category: 'textiles',
    categoryName: 'Cashmere & Linen Textiles',
    rating: 4.8,
    reviewsCount: 39,
    badge: 'Artisanal',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Sandstone Beige', hex: '#D6C7B2' },
      { name: 'Crisp Linen White', hex: '#FAF9F6' },
      { name: 'Charcoal Slate', hex: '#4A4846' }
    ],
    sizes: ['Queen (200x200 cm)', 'King (240x220 cm)', 'Super King (260x220 cm)'],
    description: 'Woven from 100% French flax linen stone-washed for inviting softness right out of the box. Naturally thermoregulating, linen keeps you cool in summer and comfortably insulated in winter.',
    features: [
      '100% Sustainable French Flax Linen',
      'Stone-washed for vintage lived-in texture',
      'Concealed coconut shell button closures',
      'Durable double-stitched reinforced seams'
    ],
    specifications: {
      'Set Includes': '1 Duvet Cover + 2 Pillowcases (50x70cm)',
      'Fabric Weight': '170 GSM Premium Flax',
      'Certification': 'GOTS Certified Organic',
      'Care': 'Machine wash warm (40°C), tumble dry low or line dry'
    },
    stock: 12,
    isFeatured: false,
    reviews: [
      {
        id: 'rev-7',
        author: 'Mikael Eklund',
        rating: 5,
        date: '1 week ago',
        title: 'Best sleep of my life',
        comment: 'Breathable, cozy, and looks stunningly casual on the bed. Gets softer with every wash.',
        verified: true,
        location: 'Gothenburg, Sweden'
      }
    ]
  },
  {
    id: 'prod-7',
    title: 'Karelia Sculptural Oak Wood Serving Tray',
    subtitle: 'FSC-certified solid European oak with hand-carved subtle handles',
    price: 145,
    category: 'ceramics',
    categoryName: 'Handcrafted Ceramics',
    rating: 4.7,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Natural Nordic Oak', hex: '#C5A070' },
      { name: 'Smoked Småland Oak', hex: '#544334' }
    ],
    sizes: ['Medium (40x28 cm)', 'Large (52x34 cm)'],
    description: 'Precision milled from single planks of FSC-certified European white oak and oil-rubbed with food-safe organic beeswax. Ideal for serving coffee, breakfast in bed, or displaying candles.',
    features: [
      'Solid FSC-certified White Oak timber',
      'Hand-waxed with non-toxic natural beeswax',
      'Seamless integrated recessed carrying handles',
      'Unique end-grain wood patterns on every piece'
    ],
    specifications: {
      'Dimensions': '45cm L x 30cm W x 3.5cm H',
      'Material': 'Solid European White Oak',
      'Finish': 'Organic Food-Safe Mineral Oil & Beeswax',
      'Care': 'Wipe clean with damp cloth, re-oil periodically'
    },
    stock: 9,
    isFeatured: false,
    reviews: []
  },
  {
    id: 'prod-8',
    title: 'Subarctic Pine & Cedar Organic Scented Candle',
    subtitle: 'Hand-poured coconut soy wax in reusable ceramic tumbler',
    price: 68,
    category: 'scents',
    categoryName: 'Botanical Scents',
    rating: 4.9,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Natural Sand Vessel', hex: '#E2DAD0' }
    ],
    sizes: ['300g (65 Hours Burn Time)'],
    description: 'Hand-poured with pure non-GMO coconut soy wax and natural wooden wicks that produce a subtle crackling flame sound. Emits notes of cedarwood, white fir, pine resin, and wild sage.',
    features: [
      '100% natural coconut soy wax blend',
      'Dual FSC-certified crackling wood wicks',
      'Zero synthetic paraffin or phthalates',
      'Vessel re-usable as espresso cup or brush holder'
    ],
    specifications: {
      'Weight': '300g / 10.5 oz',
      'Burn Time': 'Approximately 65 hours',
      'Wick': 'Natural Wood Crackle Wick',
      'Handmade In': 'Stockholm, Sweden'
    },
    stock: 30,
    isFeatured: false,
    reviews: []
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Collections' },
  { id: 'ceramics', name: 'Handcrafted Ceramics' },
  { id: 'textiles', name: 'Cashmere & Linen Textiles' },
  { id: 'scents', name: 'Botanical Scents' },
  { id: 'lighting', name: 'Sculptural Lighting' },
  { id: 'skincare', name: 'Organic Botanical Skincare' }
];

export const BRAND_VALUES = [
  {
    icon: 'Sparkles',
    title: 'Artisanal Integrity',
    description: 'Each piece is hand-crafted in small batches by Scandinavian master artisans using traditional techniques.'
  },
  {
    icon: 'Leaf',
    title: 'Sublime Sustainability',
    description: '100% ethically sourced raw materials, OEKO-TEX certified fabrics, and zero single-use plastics.'
  },
  {
    icon: 'Truck',
    title: 'Carbon-Neutral Express',
    description: 'Free worldwide express shipping on orders over $150 with fully offset carbon-neutral delivery.'
  },
  {
    icon: 'ShieldCheck',
    title: '30-Day Living Trial',
    description: 'Try any item in your home for 30 days with hassle-free returns and a 2-year guarantee.'
  }
];

export const FAQS = [
  {
    category: 'Orders & Delivery',
    question: 'How long does shipping take to international destinations?',
    answer: 'We offer complimentary express shipping via DHL Express on all orders over $150. Domestic Scandinavian deliveries take 1–2 business days, while international express shipments arrive within 2–4 business days with end-to-end carbon offset tracking.'
  },
  {
    category: 'Orders & Delivery',
    question: 'Can I change or cancel my order after placing it?',
    answer: 'Orders are processed quickly by our fulfillment team in Gothenburg. If you need to make changes, please contact our concierge team within 1 hour of placing your order at concierge@aurascandia.com.'
  },
  {
    category: 'Craftsmanship & Care',
    question: 'Are your ceramic pieces dishwasher and microwave safe?',
    answer: 'Yes, our high-fired stoneware ceramics are non-porous and dishwasher safe. However, to extend the pristine matte velvet texture of the glazes over decades, gentle hand washing with warm water is recommended.'
  },
  {
    category: 'Craftsmanship & Care',
    question: 'How should I care for my 100% Cashmere throw blanket?',
    answer: 'Cashmere is naturally stain-resistant and self-cleaning. We recommend airing out your throw in fresh air periodically. When washing, gently hand wash in cold water using a mild wool/cashmere detergent and lay flat to dry on a towel.'
  },
  {
    category: 'Returns & Guarantee',
    question: 'What is your 30-Day Living Trial policy?',
    answer: 'We want you to feel confident that every piece enhances your sanctuary. If you are not entirely satisfied within 30 days of receipt, return the item in its original condition for a full refund or exchange with free return pickup.'
  },
  {
    category: 'Sustainability',
    question: 'Where are SHREE RADHIKA GEMS products crafted?',
    answer: 'All our ceramics are hand-thrown in Småland, textiles woven in Portugal and Mongolia with certified organic fibers, and scents hand-blended in Gothenburg using wild-harvested Nordic botanicals.'
  }
];
