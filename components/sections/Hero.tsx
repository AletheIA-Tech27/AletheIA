import { HeroProps } from '@/types/components';
import { cn } from '@/lib/utils';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Button from '@/components/ui/Button';

export default function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  backgroundImage,
  backgroundVideo,
  alignment = 'center',
  onPrimaryCtaClick,
}: HeroProps & { onPrimaryCtaClick?: () => void }) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const contentAlignment = {
    left: 'items-start',
    center: 'items-center',
    right: 'items-end',
  };

  return (
    <section
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950',
        alignmentClasses[alignment],
      )}
    >
      {backgroundVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      )}
      {backgroundImage && !backgroundVideo && (
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {backgroundImage && !backgroundVideo && (
        <div className="absolute inset-0 bg-black/40" />
      )}

      <Container maxWidth="7xl" className="relative z-10 py-20 md:py-32">
        <div
          className={cn(
            'mx-auto flex flex-col gap-6',
            contentAlignment[alignment],
            alignment === 'center' && 'max-w-3xl',
            alignment === 'left' && 'max-w-2xl',
            alignment === 'right' && 'max-w-2xl ml-auto',
          )}
        >
          {subtitle && (
            <Typography variant="overline" color="muted" className="tracking-wider">
              {subtitle}
            </Typography>
          )}
          <Typography variant="h1" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </Typography>
          {description && (
            <Typography variant="body" color="muted" className="max-w-2xl">
              {description}
            </Typography>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
