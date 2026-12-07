import type {
  DiscoveryArticle,
  FormBlueprint,
  Product,
  PromoCode,
} from '../types/phaneros';

export const SEED_PROMOS: PromoCode[] = [
  {
    code: 'PHANEROS10',
    discountPercent: 10,
    active: true,
    description: '10% debut welcome allocation across Genesis Manifest pieces',
  },
  {
    code: 'STEPOUT15',
    discountPercent: 15,
    active: true,
    description: '15% Order member privilege on outerwear and footwear',
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'phn-trench-01',
    slug: 'monolith-structured-trench',
    name: 'Monolith Structured Trench',
    category: 'Outerwear',
    collection: 'Genesis Manifest',
    priceNgn: 185000,
    silhouette: 'trench',
    description:
      'Architectural double-layered gabardine coat engineered with sharp shoulder geometry, concealed horn-button placket, and deep interior utility pockets.',
    formNotes:
      'Form 01 prioritizes vertical authority. Extended storm flap and articulated elbow darts preserve clean drape in motion.',
    materialSpec: '420 GSM water-repellent organic cotton gabardine · Antique brass hardware',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Forest Green',
        hex: '#123524',
        stockBySize: { S: 4, M: 6, L: 5, XL: 3 },
      },
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { S: 3, M: 7, L: 4, XL: 2 },
      },
    ],
    featured: true,
    createdAt: '2026-10-01T10:00:00Z',
  },
  {
    id: 'phn-tee-02',
    slug: 'phi-architectural-tee',
    name: 'Phi Architectural Heavy Tee',
    category: 'Apparel',
    collection: 'The Order Uniform',
    priceNgn: 48000,
    silhouette: 'tee',
    description:
      'Boxy heavyweight jersey tee finished with raised tonal Phi embroidery at the chest and reinforced high-rib mock collar.',
    formNotes:
      'Form 02 balances dropped shoulder volume with a cropped waist hem so the silhouette stays crisp layered or solo.',
    materialSpec: '310 GSM combed loop-knit Nigerian & Peruvian cotton',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { S: 12, M: 18, L: 14, XL: 8 },
      },
      {
        name: 'Snow White',
        hex: '#F4F4F2',
        stockBySize: { S: 9, M: 14, L: 11, XL: 6 },
      },
      {
        name: 'Brownish Gold',
        hex: '#A37F3F',
        stockBySize: { S: 5, M: 8, L: 6, XL: 4 },
      },
    ],
    featured: true,
    createdAt: '2026-10-04T10:00:00Z',
  },
  {
    id: 'phn-trouser-03',
    slug: 'meridian-pleated-cargo',
    name: 'Meridian Pleated Cargo Trouser',
    category: 'Apparel',
    collection: 'Genesis Manifest',
    priceNgn: 92000,
    silhouette: 'trouser',
    description:
      'Wide-tapered tailored cargo built with concealed gusset bellows, twin front knife pleats, and adjustable ankle cinch tabs.',
    formNotes:
      'Form 03 fuses tailored trouser waist architecture with utilitarian volume below the knee.',
    materialSpec: '340 GSM brushed cotton twill · Matte anodized snaps',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Forest Green',
        hex: '#123524',
        stockBySize: { S: 6, M: 9, L: 8, XL: 5 },
      },
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { S: 7, M: 10, L: 7, XL: 4 },
      },
    ],
    featured: true,
    createdAt: '2026-10-08T10:00:00Z',
  },
  {
    id: 'phn-hoodie-04',
    slug: 'signal-double-hoodie',
    name: 'Signal Double-Fleece Hoodie',
    category: 'Outerwear',
    collection: 'Signal Series',
    priceNgn: 115000,
    silhouette: 'hoodie',
    description:
      'Structured dual-lined fleece hoodie with zero-drawstring architectural hood, kangaroo welt pockets, and subtle signal orange bar-tack stitching.',
    formNotes:
      'Form 04 eliminates slack around the neckline using a self-standing three-panel hood frame.',
    materialSpec: '500 GSM brushed heavyweight French terry',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { S: 5, M: 8, L: 6, XL: 4 },
      },
      {
        name: 'Accent Teal',
        hex: '#1F6E7A',
        stockBySize: { S: 4, M: 5, L: 4, XL: 2 },
      },
    ],
    featured: false,
    createdAt: '2026-10-12T10:00:00Z',
  },
  {
    id: 'phn-boot-05',
    slug: 'sovereign-lug-boot',
    name: 'Sovereign Lug Derby Boot',
    category: 'Footwear',
    collection: 'Genesis Manifest',
    priceNgn: 210000,
    silhouette: 'boot',
    description:
      'Hand-lasted full-grain calfskin boot elevated on a sculpted dual-density lugged commando sole with gold-stamped heel counter.',
    formNotes:
      'Form 05 grounds the entire Phaneros silhouette with an exaggerated storm welt and balanced ankle collar.',
    materialSpec: 'Full-grain Italian calfskin · Goodyear storm welt · Natural rubber tread',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: [
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { '40': 2, '41': 4, '42': 5, '43': 5, '44': 3, '45': 2 },
      },
      {
        name: 'Brownish Gold',
        hex: '#A37F3F',
        stockBySize: { '40': 1, '41': 2, '42': 3, '43': 3, '44': 2, '45': 1 },
      },
    ],
    featured: true,
    createdAt: '2026-10-16T10:00:00Z',
  },
  {
    id: 'phn-cap-06',
    slug: 'emblem-six-panel-cap',
    name: 'Order Six-Panel Structured Cap',
    category: 'Accessories',
    collection: 'The Order Uniform',
    priceNgn: 34000,
    silhouette: 'cap',
    description:
      'Low-profile waxed canvas six-panel cap featuring dense metallic-gold Phi emblem embroidery and custom solid brass strap clasp.',
    formNotes:
      'Form 06 refines head proportion with a gently curved brim and stiffened front buckram crown.',
    materialSpec: 'Waxed organic twill · Solid brushed brass adjuster',
    sizes: ['OS'],
    colors: [
      {
        name: 'Forest Green',
        hex: '#123524',
        stockBySize: { OS: 16 },
      },
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { OS: 14 },
      },
    ],
    featured: false,
    createdAt: '2026-10-20T10:00:00Z',
  },
  {
    id: 'phn-tote-07',
    slug: 'manifest-architect-tote',
    name: 'Manifest Utility Architect Tote',
    category: 'Accessories',
    collection: 'Signal Series',
    priceNgn: 78000,
    silhouette: 'tote',
    description:
      'Structured everyday carryall sized for 16-inch workstations, sketchbooks, and daily transit, finished with webbed handles and internal zip vault.',
    formNotes:
      'Form 07 keeps rigid rectangular geometry even when lightly packed.',
    materialSpec: 'Ballistic recycled nylon weave · Vegetable-tanned leather trim',
    sizes: ['OS'],
    colors: [
      {
        name: 'Rich Black',
        hex: '#0E0F11',
        stockBySize: { OS: 11 },
      },
      {
        name: 'Accent Orange',
        hex: '#E05A36',
        stockBySize: { OS: 5 },
      },
    ],
    featured: false,
    createdAt: '2026-10-24T10:00:00Z',
  },
];

export const SEED_FORMS: FormBlueprint[] = [
  {
    id: 'form-01',
    code: 'FORM 01',
    name: 'Vertical Authority — The Monolith Trench',
    linkedProductId: 'phn-trench-01',
    silhouette: 'trench',
    architectureSummary:
      'Constructed around an unbroken vertical line from collar stand to mid-calf hem. Shoulder pads are sculpted thinly to project poise without stiffness.',
    constructionDetails: [
      'Concealed five-button storm placket for uninterrupted front planes',
      'Two-piece raglan-meets-tailored sleeve pitch for natural arm sweep',
      'Deep interior manifest pocket sized for field notebooks or passport',
    ],
    materialBreakdown: '100% Organic Double-Twill Cotton Gabardine (420 GSM)',
    gsmWeight: '420 GSM',
    fitProfile: 'Relaxed architectural drape · True to shoulder size',
    primaryColorHex: '#123524',
  },
  {
    id: 'form-02',
    code: 'FORM 02',
    name: 'Proportional Tension — The Phi Tee',
    linkedProductId: 'phn-tee-02',
    silhouette: 'tee',
    architectureSummary:
      'Designed as an architectural base block rather than an undershirt. Wide chest volume resolves into a clean, slightly shortened body length.',
    constructionDetails: [
      '28mm high-tension mock rib collar that resists sagging',
      '3D satin-stitch gold/tonal Phi insignia aligned on golden ratio chest grid',
      'Split side-seam vents reinforced with herringbone tape',
    ],
    materialBreakdown: '100% Combed Heavyweight Loop-Knit Cotton (310 GSM)',
    gsmWeight: '310 GSM',
    fitProfile: 'Boxy cropped proportion · Dropped shoulder seam',
    primaryColorHex: '#0E0F11',
  },
  {
    id: 'form-03',
    code: 'FORM 03',
    name: 'Kinetic Tailoring — The Meridian Cargo',
    linkedProductId: 'phn-trouser-03',
    silhouette: 'trouser',
    architectureSummary:
      'Bridges tailored suiting discipline and field utility. Side pockets sit flush against the thigh until filled, expanding via hidden pleated gussets.',
    constructionDetails: [
      'Twin inward-facing front pleats for unrestricted stride',
      'Articulated knee darts preserving clean vertical crease',
      'Convertible ankle tab transitioning between wide fall and tapered cuff',
    ],
    materialBreakdown: '100% Brushed High-Twist Cotton Twill (340 GSM)',
    gsmWeight: '340 GSM',
    fitProfile: 'Mid-rise wide taper · Adjustable waist & cuff',
    primaryColorHex: '#123524',
  },
  {
    id: 'form-04',
    code: 'FORM 04',
    name: 'Grounded Mass — The Sovereign Boot',
    linkedProductId: 'phn-boot-05',
    silhouette: 'boot',
    architectureSummary:
      'Anchors every Phaneros look from the ground up. The extended storm welt frames the upper in crisp relief while protecting against rain and abrasion.',
    constructionDetails: [
      '360-degree Goodyear storm welt construction for resole longevity',
      'Vegetable-tanned leather midsole molding to the wearer footprint',
      'Custom dual-density lug tread engineered for Lagos & global pavements',
    ],
    materialBreakdown: 'Full-Grain Calfskin Upper · Cork Footbed · Natural Rubber Outsole',
    gsmWeight: '1.8mm Hide',
    fitProfile: 'Structured anatomical last · Standard EU sizing',
    primaryColorHex: '#A37F3F',
  },
];

export const SEED_DISCOVERIES: DiscoveryArticle[] = [
  {
    id: 'disc-01',
    slug: 'the-anatomy-of-becoming-manifest',
    title: 'The Anatomy of Becoming Manifest',
    subtitle: 'Why Phaneros begins in the unseen before it ever touches fabric, sound, or commerce.',
    category: 'Concepts',
    publishedAt: '2026-10-18',
    readTime: '4 min read',
    excerpt:
      'Derived from the Greek concept of phanerōsis, every object in The Phaneros Order starts as an invisible conviction sharpened until it demands physical form.',
    body: [
      'Everything built with lasting power lived first as an unannounced idea. Before a garment is cut, before a product enters a Nigerian street or an international shipping lane, it passes through discipline, restraint, and clarity.',
      'Phaneros rejects the noise of disposable seasonal drops. Instead, we treat apparel, objects, and ventures as proof-of-existence artifacts—tangible evidence that something once hidden has stepped out into daylight.',
      'From our studio table in Lagos to collaborators across London and Accra, our standard remains singular: remove everything decorative that hides the essence, then execute the core until it commands the room.',
    ],
    relatedVenture: 'The Phaneros Order — Core Manifesto',
    relatedProductId: 'phn-trench-01',
    accentHex: '#A37F3F',
    featured: true,
  },
  {
    id: 'disc-02',
    slug: 'traffic-signal-doctrine-go',
    title: 'Red. Amber. Phanerooooo!',
    subtitle: 'How three universal light states became a cultural declaration for courage and movement.',
    category: 'Campaigns',
    publishedAt: '2026-10-25',
    readTime: '3 min read',
    excerpt:
      'Red commands pause. Amber sharpens awareness. Green releases full motion. Inside the campaign lexicon powering our debut visual language.',
    body: [
      'Most people wait indefinitely at amber—aware of their potential, alert to opportunity, yet hesitant to step forward. The Phaneros signal doctrine turns an everyday traffic cadence into an unmistakable personal cue.',
      'When we say Red says Stop, Amber says be alert, Green says Phanerooooo!, we are naming the exact threshold between hesitation and manifestation.',
      'Across our Signal Series garments, accent orange and forest green sit against obsidian black as physical reminders of that moment of commitment.',
    ],
    relatedVenture: 'Phaneros Culture & Campaigns',
    relatedProductId: 'phn-hoodie-04',
    accentHex: '#E05A36',
    featured: true,
  },
  {
    id: 'disc-03',
    slug: 'high-humidity-heavyweight-textiles',
    title: 'Engineering Breathable Heavyweight Textiles for West African Climates',
    subtitle: 'Solving the contradiction between sculptural 310+ GSM structure and tropical airflow.',
    category: 'Materials',
    publishedAt: '2026-11-02',
    readTime: '5 min read',
    excerpt:
      'Luxury streetwear often fails in humid cities because density is mistaken for suffocation. Here is how our Form 02 loop-knit solves drape without heat trap.',
    body: [
      'Heavyweight cotton carries an unmistakable visual presence—sharp shoulder lines, zero cling, and architectural permanence. Yet standard brushed fleece or tight-twist jersey becomes unbearable under Lagos sun.',
      'Working directly with partner mills, Form 02 utilizes an open-cell reverse loop construction spun from long-staple combed yarn. The outer face stays dense and matte while micro-channels on the interior pull moisture away from skin.',
      'The result is a 310 GSM garment that holds its silhouette from morning meetings through late-night studio sessions.',
    ],
    relatedVenture: 'Phaneros Forms — Textile Lab',
    relatedProductId: 'phn-tee-02',
    accentHex: '#1F6E7A',
    featured: false,
  },
  {
    id: 'disc-04',
    slug: 'beyond-garments-eight-verticals',
    title: 'Beyond Garments: The Eight-Vertical Architecture',
    subtitle: 'Why apparel is our opening flagship inside a broader commercial and creative universe.',
    category: 'Stories',
    publishedAt: '2026-11-12',
    readTime: '4 min read',
    excerpt:
      'Fashion introduces the silhouette, but The Phaneros Order is structured to originate products across food, sound, architecture, technology, and digital tools.',
    body: [
      'A clothing label speaks to what you wear; an entrepreneurial order shapes how ideas enter the world across industries. Apparel is simply the most immediate, tactile proof of our design standards.',
      'Our digital platform is architected from day one so future verticals—from curated botanical beverages and original sonic releases to architectural objects and software utilities—plug directly into the same unified identity and commerce backbone.',
      'When you collect a piece from Genesis Manifest today, you are stepping into the opening chapter of a multifunctional creative house.',
    ],
    relatedVenture: 'The Phaneros Order Ltd. Ventures',
    relatedProductId: 'phn-boot-05',
    accentHex: '#123524',
    featured: false,
  },
];
