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
import Estimator from '@/components/sections/Estimator';
import Comparison from '@/components/sections/Comparison';
import Modal from '@/components/ui/Modal';
import Chatbot from '@/components/ui/Chatbot';

export default function Home() {
  const { business, features } = siteConfig;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigation = [
    { label: 'Inicio', href: '#home' },
    { label: 'Servicios', href: '#services' },
    { label: 'Características', href: '#features' },
    { label: 'Proceso', href: '#process' },
    { label: 'Portafolio', href: '#showcase' },
    { label: 'Comparativa', href: '#comparison' },
    { label: 'Cotizador', href: '#estimator' },
    { label: 'Preguntas', href: '#faq' },
    { label: 'Contacto', href: '#contact' },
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
          title="Páginas web y sistemas digitales diseñados para escalar tu negocio."
          subtitle="AletheIA"
          description="Desarrollamos arquitectura web de alto rendimiento, experiencias de usuario impecables y automatizaciones que convierten visitantes en clientes."
          primaryCta={{
            label: 'Comenzar proyecto',
            href: '#contact',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'Ver portafolio',
            href: '#showcase',
            variant: 'outline',
          }}
          alignment="center"
          onPrimaryCtaClick={() => setIsModalOpen(true)}
        />

        <Features
          title="Creado para marcas que buscan destacar"
          subtitle="Características"
          features={features}
          layout="grid"
          columns={3}
        />

        <Process />

        <Showcase />

        <Comparison />

        <Estimator />

        <FAQ />

        <CTASection
          title="¿Listo para llevar tu presencia web al siguiente nivel?"
          description="Construyamos una plataforma que trabaje para tu empresa todos los días."
          primaryCta={{
            label: 'Agendar llamada estratégica',
            href: '#contact',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'Ver servicios',
            href: '#features',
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
        title="Comienza tu proyecto"
        description="Cuéntanos sobre tu proyecto y te contactaremos en menos de 24 horas."
      />

      <Chatbot />
    </>
  );
}
