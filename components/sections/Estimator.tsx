import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '@/components/layout/Container';
import Typography from '@/components/ui/Typography';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';

interface EstimatorOption {
  id: string;
  label: string;
  value: string;
  priceModifier: number;
}

interface EstimatorStep {
  id: string;
  title: string;
  description: string;
  options: EstimatorOption[];
}

const estimatorSteps: EstimatorStep[] = [
  {
    id: 'site-type',
    title: 'Tipo de sitio',
    description: '¿Qué tipo de plataforma necesitas?',
    options: [
      { id: 'landing', label: 'Landing Page', value: 'landing', priceModifier: 0 },
      { id: 'corporate', label: 'Sitio Corporativo', value: 'corporate', priceModifier: 1 },
      { id: 'ecommerce', label: 'E-commerce', value: 'ecommerce', priceModifier: 2 },
      { id: 'webapp', label: 'Aplicación Web', value: 'webapp', priceModifier: 3 },
    ],
  },
  {
    id: 'features',
    title: 'Funcionalidades',
    description: '¿Qué funcionalidades deseas incluir?',
    options: [
      { id: 'basic', label: 'Básicas (formulario, blog)', value: 'basic', priceModifier: 0 },
      { id: 'advanced', label: 'Avanzadas (automatización, sistemas inteligentes)', value: 'advanced', priceModifier: 1 },
      { id: 'full', label: 'Completas (e-commerce + automatización + analítica)', value: 'full', priceModifier: 2 },
    ],
  },
  {
    id: 'timeline',
    title: 'Tiempo de entrega',
    description: '¿Cuándo necesitas el lanzamiento?',
    options: [
      { id: 'flexible', label: 'Flexible (2-4 semanas)', value: 'flexible', priceModifier: 0 },
      { id: 'urgent', label: 'Urgente (1-2 semanas)', value: 'urgent', priceModifier: 1 },
    ],
  },
];

const basePrice = 99;
const pricePerModifier = 50;
const baseTime = 2;
const timePerModifier = 1;

export default function Estimator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (stepId: string, option: EstimatorOption) => {
    setSelections((prev) => ({ ...prev, [stepId]: option.value }));
  };

  const handleNext = () => {
    if (currentStep < estimatorSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
    } else if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelections({});
    setShowResult(false);
  };

  const calculateEstimate = () => {
    let totalModifiers = 0;
    Object.values(selections).forEach((value) => {
      estimatorSteps.forEach((step) => {
        const option = step.options.find((o) => o.value === value);
        if (option) {
          totalModifiers += option.priceModifier;
        }
      });
    });

    const minPrice = basePrice + totalModifiers * pricePerModifier;
    const maxPrice = minPrice + 100;
    const minTime = baseTime + totalModifiers * timePerModifier;
    const maxTime = minTime + 2;

    return {
      minPrice,
      maxPrice,
      minTime,
      maxTime,
    };
  };

  const estimate = calculateEstimate();

  const handleRequestProposal = () => {
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white dark:bg-gray-950 py-16 md:py-24">
      <Container maxWidth="7xl">
        <motion.div
          className="flex flex-col items-center gap-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Typography variant="overline" color="muted" className="tracking-wider">
            Cotizador Interactivo
          </Typography>
          <Typography variant="h2" className="text-3xl font-bold sm:text-4xl">
            Estima tu proyecto en 3 pasos
          </Typography>
          <Typography variant="body" color="muted" className="max-w-2xl">
            Responde tres preguntas rápidas y obtén un estimado de presupuesto y tiempo para tu plataforma digital.
          </Typography>
        </motion.div>

        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="steps"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="space-y-6"
              >
                {/* Progress Bar */}
                <div className="flex items-center justify-between mb-6">
                  {estimatorSteps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <motion.div
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-300',
                          index <= currentStep
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
                        )}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: index === currentStep ? 1.1 : 1 }}
                      >
                        {index + 1}
                      </motion.div>
                      {index < estimatorSteps.length - 1 && (
                        <div
                          className={cn(
                            'ml-2 h-1 w-12 transition-colors duration-300',
                            index < currentStep
                              ? 'bg-orange-500'
                              : 'bg-gray-200 dark:bg-gray-700',
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Step Content */}
                <div className="space-y-4">
                  <Typography variant="h4" className="text-center">
                    {estimatorSteps[currentStep].title}
                  </Typography>
                  <Typography variant="body" color="muted" className="text-center">
                    {estimatorSteps[currentStep].description}
                  </Typography>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {estimatorSteps[currentStep].options.map((option) => (
                      <motion.button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelect(estimatorSteps[currentStep].id, option)}
                        className={cn(
                          'rounded-lg border-2 border-gray-200 bg-white px-4 py-3 text-left text-sm font-medium text-gray-700 transition-all duration-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300',
                          selections[estimatorSteps[currentStep].id] === option.value &&
                            'border-orange-500 bg-orange-50/50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300',
                        )}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {option.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between pt-4">
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                  >
                    Anterior
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleNext}
                    disabled={!selections[estimatorSteps[currentStep].id]}
                  >
                    {currentStep === estimatorSteps.length - 1 ? 'Ver resultado' : 'Siguiente'}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="text-center space-y-6"
                >
                  <div className="rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 p-8">
                    <Typography variant="h3" className="mb-4">
                      Estimado de tu proyecto
                    </Typography>
                    <div className="space-y-4">
                      <div>
                        <Typography variant="overline" color="muted" className="tracking-wider">
                          Presupuesto estimado
                        </Typography>
                        <Typography variant="h2" className="text-3xl font-bold text-orange-500">
                          ${estimate.minPrice} - ${estimate.maxPrice}
                        </Typography>
                      </div>
                      <div>
                        <Typography variant="overline" color="muted" className="tracking-wider">
                          Tiempo de entrega
                        </Typography>
                        <Typography variant="h4">
                          {estimate.minTime} - {estimate.maxTime} semanas
                        </Typography>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row justify-center">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                      <Button variant="primary" size="lg" onClick={handleRequestProposal}>
                        Solicitar esta propuesta
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                      <Button variant="outline" size="lg" onClick={handleReset}>
                        Recalcular
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )
            }
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
