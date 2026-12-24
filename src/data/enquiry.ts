import look02 from '../assets/images/look-02.jpg';
import look01 from '../assets/images/look-01.jpg';
import look06 from '../assets/images/look-06.jpg';
import look05 from '../assets/images/look-05.jpg';
import look08 from '../assets/images/look-08.jpg';

export const OCCASIONS = [
  'Wedding',
  'Engagement',
  'Reception',
  'Sangeet',
  'Other occasion',
] as const;

export interface StyleOption {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const MAKEUP_STYLES: StyleOption[] = [
  {
    id: 'traditional',
    label: 'Traditional Bridal',
    subtitle: 'Classic kohl, warm gold & heritage poise',
    image: look02,
    alt: 'Traditional Bridal reference portrait',
  },
  {
    id: 'soft-glam',
    label: 'Soft Glam',
    subtitle: 'Diffused rose-bronze & luminous skin',
    image: look01,
    alt: 'Soft Glam reference portrait',
  },
  {
    id: 'natural-minimal',
    label: 'Natural and Minimal',
    subtitle: 'Breathable, skin-like & effortless',
    image: look06,
    alt: 'Natural and Minimal reference portrait',
  },
  {
    id: 'royal-glam',
    label: 'Royal Glam',
    subtitle: 'Sculpted evening eyes & regal finish',
    image: look05,
    alt: 'Royal Glam reference portrait',
  },
  {
    id: 'open',
    label: 'Open to suggestions',
    subtitle: 'Curated together based on your outfit',
    image: look08,
    alt: 'Open to suggestions reference portrait',
  },
];

export const SERVICE_REQUIREMENTS = [
  'Makeup',
  'Hairstyling',
  'Draping',
  'Complete bridal look',
] as const;
