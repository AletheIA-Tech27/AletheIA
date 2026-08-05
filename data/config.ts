import { BusinessInfo, Service, Testimonial, FAQItem, GalleryItem, Feature } from '@/types/business';

export const businessConfig: BusinessInfo = {
  name: 'AletheIA',
  tagline: 'Construimos el futuro digital con Inteligencia Artificial',
  description: 'Agencia de desarrollo web minimalista, arquitectura moderna e integración de modelos de Inteligencia Artificial de alto rendimiento.',
  logo: '/images/logo.png',
  contact: {
    email: 'hello@aletheia.com',
    phone: '+1 (555) 123-4567',
    address: {
      street: '123 Business Street',
      city: 'Business City',
      state: 'CA',
      zip: '90210',
      country: 'USA',
    },
  },
  social: [
    {
      platform: 'facebook',
      url: 'https://facebook.com/aletheia',
      icon: 'facebook',
    },
    {
      platform: 'instagram',
      url: 'https://instagram.com/aletheia',
      icon: 'instagram',
    },
    {
      platform: 'twitter',
      url: 'https://twitter.com/aletheia',
      icon: 'twitter',
    },
  ],
  hours: {
    monday: { open: '09:00', close: '18:00' },
    tuesday: { open: '09:00', close: '18:00' },
    wednesday: { open: '09:00', close: '18:00' },
    thursday: { open: '09:00', close: '18:00' },
    friday: { open: '09:00', close: '18:00' },
    saturday: { open: '10:00', close: '16:00' },
    sunday: { closed: true },
  },
};

export const services: Service[] = [
  {
    id: 'service-1',
    title: 'Desarrollo Web Next.js',
    description: 'Sitios ultra rápidos, escalables y optimizados para conversión.',
    price: '$99',
    duration: '60 min',
    icon: 'star',
  },
  {
    id: 'service-2',
    title: 'Integración de Modelos de IA',
    description: 'Chatbots, agentes autónomos y workflows inteligentes.',
    price: '$149',
    duration: '90 min',
    icon: 'star',
  },
  {
    id: 'service-3',
    title: 'Diseño Minimalista & UI/UX',
    description: 'Interfaces geométricas, limpias y orientadas a la experiencia de usuario.',
    price: '$199',
    duration: '120 min',
    icon: 'star',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Jane Doe',
    role: 'Regular Customer',
    content: 'This is a placeholder testimonial. Replace with your actual customer testimonials.',
    avatar: '/images/testimonial-1.jpg',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    name: 'John Smith',
    role: 'Regular Customer',
    content: 'Another placeholder testimonial. Replace with your actual customer testimonials.',
    avatar: '/images/testimonial-2.jpg',
    rating: 4,
  },
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What are your business hours?',
    answer: 'We are open Monday through Friday from 9 AM to 6 PM, and Saturday from 10 AM to 4 PM. We are closed on Sundays.',
  },
  {
    id: 'faq-2',
    question: 'How can I book an appointment?',
    answer: 'You can book an appointment by calling us at +1 (555) 123-4567 or by using the contact form on our website.',
  },
];

export const gallery: GalleryItem[] = [
  {
    id: 'gallery-1',
    src: '/images/gallery-1.jpg',
    alt: 'Gallery image 1',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.jpg',
    alt: 'Gallery image 2',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-3.jpg',
    alt: 'Gallery image 3',
  },
];

export const features: Feature[] = [
  {
    id: 'feature-1',
    title: 'Desarrollo Web Next.js',
    description: 'Sitios ultra rápidos, escalables y optimizados para conversión.',
    icon: 'star',
  },
  {
    id: 'feature-2',
    title: 'Integración de Modelos de IA',
    description: 'Chatbots, agentes autónomos y workflows inteligentes.',
    icon: 'star',
  },
  {
    id: 'feature-3',
    title: 'Diseño Minimalista & UI/UX',
    description: 'Interfaces geométricas, limpias y orientadas a la experiencia de usuario.',
    icon: 'star',
  },
];

export const siteConfig = {
  business: businessConfig,
  services,
  testimonials,
  faqs,
  gallery,
  features,
};
