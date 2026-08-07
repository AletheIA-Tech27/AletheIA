import { FeaturesProps } from '@/types/components';
import { cn } from '@/lib/utils';
import { motion, Variants } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';

const featureIcons: Record<string, string> = {
  'feature-1': 'star',
  'feature-2': 'star',
  'feature-3': 'star',
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
      delay: i * 0.15,
    },
  }),
};

export default function Features({
  title = 'Our Services',
  subtitle = 'What we offer',
  features,
  layout = 'grid',
  columns = 3,
}: FeaturesProps) {
  const columnsClasses = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  return (
    <section id="servicios" className="w-full bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {subtitle && (
            <Typography variant="overline" color="muted" className="tracking-wider">
              {subtitle}
            </Typography>
          )}
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            {title}
          </Typography>
        </motion.div>

        <div
          className={cn(
            'grid grid-cols-1 gap-6 sm:gap-8',
            columnsClasses[columns],
            layout === 'list' && 'md:grid-cols-1',
          )}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
            >
              <Card
                title={feature.title}
                className="group relative border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)] hover:-translate-y-1"
              >
                <div className="flex flex-col items-center gap-3 text-center">
                  {feature.icon && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 transition-colors group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50">
                      <Icon name={featureIcons[feature.id] || feature.icon} size="lg" />
                    </div>
                  )}
                  <Typography variant="body" color="muted" className="mt-2">
                    {feature.description}
                  </Typography>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
