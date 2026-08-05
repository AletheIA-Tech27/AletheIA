import { ReactNode } from 'react';
import { Service, Testimonial, FAQItem, GalleryItem, Feature, ContactInfo, SocialLink } from './business';

// UI Components
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password';
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export interface CardProps {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline';
  children: ReactNode;
  className?: string;
  color?: 'default' | 'primary' | 'secondary' | 'muted';
}

export interface BadgeProps {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  children: ReactNode;
  className?: string;
}

export interface IconProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Layout Components
export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}

export interface HeaderProps {
  businessName: string;
  logo?: string;
  navigation: NavigationItem[];
  contactInfo?: {
    phone?: string;
    email?: string;
  };
}

export interface FooterProps {
  businessName: string;
  contact: {
    email?: string;
    phone?: string;
    address?: string;
  };
  socialLinks?: SocialLink[];
  navigation?: NavigationItem[];
  copyright?: string;
}

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full';
}

export interface SectionProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'white' | 'gray' | 'primary' | 'secondary';
  id?: string;
}

// Section Components
export interface CTACallToAction {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: CTACallToAction;
  secondaryCta?: CTACallToAction;
  backgroundImage?: string;
  backgroundVideo?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface ServicesProps {
  title?: string;
  subtitle?: string;
  services: Service[];
  columns?: 1 | 2 | 3 | 4;
  showPrice?: boolean;
}

export interface GalleryProps {
  title?: string;
  subtitle?: string;
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
  layout?: 'grid' | 'masonry';
}

export interface FAQProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
  variant?: 'accordion' | 'list';
}

export interface TestimonialsProps {
  title?: string;
  subtitle?: string;
  testimonials: Testimonial[];
  variant?: 'carousel' | 'grid';
  showRating?: boolean;
}

export interface ContactProps {
  title?: string;
  subtitle?: string;
  contactInfo: ContactInfo;
  form?: boolean;
}

export interface CTAProps {
  title: string;
  description?: string;
  primaryCta: CTACallToAction;
  secondaryCta?: CTACallToAction;
  background?: 'white' | 'gray' | 'primary' | 'secondary';
}

export interface FeaturesProps {
  title?: string;
  subtitle?: string;
  features: Feature[];
  layout?: 'list' | 'grid';
  columns?: 2 | 3 | 4;
}