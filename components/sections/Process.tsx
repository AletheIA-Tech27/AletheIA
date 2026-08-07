import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Icon from '@/components/ui/Icon';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Estrategia & Arquitectura',
    description: 'Definimos la estructura y los objetivos de conversión de tu sitio.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Diseño & Desarrollo',
    description: 'Construimos tu plataforma con tecnología moderna y código limpio.',
    icon: 'star',
  },
  {
    number: '03',
    title: 'Lanzamiento & Optimización',
    description: 'Desplegamos tu sitio y aseguramos su rendimiento continuo.',
    icon: 'rocket',
  },
];

const ProcessStep = ({ step, index }: { step: ProcessStep; index: number }) => (
  <motion.div
    className="group relative flex flex-col items-center text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.15 }}
  >
    <motion.div
      className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50"
      whileHover={{ rotate: 5 }}
    >
      <Icon name={step.icon} size="lg" />
      <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
        {step.number}
      </span>
    </motion.div>
    <Typography variant="h4" className="mb-2">
      {step.title}
    </Typography>
    <Typography variant="body" color="muted">
      {step.description}
    </Typography>
  </motion.div>
);

export default function Process() {
  return (
    <section id="proceso" className="w-full bg-white dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Nuestra Metodología
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Un proceso claro de principio a fin
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <ProcessStep key={step.number} step={step} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
