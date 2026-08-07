import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Icon from '@/components/ui/Icon';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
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

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="preguntas" className="w-full bg-white dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Preguntas Frecuentes
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Preguntas Frecuentes
          </Typography>
        </motion.div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
            >
              <div className="border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <Typography variant="h5" className="font-semibold">
                    {item.question}
                  </Typography>
                  <motion.div
                    animate={{ rotate: openId === item.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon name="chevron-down" size="md" className="text-orange-500" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openId === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <Typography variant="body" color="muted">
                          {item.answer}
                        </Typography>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
