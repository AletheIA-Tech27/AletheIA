'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';

interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
  icon: string;
}

const services: Service[] = [
  {
    id: 'haircut',
    name: 'Corte de Cabello Tradicional',
    price: '$600 MXN',
    description: 'Corte clásico con tijera y máquina, incluyendo lavado y peinado final.',
    icon: 'scissors',
  },
  {
    id: 'beard',
    name: 'Ritual de Barba con Toalla Caliente',
    price: '$500 MXN',
    description: 'Arreglo de barba con toalla caliente, exfoliación e hidratación profunda.',
    icon: 'star',
  },
  {
    id: 'combo',
    name: 'Combo Vals: Corte + Barba',
    price: '$1,000 MXN',
    description: 'La experiencia completa: corte de cabello y arreglo de barba en una sola sesión.',
    icon: 'star',
  },
  {
    id: 'facial',
    name: 'Limpieza Facial & Grooming',
    price: '$450 MXN',
    description: 'Tratamiento facial completo con productos de alta gama para una piel impecable.',
    icon: 'star',
  },
];

const barbers = [
  { id: 'alexis', name: 'Alexis', specialty: 'Especialista en cortes clásicos' },
  { id: 'mateo', name: 'Mateo', specialty: 'Experto en barba y grooming' },
  { id: 'any', name: 'Cualquiera disponible', specialty: 'Nuestro mejor disponible' },
];

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00',
  '17:00', '18:00', '19:00', '20:00',
];

const dates = [
  '2025-01-15', '2025-01-16', '2025-01-17', '2025-01-18',
  '2025-01-19', '2025-01-20', '2025-01-21', '2025-01-22',
];

export default function BarberiaValsPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('haircut');
  const [selectedBarber, setSelectedBarber] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('2025-01-15');
  const [selectedTime, setSelectedTime] = useState<string>('10:00');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleBookNow = () => {
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      setIsBookingOpen(false);
      setBookingConfirmed(false);
    }, 3000);
  };

  const selectedServiceData = services.find((s) => s.id === selectedService);

  return (
    <div className="min-h-screen bg-[#0f0f11] text-[#FDFBF7]">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f11] via-[#121212] to-[#18181b]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-amber-400/5 blur-3xl" />

        <Container maxWidth="7xl" className="relative z-10 py-20 md:py-32">
          <motion.div
            className="mx-auto flex flex-col items-center gap-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Typography
              variant="h1"
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-[#D4AF37] via-[#C5A059] to-[#FDFBF7]"
            >
              Barbería Vals | Polanco
            </Typography>
            <Typography variant="body" className="max-w-2xl text-lg text-[#A1A1AA]">
              Tradición, elegancia y cuidado personal de alto nivel en el corazón de Polanco.
            </Typography>
            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleBookNow}
                  className="bg-[#C5A059] hover:bg-[#D4AF37] text-[#121212] shadow-lg"
                >
                  Agendar Cita en Línea
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    const target = document.getElementById('services');
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-[#FDFBF7]/50 text-[#FDFBF7] hover:bg-[#FDFBF7]/10"
                >
                  Ver Servicios
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-[#0f0f11]">
        <Container maxWidth="7xl">
          <motion.div
            className="flex flex-col items-center gap-4 text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Typography variant="overline" color="muted" className="tracking-wider text-[#D4AF37]">
              Nuestros Servicios
            </Typography>
            <Typography variant="h2" className="text-3xl font-bold sm:text-4xl text-[#FDFBF7]">
              Servicios Premium
            </Typography>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
              >
                <div className="group relative h-full rounded-xl border border-[#D4AF37]/30 bg-[#18181b] p-6 text-center transition-all duration-300 hover:border-[#D4AF37]/50 hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-[#D4AF37]">
                    <Icon name={service.icon} size="lg" />
                  </div>
                  <Typography variant="h4" className="mb-2 text-[#FDFBF7]">
                    {service.name}
                  </Typography>
                  <Typography variant="h3" className="mb-3 font-bold text-[#D4AF37]">
                    {service.price}
                  </Typography>
                  <Typography variant="body" color="muted" className="text-sm">
                    {service.description}
                  </Typography>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Experience Section */}
      <section className="py-16 md:py-24 bg-[#18181b]">
        <Container maxWidth="7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Typography variant="overline" color="muted" className="tracking-wider text-[#D4AF37]">
                Nuestro Concepto
              </Typography>
              <Typography variant="h2" className="text-3xl font-bold sm:text-4xl text-[#FDFBF7]">
                Una experiencia de barbería boutique
              </Typography>
              <Typography variant="body" color="muted" className="max-w-lg">
                En Barbería Vals, cada detalle está pensado para ofrecerte la experiencia de una barbería vintage con el toque de elegancia moderna. Desde nuestros sillones retro de lujo hasta las bebidas de cortesía, cada visita es un momento de placer y relajación.
              </Typography>
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-[#D4AF37]">
                    <Icon name="star" size="sm" />
                  </div>
                  <div>
                    <Typography variant="h5" className="text-[#FDFBF7]">Atención Personalizada</Typography>
                    <Typography variant="body" color="muted" className="text-sm">
                      Cada cliente recibe una atención única y personalizada por parte de nuestros barberos expertos.
                    </Typography>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-[#D4AF37]">
                    <Icon name="star" size="sm" />
                  </div>
                  <div>
                    <Typography variant="h5" className="text-[#FDFBF7]">Bebidas de Cortesía</Typography>
                    <Typography variant="body" color="muted" className="text-sm">
                      Disfruta de bebidas premium mientras recibes tu tratamiento, desde café hasta whisky.
                    </Typography>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-[#D4AF37]">
                    <Icon name="star" size="sm" />
                  </div>
                  <div>
                    <Typography variant="h5" className="text-[#FDFBF7]">Sillones Retro de Lujo</Typography>
                    <Typography variant="body" color="muted" className="text-sm">
                      Nuestros sillones de diseño vintage ofrecen el máximo confort durante tu experiencia.
                    </Typography>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="relative h-[400px] w-full rounded-xl bg-gradient-to-br from-amber-500/5 to-amber-400/5 flex items-center justify-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="text-center">
                <Icon name="star" size="lg" className="mx-auto mb-4 text-[#D4AF37]" />
                <Typography variant="h3" className="text-[#FDFBF7]">
                  Barbería Vals
                </Typography>
                <Typography variant="body" color="muted">
                  Estilo. Tradición. Elegancia.
                </Typography>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-2xl rounded-xl bg-[#18181b] border border-[#D4AF37]/30 p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <button
                type="button"
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#FDFBF7]"
                aria-label="Cerrar"
              >
                <Icon name="x" size="lg" />
              </button>

              {!bookingConfirmed ? (
                <>
                  <Typography variant="h3" className="mb-6 text-center text-[#FDFBF7]">
                    Agendar Cita
                  </Typography>

                  <div className="space-y-6">
                    {/* Service Selection */}
                    <div>
                      <Typography variant="body" className="mb-2 text-sm font-medium text-[#A1A1AA]">
                        1. Servicio
                      </Typography>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {services.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedService(service.id)}
                            className={cn(
                              'rounded-lg border border-[#D4AF37]/30 bg-[#121212] px-4 py-3 text-left text-sm font-medium text-[#A1A1AA] transition-all duration-300',
                              selectedService === service.id
                                ? 'border-[#D4AF37] bg-amber-500/10 text-[#FDFBF7]'
                                : 'hover:border-[#D4AF37]',
                            )}
                          >
                            <div className="flex justify-between">
                              <span>{service.name}</span>
                              <span className="text-[#D4AF37]">{service.price}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Barber Selection */}
                    <div>
                      <Typography variant="body" className="mb-2 text-sm font-medium text-[#A1A1AA]">
                        2. Barbero / Especialista
                      </Typography>
                      <div className="flex flex-wrap gap-2">
                        {barbers.map((barber) => (
                          <button
                            key={barber.id}
                            type="button"
                            onClick={() => setSelectedBarber(barber.id)}
                            className={cn(
                              'rounded-lg border border-[#D4AF37]/30 bg-[#121212] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-all duration-300',
                              selectedBarber === barber.id
                                ? 'border-[#D4AF37] bg-amber-500/10 text-[#FDFBF7]'
                                : 'hover:border-[#D4AF37]',
                            )}
                          >
                            {barber.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div>
                      <Typography variant="body" className="mb-2 text-sm font-medium text-[#A1A1AA]">
                        3. Fecha
                      </Typography>
                      <div className="flex flex-wrap gap-2">
                        {dates.map((date) => (
                          <button
                            key={date}
                            type="button"
                            onClick={() => setSelectedDate(date)}
                            className={cn(
                              'rounded-lg border border-[#D4AF37]/30 bg-[#121212] px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-all duration-300',
                              selectedDate === date
                                ? 'border-[#D4AF37] bg-amber-500/10 text-[#FDFBF7]'
                                : 'hover:border-[#D4AF37]',
                            )}
                          >
                            {date}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Selection */}
                    <div>
                      <Typography variant="body" className="mb-2 text-sm font-medium text-[#A1A1AA]">
                        4. Hora
                      </Typography>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={cn(
                              'rounded-lg border border-[#D4AF37]/30 bg-[#121212] px-3 py-2 text-sm font-medium text-[#A1A1AA] transition-all duration-300',
                              selectedTime === time
                                ? 'border-[#D4AF37] bg-amber-500/10 text-[#FDFBF7]'
                                : 'hover:border-[#D4AF37]',
                            )}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Confirm Button */}
                    <div className="border-t border-[#D4AF37]/30 pt-6">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          variant="primary"
                          size="lg"
                          className="w-full bg-[#D4AF37] hover:bg-[#C5A059] text-[#0f0f11]"
                          onClick={handleConfirmBooking}
                        >
                          Confirmar Cita
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </>
              ) : (
                <motion.div
                  className="py-12 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 text-[#D4AF37] mx-auto">
                    <Icon name="check" size="lg" />
                  </div>
                  <Typography variant="h3" className="mb-4 text-[#FDFBF7]">
                    ¡Cita Agendada!
                  </Typography>
                  <Typography variant="body" color="muted" className="mb-6">
                    Te enviamos confirmación por correo electrónico.
                  </Typography>
                  <Typography variant="body" className="text-sm text-[#A1A1AA]">
                    Servicio: {selectedServiceData?.name} | Barbero: {barbers.find((b) => b.id === selectedBarber)?.name} | Fecha: {selectedDate} | Hora: {selectedTime}
                  </Typography>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-[#D4AF37]/30 bg-[#18181b] py-8">
        <Container maxWidth="7xl">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L32 30H24M20 6L8 30H16" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 16L24 22L20 28L16 22L20 16Z" fill="#D4AF37" fillOpacity="0.9" />
                <circle cx="20" cy="22" r="1.5" fill="#FFFFFF" />
              </svg>
              <Typography variant="h4" className="text-[#FDFBF7] font-semibold">
                Barbería Vals
              </Typography>
            </div>
            <div className="flex flex-col items-center gap-2 text-center md:items-end">
              <Typography variant="body" color="muted">
                Estado de México, México
              </Typography>
            </div>
          </div>
          <div className="mt-6 border-t border-[#D4AF37]/20 pt-4 text-center text-sm text-[#A1A1AA]">
            © {new Date().getFullYear()} Barbería Vals. Todos los derechos reservados.
          </div>
        </Container>
      </footer>
    </div>
  );
}
