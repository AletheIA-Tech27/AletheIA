import { FeaturesProps } from '@/types/components';
import { cn } from '@/lib/utils';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';

const featureIcons: Record<string, string> = {
  'feature-1': 'star',
  'feature-2': 'star',
  'feature-3': 'star',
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
    <section className="w-full bg-white dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          {subtitle && (
            <Typography variant="overline" color="muted" className="tracking-wider">
              {subtitle}
            </Typography>
          )}
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            {title}
          </Typography>
        </div>

        <div
          className={cn(
            'grid grid-cols-1 gap-6 sm:gap-8',
            columnsClasses[columns],
            layout === 'list' && 'md:grid-cols-1',
          )}
        >
          {features.map((feature) => (
            <Card
              key={feature.id}
              title={feature.title}
              className="border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col items-center gap-3 text-center">
                {feature.icon && (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <Icon name={featureIcons[feature.id] || feature.icon} size="lg" />
                  </div>
                )}
                <Typography variant="body" color="muted" className="mt-2">
                  {feature.description}
                </Typography>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
