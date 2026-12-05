import {
  DifferentiatorItem,
  FeaturedProject,
  GalleryItem,
  InteriorPhoto,
  ProcessStep,
  ServiceItem,
  TestimonialItem,
} from '../types/portfolio';

export const HERO_CORRIDOR_IMAGES: InteriorPhoto[] = [
  {
    id: 'hero-1',
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=82',
    alt: 'Luxury modern living room with cognac sofa and framed architectural art',
    category: 'Luxury Modern Living Room',
    orientation: 'landscape',
  },
  {
    id: 'hero-2',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHUyMzMzNzI2LWltYWdlLWt3eXJvN3l5LmpwZw.jpg',
    alt: 'Minimalist beige living room bathed in natural window light with indoor olive tree',
    category: 'Minimalist Beige Living Room',
    orientation: 'portrait',
  },
  {
    id: 'hero-3',
    url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2lzMTU3NjAtaW1hZ2Uta3d2d3ZwcGsuanBn.jpg',
    alt: 'Contemporary luxury bedroom suite with sculpted geometric pendant and timber accents',
    category: 'Contemporary Luxury Bedroom',
    orientation: 'landscape',
  },
  {
    id: 'hero-4',
    url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1400&q=82',
    alt: 'Premium modular kitchen featuring veined marble waterfall island and warm walnut cabinetry',
    category: 'Premium Modular Kitchen',
    orientation: 'landscape',
  },
  {
    id: 'hero-5',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc2s1ODkyLWltYWdlLWt3dnVraWFoLmpwZw.jpg',
    alt: 'Luxury dining room with live-edge solid timber table and warm brass lighting',
    category: 'Luxury Dining Area',
    orientation: 'landscape',
  },
  {
    id: 'hero-6',
    url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=82',
    alt: 'Modern architectural villa interior with board-formed concrete dining zone and timber slats',
    category: 'Modern Villa Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-7',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMzc0NDc3LWltYWdlLWt3dnh6dHM3LWt3dnlueHV1LmpwZw.jpg',
    alt: 'Double-height living room framed by full-height woodland glazing and sculptural lighting',
    category: 'Double-Height Living Room',
    orientation: 'landscape',
  },
  {
    id: 'hero-8',
    url: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1100&q=82',
    alt: 'Premium architectural bathroom with freestanding sculptural soaking tub and slate stonework',
    category: 'Premium Bathroom Interior',
    orientation: 'portrait',
  },
  {
    id: 'hero-9',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvcHg5NDUzOTMtaW1hZ2Uta3d2dXI4YjYuanBn.jpg',
    alt: 'Warm wooden interior sanctuary featuring recessed cove lighting and custom oak joinery',
    category: 'Warm Wooden Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-10',
    url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3Vwd2s2MTg0NjIwMi13aWtpbWVkaWEtaW1hZ2Uta293Yzh4ZGguanBn.jpg',
    alt: 'Contemporary office studio interior with clean architectural lines and expansive daylighting',
    category: 'Contemporary Office Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-11',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTA3NDMxMDcwNC1pbWFnZS1reWJlbW5vbC5qcGc.jpg',
    alt: 'Luxury urban apartment living and dining space with dark oak flooring and city vistas',
    category: 'Luxury Apartment Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-12',
    url: 'https://pd.w.org/2026/06/1486a1d4cffd6e7a9.22524549-1536x2048.jpg',
    alt: 'Modern entrance and foyer design featuring sweeping timber staircase and glass curtain wall',
    category: 'Modern Entrance & Foyer',
    orientation: 'portrait',
  },
  {
    id: 'hero-13',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTUxMDA3MzUwOS1pbWFnZS1reWNqdXlvbS5qcGc.jpg',
    alt: 'Premium penthouse indoor-outdoor sky lounge with stone hearth overlooking city skyline',
    category: 'Premium Penthouse Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-14',
    url: 'https://pd.w.org/2026/10/266ad25674a1ed09.30381414-2048x1536.jpg',
    alt: 'Contemporary lounge interior with warm terracotta seating and sunlit arched portals',
    category: 'Contemporary Lounge Interior',
    orientation: 'landscape',
  },
  {
    id: 'hero-15',
    url: 'https://images.unsplash.com/photo-1560185009-dddeb820c7b7?auto=format&fit=crop&w=1400&q=82',
    alt: 'Vaulted timber ceiling great room with brick hearth and natural woven lounge chairs',
    category: 'Architectural Great Room',
    orientation: 'landscape',
  },
  {
    id: 'hero-16',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHUyMzM1NDY2LWltYWdlLWt3dnk3Y2M2LmpwZw.jpg',
    alt: 'Minimalist daylight living space with low-profile charcoal sofa and sheer drapery',
    category: 'Minimalist Living Studio',
    orientation: 'landscape',
  },
];

export const GALLERY_WALL_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHUyMzM0ODE4LWltYWdlLWt3eXJteml4LmpwZw.jpg',
    alt: 'Sunlit luxury living room with soft ivory upholstery and floor-to-ceiling greenery views',
    category: 'Luxury Living Room',
    projectName: 'The Ivory Residence',
    locationLabel: 'Demo Living Salon',
    orientation: 'landscape',
    spanClass: 'hero-wide',
    parallaxSpeed: -0.45,
  },
  {
    id: 'gal-2',
    url: 'https://pd.w.org/2026/08/8486a910f1c63b7e7.08377531-1536x2048.jpg',
    alt: 'Warm wooden architectural gallery ceiling paired with double-height limestone and glass',
    category: 'Wooden Interior Design',
    projectName: 'The Oakwood Apartment',
    locationLabel: 'Demo Gallery Study',
    orientation: 'portrait',
    spanClass: 'tall-portrait',
    parallaxSpeed: 0.75,
  },
  {
    id: 'gal-3',
    url: 'https://pd.w.org/2025/12/48693d120e347752.08481427-1536x2048.jpg',
    alt: 'Contemporary boutique lounge with backlit architectural joinery and tall window light',
    category: 'Contemporary Lounge',
    projectName: 'The Urban Retreat',
    locationLabel: 'Demo Lounge Study',
    orientation: 'portrait',
    spanClass: 'medium-card',
    parallaxSpeed: 0.45,
  },
  {
    id: 'gal-4',
    url: 'https://pd.w.org/2026/05/1306a0c428c67b413.75393167-2048x1542.jpg',
    alt: 'Double-height modern villa lounge featuring a curved oak stair and sculpted plaster wall',
    category: 'Double Height Living Room',
    projectName: 'The Serenity Villa',
    locationLabel: 'Demo Atrium Study',
    orientation: 'landscape',
    spanClass: 'hero-wide',
    parallaxSpeed: -0.5,
  },
  {
    id: 'gal-5',
    url: 'https://pd.w.org/2025/10/63568e8f5221ceaf8.40878396-1536x2048.jpeg',
    alt: 'Sculptural sweeping timber staircase rising through a sunlit plaster foyer',
    category: 'Contemporary Foyer',
    projectName: 'The Modern Haven',
    locationLabel: 'Demo Entry Foyer',
    orientation: 'portrait',
    spanClass: 'small-accent',
    parallaxSpeed: 0.85,
  },
  {
    id: 'gal-6',
    url: 'https://pd.w.org/2025/09/20168d27d0ec69f80.03427477-1536x2048.jpg',
    alt: 'Renovated minimalist interior staircase crafted from smooth oak treads and brushed steel',
    category: 'Modern Home Renovation',
    projectName: 'The Minimalist Residence',
    locationLabel: 'Demo Stair Transformation',
    orientation: 'portrait',
    spanClass: 'tall-portrait',
    parallaxSpeed: 0.6,
  },
  {
    id: 'gal-7',
    url: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1400&q=82',
    alt: 'Bright premium modular kitchen with marble peninsula and open pendant illumination',
    category: 'Premium Modular Kitchen',
    projectName: 'The Ivory Residence',
    locationLabel: 'Demo Culinary Studio',
    orientation: 'landscape',
    spanClass: 'medium-card',
    parallaxSpeed: -0.35,
  },
  {
    id: 'gal-8',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTY3MDM4MTUwNi1pbWFnZS1reWJlbjl4bi5qcGc.jpg',
    alt: 'Luxury marble and mosaic spa bathroom vista opening onto warm suite',
    category: 'Luxury Bathroom',
    projectName: 'The Luxe Penthouse',
    locationLabel: 'Demo Spa Sanctuary',
    orientation: 'portrait',
    spanClass: 'medium-card',
    parallaxSpeed: 0.5,
  },
  {
    id: 'gal-9',
    url: 'https://pd.w.org/2024/11/58667337621143c02.37658637-1536x2048.jpg',
    alt: 'Geometric architectural apartment stairwell spiraling vertically in soft neutral tones',
    category: 'Modern Minimalist Apartment',
    projectName: 'The Golden Horizon',
    locationLabel: 'Demo Spatial Core',
    orientation: 'portrait',
    spanClass: 'small-accent',
    parallaxSpeed: 0.7,
  },
  {
    id: 'gal-10',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTY3MDY2MjI3Ni1pbWFnZS1reWJlbXM2Yy5qcGc.jpg',
    alt: 'Luxury penthouse dining salon featuring round timber table and forged ring chandelier',
    category: 'Luxury Dining Area',
    projectName: 'The Luxe Penthouse',
    locationLabel: 'Demo Dining Pavilion',
    orientation: 'landscape',
    spanClass: 'hero-wide',
    parallaxSpeed: -0.45,
  },
  {
    id: 'gal-11',
    url: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1400&q=82',
    alt: 'Contemporary primary bedroom with oak bench, crisp linen bedding, and curated wall frames',
    category: 'Contemporary Bedroom',
    projectName: 'The Modern Haven',
    locationLabel: 'Demo Primary Suite',
    orientation: 'landscape',
    spanClass: 'small-accent',
    parallaxSpeed: 0.4,
  },
  {
    id: 'gal-12',
    url: 'https://pd.w.org/2026/11/3646b01489d067d64.90441498-2048x1365.jpg',
    alt: 'Spacious modern villa dining interior with floating timber-lit stair and marble floor',
    category: 'Modern Villa Interior',
    projectName: 'The Serenity Villa',
    locationLabel: 'Demo Villa Hall',
    orientation: 'landscape',
    spanClass: 'medium-card',
    parallaxSpeed: -0.3,
  },
  {
    id: 'gal-13',
    url: 'https://pd.w.org/2025/08/24689419ca27ae60.96086215-2048x1536.jpg',
    alt: 'Minimalist luxury bedroom suite with warm timber platform and recessed architectural cove lighting',
    category: 'Minimalist Bedroom',
    projectName: 'The Minimalist Residence',
    locationLabel: 'Demo Quiet Suite',
    orientation: 'landscape',
    spanClass: 'medium-card',
    parallaxSpeed: 0.55,
  },
  {
    id: 'gal-14',
    url: 'https://pd.w.org/2026/02/48069a12ce6029ff8.98407610-2048x1365.jpg',
    alt: 'Contemporary biophilic office lounge with vertical planted wall and floating stair',
    category: 'Modern Office Interior',
    projectName: 'The Urban Retreat',
    locationLabel: 'Demo Studio Atelier',
    orientation: 'landscape',
    spanClass: 'medium-card',
    parallaxSpeed: 0.25,
  },
  {
    id: 'gal-15',
    url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMDY3MjM3LWltYWdlLWt3dnk0NHJsLmpwZw.jpg',
    alt: 'Sun-drenched luxury penthouse living area with bespoke walnut wall paneling and panoramic windows',
    category: 'Luxury Penthouse',
    projectName: 'The Golden Horizon',
    locationLabel: 'Demo Sky Residence',
    orientation: 'landscape',
    spanClass: 'hero-wide',
    parallaxSpeed: -0.4,
  },
  {
    id: 'gal-16',
    url: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2ZsMTk2OTY4ODIwODUtaW1hZ2Uta3liZW5maWguanBn.jpg',
    alt: 'Premium city apartment living room with bespoke built-in cabinetry and corner glazing',
    category: 'Premium Apartment Design',
    projectName: 'The Oakwood Apartment',
    locationLabel: 'Demo Corner Salon',
    orientation: 'landscape',
    spanClass: 'medium-card',
    parallaxSpeed: 0.35,
  },
];

export const ABOUT_IMAGE: InteriorPhoto = {
  id: 'about-studio-space',
  url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=82',
  alt: 'Architectural luxury living pavilion crafted with warm timber mullions, soft plaster walls, and bespoke stone tables',
  category: 'Studio Philosophy',
  orientation: 'landscape',
};

export const WHY_CHOOSE_IMAGE: InteriorPhoto = {
  id: 'why-choose-space',
  url: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1100&q=82',
  alt: 'Serene minimalist ivory dining and reading corner framed by sheer linen drapery and sculptural floor lamp',
  category: 'Personalized Detail',
  orientation: 'portrait',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Interior Design',
    description: 'Personalized interiors that balance beauty, functionality, and comfort.',
    deliverables: [
      'Spatial flow & bespoke layout choreography',
      'Custom joinery, stone, and upholstery curation',
      'Layered architectural & ambient lighting plans',
    ],
  },
  {
    number: '02',
    title: 'Architecture & Planning',
    description: 'Purposeful architectural concepts shaped around modern lifestyles.',
    deliverables: [
      'Volumetric massing & daylight orientation',
      'Structural envelope & circulation clarity',
      'Seamless indoor-to-outdoor threshold design',
    ],
  },
  {
    number: '03',
    title: 'Space Styling & Decor',
    description: 'Carefully curated materials, furniture, lighting, and finishing details.',
    deliverables: [
      'Bespoke furniture & sculptural object sourcing',
      'Tactile textiles, rugs, and wall finishes',
      'Museum-grade art placement & final styling',
    ],
  },
  {
    number: '04',
    title: 'Renovation & Transformation',
    description: 'Reimagining existing spaces into refined and functional environments.',
    deliverables: [
      'Full architectural gut-remodel concepts',
      'Heritage restoration & modern insertions',
      'Material upgrades with cohesive spatial calm',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'ivory-residence',
    title: 'The Ivory Residence',
    category: 'Minimalist Residential Interior • Demo Study',
    shortDescription:
      'A serene composition of lime-washed walls, tactile saddle leather, and warm architectural daylight crafted for quiet living.',
    fullNarrative:
      'Conceived as an illustrative study in calm minimalism, The Ivory Residence strips away visual noise in favor of tactile honesty. Soft ivory mineral plaster absorbs afternoon light while warm cognac seating and understated timber silhouettes anchor the main living salon.',
    area: '3,400 sq ft Urban Residence (Demo Concept)',
    scope: 'Interior Architecture, Custom Furniture & Lighting',
    materials: ['Warm Lime Plaster', 'Saddle Leather', 'Honed Travertine', 'Brushed Brass'],
    imageUrl:
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1400&q=82',
    imageAlt: 'Warm camel leather sofa set against soft ivory architectural plaster wall',
  },
  {
    id: 'urban-retreat',
    title: 'The Urban Retreat',
    category: 'Penthouse Sanctuary & Spa • Demo Study',
    shortDescription:
      'Panoramic skyline views framed by dark architectural millwork, honed stonework, and tranquil spa-inspired proportions.',
    fullNarrative:
      'Designed as an elevated sky sanctuary above the city pulse, The Urban Retreat pairs expansive floor-to-ceiling glazing with intimate charcoal joinery and a sculpted freestanding soaking suite that transforms daily routines into restorative rituals.',
    area: '4,100 sq ft Penthouse Suite (Demo Concept)',
    scope: 'Full Interior Architecture & Wellness Suite Design',
    materials: ['Smoked Walnut', 'Honed Basalt', 'Porcelain Stoneware', 'Bronze Hardware'],
    imageUrl:
      'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmwxOTUwODU5MjIxMC1pbWFnZS1reWJlbjczbS5qcGc.jpg',
    imageAlt: 'Luxury penthouse bath suite with panoramic skyline windows and freestanding soaking tub',
  },
  {
    id: 'oakwood-residence',
    title: 'The Oakwood Residence',
    category: 'Double-Height Timber Loft • Demo Study',
    shortDescription:
      'Soaring architectural timber trusses and natural wide-plank oak unify an expressive, multi-level residential volume.',
    fullNarrative:
      'Celebrating structural warmth and vertical openness, The Oakwood Residence uses an elevated mezzanine vista to orchestrate sightlines across the double-height living hearth, pairing aged oak flooring with soft linen upholstery.',
    area: '4,850 sq ft Loft Villa (Demo Concept)',
    scope: 'Architecture, Mezzanine Spatial Planning & Decor',
    materials: ['Reclaimed White Oak', 'Belgian Linen', 'Darkened Steel', 'Textured Wool'],
    imageUrl:
      'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTExL2ZsNDg5OTEzNTQ2NTMtaW1hZ2UuanBn.jpg',
    imageAlt: 'Double-height timber loft living room viewed from warm oak mezzanine balcony',
  },
  {
    id: 'serenity-villa',
    title: 'The Serenity Villa',
    category: 'Private Villa Suite • Demo Study',
    shortDescription:
      'Warm teak-clad walls, architectural sconce rhythm, and seamless garden terrace thresholds evoke effortless stillness.',
    fullNarrative:
      'Rooted in tropical-modernist warmth, The Serenity Villa wraps the primary suite in rich horizontal timber paneling punctuated by soft architectural sconces, opening directly onto natural foliage and coastal breezes.',
    area: '5,600 sq ft Private Villa (Demo Concept)',
    scope: 'Architectural Concept, Millwork & Full Styling',
    materials: ['Natural Teak', 'Raw Silk Linen', 'Patinated Bronze', 'Sandstone'],
    imageUrl: 'https://pd.w.org/2022/01/13561ef8ece23dce4.91554303-2048x1536.jpg',
    imageAlt: 'Luxury teak-paneled villa bedroom suite opening onto sunlit garden terrace',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: "Understand the client's vision, lifestyle, requirements, and preferences.",
  },
  {
    number: '02',
    title: 'CONCEPTUALIZE',
    description: 'Develop design concepts, moodboards, and spatial ideas.',
  },
  {
    number: '03',
    title: 'DESIGN & REFINE',
    description: 'Refine layouts, materials, lighting, and design details.',
  },
  {
    number: '04',
    title: 'TRANSFORM',
    description: 'Bring the final design vision to life.',
  },
];

export const WHY_CHOOSE_PILLARS: DifferentiatorItem[] = [
  {
    index: '01',
    title: 'Thoughtful Space Planning',
    description:
      'Every square foot is choreographed around natural movement, sightlines, acoustics, and effortless daily functionality.',
  },
  {
    index: '02',
    title: 'Timeless Design Language',
    description:
      'We favor honest materials and balanced architectural proportion over fleeting trends, crafting spaces that age with quiet grace.',
  },
  {
    index: '03',
    title: 'Attention to Every Detail',
    description:
      'From shadow-gap joinery and stone veining alignment to warm evening light temperatures, precision shapes how a room feels.',
  },
  {
    index: '04',
    title: 'Personalized Design Approach',
    description:
      'Each commission begins with deep listening so the finished architecture reflects the individuality of the people inside it.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-quote-1',
    quote:
      'Every threshold feels calm and intentional. Morning light across the travertine and warm oak completely transformed how we experience our home.',
    author: 'Sample Client Perspective — Residential Villa',
    context: 'Illustrative Demo Testimonial • The Ivory Residence Concept',
  },
  {
    id: 'demo-quote-2',
    quote:
      'From initial spatial zoning to the final linen textures and ambient lighting, the studio brought clarity, restraint, and unmistakable craft to every room.',
    author: 'Sample Client Perspective — Penthouse Suite',
    context: 'Illustrative Demo Testimonial • The Urban Retreat Concept',
  },
  {
    id: 'demo-quote-3',
    quote:
      'They listened deeply to how our family actually lives and turned a fragmented floor plan into a serene, deeply personal sanctuary.',
    author: 'Sample Client Perspective — Heritage Loft',
    context: 'Illustrative Demo Testimonial • The Oakwood Residence Concept',
  },
];
