'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/config';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Process from '@/components/sections/Process';
import Showcase from '@/components/sections/Showcase';
import Comparison from '@/components/sections/Comparison';
import Plans from '@/components/sections/Plans';
import FAQ from '@/components/sections/FAQ';
import CTASection from '@/components/sections/CTASection';
import Contact from '@/components/sections/Contact';
import Modal from '@/components/ui/Modal';
import Chatbot from '@/components/ui/Chatbot';

export default function Home() {
  const { business, features } = siteConfig;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigation = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Características', href: '#caracteristicas' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Comparativa', href: '#comparativa' },
    { label: 'Planes', href: '#planes' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Contacto', href: '#contacto' },
  ] as const;

  return (
    <>
      <Header
        businessName={business.name}
        logo={business.logo}
        navigation={[...navigation]}
        contactInfo={{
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
            href: '#contacto',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'Ver portafolio',
            href: '#portafolio',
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

        <Plans />

        <FAQ />

        <CTASection
          title="¿Listo para llevar tu presencia web al siguiente nivel?"
          description="Construyamos una plataforma que trabaje para tu empresa todos los días."
          primaryCta={{
            label: 'Agendar llamada estratégica',
            href: '#contacto',
            variant: 'primary',
          }}
          secondaryCta={{
            label: 'Ver servicios',
            href: '#caracteristicas',
            variant: 'outline',
          }}
          background="primary"
          onPrimaryCtaClick={() => setIsModalOpen(true)}
        />

        <Contact />
      </main>

      <Footer
        businessName={business.name}
        contact={{
          email: business.contact.email,
          address: 'Estado de México, México',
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
