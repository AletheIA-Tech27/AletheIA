import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';

interface ShowcaseProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
}

const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'project-1',
    title: 'Sitio Web Corporativo y Captación',
    description:
      'Diseño y desarrollo web responsivo con catálogo de servicios, testimonios y formulario de cotización instantánea para firmas profesionales.',
    technologies: ['Next.js', 'Tailwind CSS', 'Formspree'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000',
  },
  {
    id: 'project-2',
    title: 'Landing Page de Alta Conversión',
    description:
      'Página de aterrizaje optimizada para campañas publicitarias, enfocada en velocidad de carga y llamadas a la acción directas a WhatsApp.',
    technologies: ['React', 'Tailwind CSS', 'SEO Local'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000',
  },
  {
    id: 'project-3',
    title: 'Plataforma Web con Reservas en Línea',
    description:
      'Sitio web integral para negocios de servicios con agenda de citas integrada, catálogo de opciones y sección de preguntas frecuentes.',
    technologies: ['Next.js', 'TypeScript', 'UI/UX'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000',
  },
];

const techBadgeVariants: Record<string, string> = {
  'Next.js': 'primary',
  'Tailwind CSS': 'success',
  'Formspree': 'secondary',
  'React': 'primary',
  'SEO Local': 'warning',
  'TypeScript': 'error',
  'UI/UX': 'secondary',
};

export default function Showcase() {
  return (
    <section id="portafolio" className="w-full bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Proyectos recientes
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Proyectos recientes
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {showcaseProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.15 }}
            >
              <div className="group relative h-full overflow-hidden rounded-xl border border-gray-200 bg-white/30 dark:border-gray-800 dark:bg-gray-900/30 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)] dark:hover:border-orange-500/50">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <Typography variant="h4" className="mb-2">
                    {project.title}
                  </Typography>
                  <Typography variant="body" color="muted" className="mb-4">
                    {project.description}
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant={techBadgeVariants[tech] as 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
