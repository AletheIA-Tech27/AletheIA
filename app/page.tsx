'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/config';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Process from '@/components/sections/Process';
import Showcase from '@/components/sections/Showcase';
import FAQ from '@/components/sections/FAQ';
import CTASection from '@/components/sections/CTASection';
import Modal from '@/components/ui/Modal';
import Chatbot from '@/components/ui/Chatbot';

export default function Home() {
  const { business, features } = siteConfig;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Features', href: '#features' },
    { label: 'Process', href: '#process' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'FAQ', href: '#faq' },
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
          title="Construimos el futuro digital con Inteligencia Artificial"
          subtitle="AletheIA"
          description="Desarrollo web de alto rendimiento, arquitectura ultra limpia e integración de agentes y modelos de IA a la medida."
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
          title="Nuestros Servicios"
          subtitle="What We Offer"
          features={features}
          layout="grid"
          columns={3}
        />

        <Process />

        <Showcase />

        <FAQ />

        <CTASection
          title="¿Listo para construir algo increíble?"
          description="Colabora con nosotros en tu próximo proyecto. Ya sea una aplicación web personalizada, integración de IA o un sistema de diseño minimalista, estamos aquí para ayudarte."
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

      <Chatbot />
    </>
  );
}
