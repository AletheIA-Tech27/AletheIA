import { useState } from 'react';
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
    image: '/images/showcase-1.jpg',
  },
  {
    id: 'project-2',
    title: 'Autonomous Customer Support Agent',
    description: 'A conversational AI agent that handles 80% of customer inquiries with zero human intervention.',
    technologies: ['React', 'OpenAI', 'LangChain'],
    image: '/images/showcase-2.jpg',
  },
  {
    id: 'project-3',
    title: 'Real-time Analytics Dashboard',
    description: 'A minimalist dashboard for monitoring AI model performance with live data visualization.',
    technologies: ['Next.js', 'Chart.js', 'Tailwind'],
    image: '/images/showcase-3.jpg',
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
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30">
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon name="star" size="lg" className="text-blue-600 dark:text-blue-400" />
                  </div>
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
