import { HeroProps } from '@/types/components';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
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

  const handleSecondaryCtaClick = () => {
    const target = document.getElementById('portafolio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className={cn(
        'relative flex items-center justify-center overflow-hidden',
        alignmentClasses[alignment],
      )}
    >
      {/* Dark mesh gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-orange-950" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/15 rounded-full blur-3xl" />

      {/* Large SVG logo watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 drop-shadow-[0_0_50px_rgba(249,115,22,0.25)]">
        <svg width="400" height="400" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 6L32 30H24M20 6L8 30H16" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M20 16L24 22L20 28L16 22L20 16Z" fill="#FB923C" fillOpacity="0.9" />
          <circle cx="20" cy="22" r="1.5" fill="#FFFFFF" />
        </svg>
      </div>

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
        <motion.div
          className={cn(
            'mx-auto flex flex-col gap-6',
            contentAlignment[alignment],
            alignment === 'center' && 'max-w-3xl',
            alignment === 'left' && 'max-w-2xl',
            alignment === 'right' && 'max-w-2xl ml-auto',
          )}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {subtitle && (
            <Typography variant="overline" color="muted" className="tracking-wider text-orange-300">
              {subtitle}
            </Typography>
          )}
          <Typography
            variant="h1"
            className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-white to-orange-300"
          >
            {title}
          </Typography>
          {description && (
            <Typography variant="body" color="muted" className="max-w-2xl text-gray-300">
              {description}
            </Typography>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {primaryCta && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant={primaryCta.variant || 'primary'}
                  size="lg"
                  onClick={onPrimaryCtaClick || (() => {})}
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
                  onClick={handleSecondaryCtaClick}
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
