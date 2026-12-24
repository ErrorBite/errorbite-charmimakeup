export interface ExperienceStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRIDAL_EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    step: '01',
    title: 'Discover Your Look',
    description:
      'Explore editorial bridal references—from timeless heritage finishes to luminous soft glam—to identify what feels most like you.',
  },
  {
    step: '02',
    title: 'Discuss Your Vision',
    description:
      'Share your occasion, outfit tones, jewellery, and lighting setting through a personal enquiry so every detail is considered.',
  },
  {
    step: '03',
    title: 'Prepare for Your Day',
    description:
      'Align on timelines, hairstyling, and draping coordination ahead of your celebration for a calm, unhurried getting-ready morning.',
  },
  {
    step: '04',
    title: 'Feel Beautiful and Confident',
    description:
      'Step into your ceremony with breathable, skin-like artistry designed to photograph gracefully and feel effortless all day.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'styles',
    question: 'What makeup styles can I enquire about?',
    answer:
      'You can enquire about Traditional Bridal, Modern Bridal, Soft Glam, Royal Glam, Reception, Engagement, and Natural skin-focused looks. Your preferred aesthetic can be selected in the enquiry builder or discussed directly during consultation.',
  },
  {
    id: 'enquiries',
    question: 'How do bridal enquiries work?',
    answer:
      'Use the interactive Bridal Enquiry Builder on this page to outline your occasion, preferred style, event date, required services, and city. You can copy the formatted message or reach out via Instagram to check availability and packages directly.',
  },
  {
    id: 'hairstyling',
    question: 'Are hairstyling and saree or dupatta draping included?',
    answer:
      'Hairstyling and saree or dupatta draping are featured as illustrative service categories and can be selected alongside makeup in your enquiry. Exact inclusions and coordination details are confirmed directly upon enquiry.',
  },
  {
    id: 'trials',
    question: 'Are bridal makeup trials available?',
    answer:
      'Trial availability and scheduling vary by season and booking calendar. Please mention your interest in a pre-wedding consultation or trial when sending your enquiry so options can be shared directly.',
  },
  {
    id: 'travel',
    question: 'Is travel outside Ahmedabad available for destination weddings?',
    answer:
      'Outstation and destination wedding enquiries can be submitted by specifying your event city in Step 5 of the enquiry builder. Travel logistics and availability are confirmed directly based on your event dates.',
  },
  {
    id: 'availability',
    question: 'Does submitting the enquiry builder reserve my wedding date?',
    answer:
      'No. This website is a concept demo and does not store data or check live calendar availability. Date availability and booking confirmation are handled directly after you share your enquiry.',
  },
];
