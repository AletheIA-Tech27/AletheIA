import { BusinessInfo, Service, Testimonial, FAQItem, GalleryItem, Feature } from '@/types/business';

export const businessConfig: BusinessInfo = {
  name: 'AletheIA',
  tagline: 'Construimos el futuro digital con soluciones avanzadas',
  description: 'Agencia de desarrollo web minimalista, arquitectura moderna y automatización de procesos para escalar tu negocio.',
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
    title: 'Integración de Sistemas Inteligentes',
    description: 'Automatización de flujos de trabajo y captación de clientes.',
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
    name: 'Ana García',
    role: 'CEO, TechStart',
    content: 'AletheIA transformó nuestra presencia digital. Nuestras tasas de conversión subieron un 40% en solo 3 meses.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29339?q=80&w=100',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    name: 'Carlos Mendoza',
    role: 'Fundador, InnovateCo',
    content: 'El equipo construyó una plataforma que trabaja 24/7 captando y calificando leads automáticamente.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100',
    rating: 5,
  },
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Cuánto tiempo toma desarrollar un proyecto?',
    answer: 'El tiempo de desarrollo varía según la complejidad. Un sitio web corporativo típico toma 2-4 semanas, mientras que una aplicación web con integración de sistemas inteligentes puede tomar 6-12 semanas. Te proporcionamos un cronograma detallado en la fase de estrategia.',
  },
  {
    id: 'faq-2',
    question: '¿Qué tipo de entregables recibo?',
    answer: 'Recibes el código fuente completo, documentación técnica, credenciales de acceso y un manual de uso. También incluimos configuración de despliegue y pruebas básicas de calidad.',
  },
  {
    id: 'faq-3',
    question: '¿Ofrecen mantenimiento y soporte después del lanzamiento?',
    answer: 'Sí, ofrecemos planes de mantenimiento mensual que incluyen actualizaciones de seguridad, monitoreo de rendimiento y soporte técnico. También podemos capacitar a tu equipo para el autogestión.',
  },
];

export const gallery: GalleryItem[] = [
  {
    id: 'gallery-1',
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000',
    alt: 'Plataforma E-commerce de Alto Rendimiento',
  },
  {
    id: 'gallery-2',
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000',
    alt: 'Sistema de Atención y Captación Digital',
  },
  {
    id: 'gallery-3',
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000',
    alt: 'Panel de Analítica y Control en Tiempo Real',
  },
];

export const features: Feature[] = [
  {
    id: 'feature-1',
    title: 'Velocidad extrema',
    description: 'Optimización para carga en milisegundos y mejor posicionamiento en motores de búsqueda.',
    icon: 'star',
  },
  {
    id: 'feature-2',
    title: 'Diseño a la medida',
    description: 'Interfaces limpias, minimalistas y alineadas a la identidad de tu marca.',
    icon: 'star',
  },
  {
    id: 'feature-3',
    title: 'Automatización integrada',
    description: 'Flujos de trabajo y captación de clientes trabajando 24/7 sin intervención manual.',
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
