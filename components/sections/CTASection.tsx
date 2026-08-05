import { CTAProps } from '@/types/components';
import { cn } from '@/lib/utils';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Button from '@/components/ui/Button';

export default function CTASection({
  title,
  description,
  primaryCta,
  secondaryCta,
  background = 'primary',
  onPrimaryCtaClick,
}: CTAProps & { onPrimaryCtaClick?: () => void }) {
  const backgroundClasses = {
    white: 'bg-white text-gray-900',
    gray: 'bg-gray-100 text-gray-900',
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-gray-900 text-white',
  };

  return (
    <section
      className={cn(
        'w-full py-16 md:py-24',
        backgroundClasses[background],
      )}
    >
      <Container maxWidth="7xl">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            {title}
          </Typography>
          {description && (
            <Typography variant="body" className="max-w-2xl">
              {description}
            </Typography>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            {primaryCta && (
              <Button
                variant={primaryCta.variant || 'primary'}
                size="lg"
                onClick={onPrimaryCtaClick || (() => window.open(primaryCta.href, '_blank', 'noopener,noreferrer'))}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                variant={secondaryCta.variant || 'outline'}
                size="lg"
                onClick={() => window.open(secondaryCta.href, '_blank', 'noopener,noreferrer')}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
