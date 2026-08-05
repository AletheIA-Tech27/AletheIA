import { BusinessInfo, Service, Testimonial, FAQItem, GalleryItem, Feature } from '@/types/business';

export const businessConfig: BusinessInfo = {
  name: 'AletheIA Starter',
  tagline: 'Your Business Name Here',
  description: 'A placeholder description for your business. Replace this with your actual business information.',
  logo: '/images/logo.png',
  contact: {
    email: 'hello@aletheia-starter.com',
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
      url: 'https://facebook.com/aletheia-starter',
      icon: 'facebook',
    },
    {
      platform: 'instagram',
      url: 'https://instagram.com/aletheia-starter',
      icon: 'instagram',
    },
    {
      platform: 'twitter',
      url: 'https://twitter.com/aletheia-starter',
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
    title: 'Service One',
    description: 'A brief description of service one.',
    price: '$99',
    duration: '60 min',
    icon: 'service-one',
  },
  {
    id: 'service-2',
    title: 'Service Two',
    description: 'A brief description of service two.',
    price: '$149',
    duration: '90 min',
    icon: 'service-two',
  },
  {
    id: 'service-3',
    title: 'Service Three',
    description: 'A brief description of service three.',
    price: '$199',
    duration: '120 min',
    icon: 'service-three',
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
    title: 'Feature One',
    description: 'A brief description of feature one.',
    icon: 'feature-one',
  },
  {
    id: 'feature-2',
    title: 'Feature Two',
    description: 'A brief description of feature two.',
    icon: 'feature-two',
  },
  {
    id: 'feature-3',
    title: 'Feature Three',
    description: 'A brief description of feature three.',
    icon: 'feature-three',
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
