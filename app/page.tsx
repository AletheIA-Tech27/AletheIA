'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/config';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import CTASection from '@/components/sections/CTASection';
import Modal from '@/components/ui/Modal';

export default function Home() {
  const { business, features } = siteConfig;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Features', href: '#features' },
    { label: 'Contact', href: '#contact' },
  ] as const;

  return (
    <>
      <Header
        businessName={business.name}
        logo={business.logo}
        navigation={[...navigation]}
        contactInfo={{
          phone: business.contact.phone,
          email: business.contact.email,
        }}
      />

      <main>
        <Hero
          title="AletheIA Starter"
          subtitle="Agnostic Web Starter Kit"
          description="A modern, business-agnostic starter template built with Next.js, TypeScript, and Tailwind CSS. Perfect for rapid prototyping and production-ready web applications."
          primaryCta={{
            label: 'Iniciar proyecto',
            href: '#contact',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'Learn More',
            href: '#features',
            variant: 'outline',
          }}
          alignment="center"
          onPrimaryCtaClick={() => setIsModalOpen(true)}
        />

        <Features
          title="What We Offer"
          subtitle="Our Services"
          features={features}
          layout="grid"
          columns={3}
        />

        <CTASection
          title="Ready to Build Something Amazing?"
          description="Let's collaborate on your next project. Whether you need a custom web application, AI integration, or a minimalist design system, we're here to help."
          primaryCta={{
            label: 'Contact Us',
            href: '#contact',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'View Services',
            href: '#services',
            variant: 'outline',
          }}
          background="primary"
          onPrimaryCtaClick={() => setIsModalOpen(true)}
        />
      </main>

      <Footer
        businessName={business.name}
        contact={{
          email: business.contact.email,
          phone: business.contact.phone,
          address: `${business.contact.address.street}, ${business.contact.address.city}, ${business.contact.address.state} ${business.contact.address.zip}`,
        }}
        socialLinks={business.social}
        navigation={[...navigation]}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Start Your Project"
        description="Tell us about your project and we'll get back to you within 24 hours."
      />
    </>
  );
}
