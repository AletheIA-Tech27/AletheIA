import { FooterProps } from '@/types/components';
import { cn } from '@/lib/utils';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Icon from '@/components/ui/Icon';

const socialIconMap: Record<string, string> = {
  facebook: 'facebook',
  instagram: 'instagram',
  twitter: 'twitter',
  linkedin: 'linkedin',
  youtube: 'youtube',
  tiktok: 'tiktok',
};

export default function Footer({ businessName, contact, socialLinks, navigation, copyright }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const defaultCopyright = `© ${currentYear} ${businessName}. Todos los derechos reservados.`;

  return (
    <footer className="w-full border-t bg-gray-50 dark:bg-gray-900">
      <Container maxWidth="7xl">
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Business Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 group">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 transition-transform duration-300 group-hover:scale-105"
                >
                  <path d="M20 6L32 30H24M20 6L8 30H16" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M20 16L24 22L20 28L16 22L20 16Z" fill="#FB923C" fillOpacity="0.9" />
                  <circle cx="20" cy="22" r="1.5" fill="#FFFFFF" />
                </svg>
                <Typography variant="h4" className="text-white font-semibold dark:text-gray-100">
                  Alethe<span className="text-orange-500">IA</span>
                </Typography>
              </div>
              {contact && (
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  {contact.email && (
                    <div className="flex items-center gap-2">
                      <Icon name="mail" size="sm" className="text-orange-500" />
                      <a
                        href={`mailto:${contact.email}`}
                        className="hover:text-orange-600 dark:hover:text-orange-400"
                      >
                        {contact.email}
                      </a>
                    </div>
                  )}
                  {contact.phone && (
                    <div className="flex items-center gap-2">
                      <Icon name="phone" size="sm" className="text-orange-500" />
                      <a
                        href={`tel:${contact.phone}`}
                        className="hover:text-orange-600 dark:hover:text-orange-400"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  )}
                  {contact.address && (
                    <div className="flex items-start gap-2">
                      <Icon name="map-pin" size="sm" className="mt-0.5 text-orange-500" />
                      <span>{contact.address}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Navigation Links */}
            {navigation && navigation.length > 0 && (
              <div className="space-y-4">
                <Typography variant="h5" className="text-gray-900 dark:text-gray-100">
                  Navegación
                </Typography>
                <nav className="flex flex-col space-y-2">
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-sm text-gray-600 transition-colors hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Social Links */}
            {socialLinks && socialLinks.length > 0 && (
              <div className="space-y-4">
                <Typography variant="h5" className="text-gray-900 dark:text-gray-100">
                  Síguenos
                </Typography>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-orange-600 hover:text-white dark:bg-gray-800 dark:text-gray-300"
                      aria-label={link.platform}
                    >
                      <Icon
                        name={socialIconMap[link.platform] || link.icon || link.platform}
                        size="md"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Contact CTA */}
            <div className="space-y-4">
              <Typography variant="h5" className="text-gray-900 dark:text-gray-100">
                Contáctanos
              </Typography>
              <Typography variant="body" color="muted">
                ¿Tienes una pregunta o estás listo para comenzar? Contáctanos hoy.
              </Typography>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 border-t pt-6 text-center text-sm text-gray-500 dark:text-gray-500">
            {copyright || defaultCopyright}
          </div>
        </div>
      </Container>
    </footer>
  );
}
