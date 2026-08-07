'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Icon from '@/components/ui/Icon';

interface PlanFeature {
  id: string;
  text: string;
}

interface Plan {
  id: string;
  name: string;
  price: string;
  delivery: string;
  isCustom: boolean;
  features: PlanFeature[];
  mailto: string;
}

const plans: Plan[] = [
  {
    id: 'esencial',
    name: 'Plan Esencial',
    price: '$2,500 MXN',
    delivery: '2-3 días',
    isCustom: false,
    features: [
      { id: 'f1', text: 'Página web profesional personalizada' },
      { id: 'f2', text: 'Hasta 4 secciones' },
      { id: 'f3', text: 'Diseño adaptable a celular' },
      { id: 'f4', text: 'Formulario de contacto' },
      { id: 'f5', text: 'Redes sociales integradas' },
      { id: 'f6', text: 'Publicación de la página' },
    ],
    mailto:
      'mailto:leoac0406@gmail.com?subject=Cotización%20Plan%20Esencial%20-%20AletheIA&body=Hola,%20me%20interesa%20recibir%20más%20información%20sobre%20el%20Plan%20Esencial.',
  },
  {
    id: 'profesional',
    name: 'Plan Profesional',
    price: '$5,000 MXN',
    delivery: '5-7 días',
    isCustom: false,
    features: [
      { id: 'f1', text: 'Todo lo del Esencial' },
      { id: 'f2', text: 'Hasta 8 secciones' },
      { id: 'f3', text: 'Diseño avanzado' },
      { id: 'f4', text: 'Servicios detallados' },
      { id: 'f5', text: 'Galería de trabajos' },
      { id: 'f6', text: 'Testimonios' },
      { id: 'f7', text: 'Preguntas frecuentes' },
      { id: 'f8', text: 'SEO local básico' },
      { id: 'f9', text: 'Google Business Profile' },
      { id: 'f10', text: 'Estadísticas de visitas' },
      { id: 'f11', text: 'Optimización para conversiones' },
    ],
    mailto:
      'mailto:leoac0406@gmail.com?subject=Cotización%20Plan%20Profesional%20-%20AletheIA&body=Hola,%20me%20interesa%20recibir%20más%20información%20sobre%20el%20Plan%20Profesional.',
  },
  {
    id: 'empresa',
    name: 'Plan Empresa',
    price: 'Desde $8,000 MXN',
    delivery: 'Personalizada',
    isCustom: true,
    features: [
      { id: 'f1', text: 'Todo lo del Profesional' },
      { id: 'f2', text: 'Funciones personalizadas' },
      { id: 'f3', text: 'Sistema de reservas en línea' },
      { id: 'f4', text: 'Catálogos avanzados' },
      { id: 'f5', text: 'Integraciones API' },
      { id: 'f6', text: 'Automatizaciones de marketing' },
      { id: 'f7', text: 'Herramientas con IA' },
    ],
    mailto:
      'mailto:leoac0406@gmail.com?subject=Cotización%20Plan%20Empresa%20-%20AletheIA&body=Hola,%20me%20interesa%20recibir%20una%20propuesta%20personalizada%20para%20el%20Plan%20Empresa.',
  },
];

const buildGmailUrl = (planName: string) => {
  const subject = encodeURIComponent(`Cotización ${planName}`);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=leoac0406@gmail.com&su=${subject}`;
};

const handlePlanClick = (planName: string) => {
  // Store plan name in sessionStorage as fallback for timing issues
  sessionStorage.setItem('selectedPlan', planName);
  // Dispatch custom event to pre-fill the contact form
  window.dispatchEvent(
    new CustomEvent('planSelected', {
      detail: { plan: planName },
    }),
  );
  // Smooth scroll to contact section
  const target = document.getElementById('contacto');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

export default function Plans() {
  return (
    <section id="planes" className="w-full bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider text-orange-300">
            Planes de Precio
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl text-white">
            Elige tu plan ideal
          </Typography>
          <Typography variant="body" color="muted" className="max-w-2xl">
            Selecciona el plan que mejor se adapta a tus necesidades y cotiza directamente por correo.
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.15 }}
            >
              <div
                className={cn(
                  'group relative h-full rounded-xl border p-6 transition-all duration-300',
                  'border-gray-800 bg-gray-900/30 hover:border-orange-500/30',
                )}
              >
                {plan.isCustom && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-[#0a0a0a]">
                    Cotización a medida
                  </div>
                )}
                <Typography variant="h3" className="mb-2 text-center text-white">
                  {plan.name}
                </Typography>
                <Typography variant="h2" className="mb-1 text-center font-bold text-orange-500">
                  {plan.price}
                </Typography>
                <Typography variant="body" color="muted" className="mb-4 text-center">
                  Entrega: {plan.delivery}
                </Typography>
                <div className="mb-6 space-y-2">
                  {plan.features.map((feature) => (
                    <div key={feature.id} className="flex items-center gap-2">
                      <Icon name="check" size="sm" className="text-orange-400" />
                      <Typography variant="body" color="muted" className="text-sm">
                        {feature.text}
                      </Typography>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <motion.button
                    type="button"
                    onClick={() => handlePlanClick(plan.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-500 px-6 py-3 text-lg font-medium text-[#0a0a0a] shadow-lg shadow-orange-500/20 transition-colors hover:bg-orange-400"
                  >
                    <Icon name="mail" size="sm" />
                    Cotizar este Plan
                  </motion.button>
                  <div className="mt-3">
                    <a
                      href={buildGmailUrl(plan.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-400 hover:text-orange-400 underline"
                    >
                      o escribir por email directamente
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
