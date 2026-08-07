'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';

const planOptions = [
  { value: '', label: 'Selecciona un plan' },
  { value: 'Plan Esencial', label: 'Plan Esencial' },
  { value: 'Plan Profesional', label: 'Plan Profesional' },
  { value: 'Plan Empresa', label: 'Plan Empresa' },
];

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Check sessionStorage for a previously selected plan (fallback for timing issues)
    const storedPlan = sessionStorage.getItem('selectedPlan');
    if (storedPlan) {
      setFormData((prev) => ({
        ...prev,
        plan: storedPlan,
        message: `Hola, me interesa recibir más información sobre el ${storedPlan}.`,
      }));
      sessionStorage.removeItem('selectedPlan');
    }

    // Listen for plan selection events dispatched from Plans buttons
    const handlePlanSelected = (event: CustomEvent<{ plan: string }>) => {
      const plan = event.detail?.plan;
      if (plan) {
        setFormData((prev) => ({
          ...prev,
          plan,
          message: `Hola, me interesa recibir más información sobre el ${plan}.`,
        }));
      }
    };
    window.addEventListener('planSelected', handlePlanSelected as EventListener);
    return () => {
      window.removeEventListener('planSelected', handlePlanSelected as EventListener);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/myegzewg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || '',
          plan: formData.plan,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', plan: '', message: '' });
      } else {
        console.error('Formspree Error Response:', data);
        setStatus('error');
        setErrorMessage(
          (data && (data.error || data.message)) ||
            'Hubo un error al enviar, por favor intenta de nuevo.',
        );
      }
    } catch (err) {
      console.error('Fetch Catch Error:', err);
      setStatus('error');
      setErrorMessage('Hubo un error al enviar, por favor intenta de nuevo.');
    }
  };

  return (
    <section id="contacto" className="w-full bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography
            variant="overline"
            color="muted"
            className="tracking-wider text-orange-300"
          >
            Contacto
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl text-white">
            Hablemos de tu proyecto
          </Typography>
          <Typography variant="body" color="muted" className="max-w-2xl">
            ¿Listo para comenzar? Envía un mensaje y te contactaremos en menos de 24 horas.
          </Typography>
        </motion.div>

        <div className="mx-auto max-w-2xl">
          <motion.div
            className="rounded-xl border border-gray-800 bg-gray-900/30 p-6 md:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <div className="mb-4 flex justify-center">
                    <Icon name="check" size="lg" className="text-green-500" />
                  </div>
                  <Typography variant="h3" className="mb-2">
                    ¡Mensaje enviado con éxito!
                  </Typography>
                  <Typography variant="body" color="muted">
                    Te contactaremos muy pronto.
                  </Typography>
                </motion.div>
              ) : status === 'error' ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <div className="mb-4 flex justify-center">
                    <Icon name="x" size="lg" className="text-red-500" />
                  </div>
                  <Typography variant="h3" className="mb-2">
                    Error al enviar
                  </Typography>
                  <Typography variant="body" color="muted">
                    {errorMessage}
                  </Typography>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Nombre
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={status === 'submitting'}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={status === 'submitting'}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={status === 'submitting'}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Plan de interés
                      </label>
                      <select
                        name="plan"
                        value={formData.plan}
                        onChange={handleChange}
                        disabled={status === 'submitting'}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      >
                        {planOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Mensaje
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        disabled={status === 'submitting'}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={status === 'submitting'}
                      className="w-full"
                    >
                      {status === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Fallback mailto link */}
          <div className="mt-6 text-center">
            <Typography variant="body" color="muted" className="text-sm">
              ¿Prefieres escribir directamente?{' '}
              <a
                href="mailto:leoac0406@gmail.com"
                className="text-orange-400 hover:text-orange-300 underline"
              >
                leoac0406@gmail.com
              </a>
            </Typography>
          </div>
        </div>
      </Container>
    </section>
  );
}
