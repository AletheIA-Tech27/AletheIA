// Business Information
export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  logo?: string;
  contact: ContactInfo;
  social: SocialLink[];
  hours?: BusinessHours;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'youtube' | 'tiktok';
  url: string;
  icon: string;
}

export interface BusinessHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  open?: string;
  close?: string;
  closed?: boolean;
}

// Services
export interface Service {
  id: string;
  title: string;
  description: string;
  price: number | string;
  duration?: string;
  icon?: string;
  image?: string;
  category?: string;
}

// Testimonials
export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  avatar?: string;
  rating?: number;
}

// FAQ
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// Gallery
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

// Features
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

// Contact Form
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  service?: string;
}