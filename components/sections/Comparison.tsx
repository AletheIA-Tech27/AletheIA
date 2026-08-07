import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Icon from '@/components/ui/Icon';

interface ComparisonFeature {
  id: string;
  label: string;
  traditional: string;
  aletheia: string;
  aletheiaBetter: boolean;
}

const comparisonFeatures: ComparisonFeature[] = [
  {
    id: 'speed',
    label: 'Velocidad de carga',
    traditional: '2-5 segundos',
    aletheia: '< 1 segundo',
    aletheiaBetter: true,
  },
  {
    id: 'conversion',
    label: 'Tasa de conversión',
    traditional: '1-3%',
    aletheia: '5-15%',
    aletheiaBetter: true,
  },
  {
    id: 'code',
    label: 'Código',
    traditional: 'Plantilla genérica',
    aletheia: 'A medida y optimizado',
    aletheiaBetter: true,
  },
  {
    id: 'support',
    label: 'Soporte',
    traditional: 'Limitado',
    aletheia: 'Continuo y dedicado',
    aletheiaBetter: true,
  },
  {
    id: 'seo',
    label: 'SEO',
    traditional: 'Básico',
    aletheia: 'Optimizado avanzado',
    aletheiaBetter: true,
  },
  {
    id: 'automation',
    label: 'Automatización',
    traditional: 'No incluida',
    aletheia: 'Integrada (24/7)',
    aletheiaBetter: true,
  },
];

export default function Comparison() {
  return (
    <section id="comparativa" className="w-full bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Comparativa
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Sitios web tradicionales vs. Arquitectura AletheIA
          </Typography>
          <Typography variant="body" color="muted" className="max-w-2xl">
            La diferencia entre un sitio que existe y una plataforma que convierte.
          </Typography>
        </motion.div>

        <div className="overflow-x-auto">
          <div className="min-w-[600px] space-y-2">
            {/* Header Row */}
            <motion.div
              className="grid grid-cols-3 gap-2 rounded-lg bg-gray-100 dark:bg-gray-800 p-4 text-center font-semibold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Typography variant="body" className="text-gray-900 dark:text-gray-100">
                Característica
              </Typography>
              <Typography variant="body" className="text-gray-600 dark:text-gray-400">
                Plantillas tradicionales
              </Typography>
              <Typography variant="body" className="text-orange-500">
                Arquitectura AletheIA
              </Typography>
            </motion.div>

            {/* Feature Rows */}
            {comparisonFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                className={cn(
                  'grid grid-cols-3 gap-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 text-center transition-all duration-300',
                  feature.aletheiaBetter && 'hover:border-orange-500/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)]',
                )}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
              >
                <Typography variant="body" className="font-medium text-gray-900 dark:text-gray-100">
                  {feature.label}
                </Typography>
                <Typography variant="body" color="muted">
                  {feature.traditional}
                </Typography>
                <Typography variant="body" className="font-semibold text-orange-500">
                  {feature.aletheia}
                </Typography>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
