import look01 from '../assets/images/look-01.jpg';
import look02 from '../assets/images/look-02.jpg';
import look03 from '../assets/images/look-03.jpg';
import look04 from '../assets/images/look-04.jpg';
import look05 from '../assets/images/look-05.jpg';
import look06 from '../assets/images/look-06.jpg';
import look07 from '../assets/images/look-07.jpg';
import look08 from '../assets/images/look-08.jpg';
import look09 from '../assets/images/look-09.jpg';
import look10 from '../assets/images/look-10.jpg';
import look11 from '../assets/images/look-11.jpg';
import look12 from '../assets/images/look-12.jpg';
import look13 from '../assets/images/look-13.jpg';
import look14 from '../assets/images/look-14.jpg';

export const LOOKBOOK_CATEGORIES = [
  'All Looks',
  'Traditional Bridal',
  'Modern Bridal',
  'Soft Glam',
  'Reception Looks',
  'Engagement Looks',
  'Natural Makeup',
] as const;

export type LookbookCategory = (typeof LOOKBOOK_CATEGORIES)[number];

export interface LookbookItem {
  id: string;
  title: string;
  category: Exclude<LookbookCategory, 'All Looks'>;
  image: string;
  alt: string;
  finishNote: string;
  stylingNote: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-01',
    title: 'Rosewater Veil & Polki',
    category: 'Soft Glam',
    image: look01,
    alt: 'Illustrative Indian bride in a sheer rose dupatta with soft luminous skin and kundan necklace',
    finishNote: 'Dewy satin skin with diffused rose-bronze lids',
    stylingNote: 'Sheer organza veil & heritage gold choker',
  },
  {
    id: 'look-02',
    title: 'Sindoor & Kundan Radiance',
    category: 'Traditional Bridal',
    image: look02,
    alt: 'Illustrative traditional Indian bride with kundan maang tikka, nath, and crimson embroidered lehenga',
    finishNote: 'Classic kohl definition & warm velvet lip',
    stylingNote: 'Crimson zari lehenga & layered kundan',
  },
  {
    id: 'look-03',
    title: 'Golden Hour Heritage',
    category: 'Traditional Bridal',
    image: look03,
    alt: 'Illustrative Indian bride in profile wearing gold-bordered veil and fresh jasmine floral garland',
    finishNote: 'Warm sunlit complexion with subtle gold highlight',
    stylingNote: 'Champagne tissue dupatta & fresh mogra',
  },
  {
    id: 'look-04',
    title: 'The Artisanal Nath',
    category: 'Traditional Bridal',
    image: look04,
    alt: 'Illustrative close-up of Indian bridal eye makeup, pearl-detailed nath, and intricate bindi work',
    finishNote: 'Fine-lined kohl eyes & soft matte base',
    stylingNote: 'Delicate pearl nath & traditional bindi',
  },
  {
    id: 'look-05',
    title: 'Emerald & Smokey Kohl',
    category: 'Reception Looks',
    image: look05,
    alt: 'Illustrative Indian bride in deep emerald kundan jewellery with sculpted smokey eye makeup',
    finishNote: 'Evening smokey eye & contoured satin finish',
    stylingNote: 'Emerald polki choker & maang tikka',
  },
  {
    id: 'look-06',
    title: 'Luminous Ivory Glow',
    category: 'Natural Makeup',
    image: look06,
    alt: 'Illustrative Indian bride smiling with natural skin texture, rose-tinted lips, and gold jewellery',
    finishNote: 'Breathable skin-like base & soft rose flush',
    stylingNote: 'Lightweight veil & heirloom gold filigree',
  },
  {
    id: 'look-07',
    title: 'Dusk & Zardozi',
    category: 'Engagement Looks',
    image: look07,
    alt: 'Illustrative side profile of bride under magenta zardozi dupatta with subtle winged liner',
    finishNote: 'Velvet berry lip & clean winged liner',
    stylingNote: 'Hand-embroidered zardozi dupatta',
  },
  {
    id: 'look-08',
    title: 'Crimson Sheer Reverie',
    category: 'Modern Bridal',
    image: look08,
    alt: 'Illustrative modern Indian bride framed by a translucent crimson and gold veil in natural light',
    finishNote: 'Minimalist warm-toned eye & natural brow',
    stylingNote: 'Translucent crimson veil & delicate gold',
  },
  {
    id: 'look-09',
    title: 'Temple Courtyard Drape',
    category: 'Modern Bridal',
    image: look09,
    alt: 'Illustrative bride standing at a heritage stone temple in a classic draped crimson saree',
    finishNote: 'Editorial sun-lit glow & understated lip',
    stylingNote: 'Architectural silk saree drape',
  },
  {
    id: 'look-10',
    title: 'Chooda & Candlelight',
    category: 'Traditional Bridal',
    image: look10,
    alt: 'Illustrative bridal hands adorned with traditional red chooda bangles, kaleere, and mehendi',
    finishNote: 'Warm ceremony palette & timeless details',
    stylingNote: 'Traditional chooda, kaleere & zari',
  },
  {
    id: 'look-11',
    title: 'Sculpted Braid & Berry',
    category: 'Reception Looks',
    image: look11,
    alt: 'Illustrative reception look with textured braided updo, maang tikka, and statement lip',
    finishNote: 'High-definition evening glam & sculpted cheeks',
    stylingNote: 'Textured braided updo & statement tikka',
  },
  {
    id: 'look-12',
    title: 'Gajra & Jasmine Braid',
    category: 'Engagement Looks',
    image: look12,
    alt: 'Illustrative rear view of traditional Indian bridal braid adorned with red roses and jasmine flowers',
    finishNote: 'Paired with soft peach-gold engagement glam',
    stylingNote: 'Fresh floral paranda & silk blouse',
  },
  {
    id: 'look-13',
    title: 'Haldi Morning Dew',
    category: 'Natural Makeup',
    image: look13,
    alt: 'Illustrative warm golden-hour detail of mehendi-adorned hands over marigold and yellow silk',
    finishNote: 'Weightless tinted glow for daytime rituals',
    stylingNote: 'Sunlit yellow silk & fresh marigolds',
  },
  {
    id: 'look-14',
    title: 'Sangeet Emerald & Silk',
    category: 'Soft Glam',
    image: look14,
    alt: 'Illustrative bridal mehendi detail framed against rich emerald and antique gold silk',
    finishNote: 'Champagne shimmer lids & radiant skin',
    stylingNote: 'Emerald glass bangles & silk weave',
  },
];
