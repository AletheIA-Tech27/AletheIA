import { CTAProps } from '@/types/components';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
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
    primary: 'bg-gradient-to-br from-orange-900 via-orange-800 to-amber-900 text-white',
    secondary: 'bg-gray-900 text-white',
  };

  return (
    <section
      className={cn(
        'w-full py-16 md:py-24 relative overflow-hidden',
        backgroundClasses[background],
      )}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-3xl" />

      <Container maxWidth="7xl" className="relative z-10">
        <motion.div
          className="flex flex-col items-center justify-center gap-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            {title}
          </Typography>
          {description && (
            <Typography variant="body" className="max-w-2xl text-gray-300">
              {description}
            </Typography>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            {primaryCta && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant={primaryCta.variant || 'primary'}
                  size="lg"
                  onClick={onPrimaryCtaClick || (() => window.open(primaryCta.href, '_blank', 'noopener,noreferrer'))}
                >
                  {primaryCta.label}
                </Button>
              </motion.div>
            )}
            {secondaryCta && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant={secondaryCta.variant || 'outline'}
                  size="lg"
                  onClick={() => window.open(secondaryCta.href, '_blank', 'noopener,noreferrer')}
                >
                  {secondaryCta.label}
                </Button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
