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
    title: 'AI-Powered E-commerce Platform',
    description: 'A Next.js e-commerce platform with personalized product recommendations powered by OpenAI embeddings.',
    technologies: ['Next.js', 'OpenAI', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1488590268684-2b87c4f3e3f0?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'project-2',
    title: 'Autonomous Customer Support Agent',
    description: 'A conversational AI agent that handles 80% of customer inquiries with zero human intervention.',
    technologies: ['React', 'OpenAI', 'LangChain'],
    image: 'https://images.unsplash.com/photo-1507003211169-d6e3db2d7d3b?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'project-3',
    title: 'Real-time Analytics Dashboard',
    description: 'A minimalist dashboard for monitoring AI model performance with live data visualization.',
    technologies: ['Next.js', 'Chart.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1551288048-b9347fcc0b5f?auto=format&fit=crop&w=800&h=600&q=80',
  },
];

const techBadgeVariants: Record<string, string> = {
  'Next.js': 'primary',
  'OpenAI': 'secondary',
  'Tailwind': 'success',
  'React': 'primary',
  'LangChain': 'warning',
  'Chart.js': 'error',
};

export default function Showcase() {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Soluciones
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Casos de Uso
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
              <div className="group relative h-full overflow-hidden rounded-xl border border-gray-200 bg-white/30 dark:border-gray-800 dark:bg-gray-900/30 backdrop-blur-sm transition-all duration-300 hover:border-blue-300 hover:shadow-2xl dark:hover:border-blue-500/50">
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
