import look02 from '../assets/images/look-02.jpg';
import look07 from '../assets/images/look-07.jpg';
import look05 from '../assets/images/look-05.jpg';
import look01 from '../assets/images/look-01.jpg';
import look12 from '../assets/images/look-12.jpg';
import look09 from '../assets/images/look-09.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  enquiryServiceValue: string;
  enquiryOccasionValue: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    tag: 'Illustrative Category',
    description:
      'Bespoke wedding-day artistry focused on breathable, skin-like radiance that honours your features and lasts through every ceremony.',
    image: look02,
    alt: 'Illustrative bridal makeup portrait with traditional Indian kundan jewellery',
    enquiryServiceValue: 'Complete bridal look',
    enquiryOccasionValue: 'Wedding',
  },
  {
    id: 'engagement-makeup',
    title: 'Engagement Makeup',
    tag: 'Illustrative Category',
    description:
      'Luminous, camera-ready soft glam tailored to your engagement ensemble, ring-ceremony lighting, and personal comfort.',
    image: look07,
    alt: 'Illustrative engagement makeup look with soft winged liner and embroidered dupatta',
    enquiryServiceValue: 'Makeup and Hairstyling',
    enquiryOccasionValue: 'Engagement',
  },
  {
    id: 'reception-makeup',
    title: 'Reception Makeup',
    tag: 'Illustrative Category',
    description:
      'Refined evening glamour with sculpted dimension, velvet lips, or modern smokey eyes designed for candlelit and flash photography.',
    image: look05,
    alt: 'Illustrative reception makeup look with smokey kohl eyes and emerald jewellery',
    enquiryServiceValue: 'Makeup and Hairstyling',
    enquiryOccasionValue: 'Reception',
  },
  {
    id: 'party-makeup',
    title: 'Party Makeup',
    tag: 'Illustrative Category',
    description:
      'Polished, effortless looks for sangeet nights, family celebrations, and bridal party guests seeking timeless elegance.',
    image: look01,
    alt: 'Illustrative party and sangeet makeup look with luminous skin',
    enquiryServiceValue: 'Makeup',
    enquiryOccasionValue: 'Sangeet',
  },
  {
    id: 'hairstyling',
    title: 'Hairstyling',
    tag: 'Illustrative Category',
    description:
      'From structured bridal buns and fresh floral gajra braids to soft romantic waves, crafted to support veils and heirloom jewellery.',
    image: look12,
    alt: 'Illustrative Indian bridal hairstyling with fresh rose and jasmine floral braid',
    enquiryServiceValue: 'Hairstyling',
    enquiryOccasionValue: 'Wedding',
  },
  {
    id: 'draping',
    title: 'Saree & Dupatta Draping',
    tag: 'Illustrative Category',
    description:
      'Precision pleating and graceful double-dupatta pinning so your silhouette stays poised, comfortable, and photograph-ready.',
    image: look09,
    alt: 'Illustrative silk saree and dupatta draping at a heritage venue',
    enquiryServiceValue: 'Draping',
    enquiryOccasionValue: 'Wedding',
  },
];
