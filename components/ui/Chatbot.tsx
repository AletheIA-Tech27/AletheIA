'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import Typography from '@/components/ui/Typography';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

const welcomeMessage: Message = {
  id: 'welcome',
  text: '¡Hola! Soy la IA de AletheIA. ¿En qué te puedo ayudar hoy sobre desarrollo web o automatización?',
  isUser: false,
};

const botResponses: Record<string, string> = {
  default:
    'En AletheIA construimos soluciones de desarrollo web de alto rendimiento con Next.js, diseño minimalista premium e integración de modelos de IA a la medida. ¿Te gustaría saber más sobre alguno de nuestros servicios?',
  nextjs:
    'Desarrollamos sitios y aplicaciones Next.js ultra rápidos, escalables y optimizados para conversión. Utilizamos arquitectura limpia, ISR y Server Components para el máximo rendimiento.',
  design:
    'Nuestro enfoque de diseño minimalista se centra en interfaces geométricas, limpias y orientadas a la experiencia de usuario. Cada detalle está pensado para maximizar la conversión.',
  ai:
    'Integramos modelos de IA personalizados: chatbots, agentes autónomos y workflows inteligentes. Conectamos OpenAI, LangChain y modelos propios para automatizar procesos complejos.',
  timeline:
    'Un sitio web corporativo típico toma 2-4 semanas. Aplicaciones con integración de IA suelen tardar 6-12 semanas. Te proporcionamos un cronograma detallado en la fase de descubrimiento.',
  contact:
    '¡Perfecto! Haz clic en "Iniciar proyecto" en cualquier sección de la página y nuestro equipo te contactará para una consulta gratuita.',
};

const getBotResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase();
  if (msg.includes('next') || msg.includes('web') || msg.includes('sitio') || msg.includes('aplicación')) {
    return botResponses.nextjs;
  }
  if (msg.includes('diseño') || msg.includes('ui') || msg.includes('ux') || msg.includes('interfaz')) {
    return botResponses.design;
  }
  if (msg.includes('ia') || msg.includes('inteligencia') || msg.includes('automatización') || msg.includes('chatbot')) {
    return botResponses.ai;
  }
  if (msg.includes('tiempo') || msg.includes('plazo') || msg.includes('cuánto')) {
    return botResponses.timeline;
  }
  if (msg.includes('contacto') || msg.includes('contactar') || msg.includes('empezar') || msg.includes('inicio')) {
    return botResponses.contact;
  }
  return botResponses.default;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isUser: false,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-blue-500/40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            '0 0 0 0px rgba(59, 130, 246, 0.5)',
            '0 0 0 8px rgba(59, 130, 246, 0)',
            '0 0 0 0px rgba(59, 130, 246, 0)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Toggle chatbot"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name="x" size="lg" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name="star" size="lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 mx-4 w-full max-w-sm"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex h-[500px] flex-col rounded-xl border border-gray-200 bg-gray-900/80 text-gray-100 shadow-2xl backdrop-blur-md dark:border-gray-700">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600">
                    <Icon name="star" size="sm" />
                  </div>
                  <div>
                    <Typography variant="body" className="font-semibold">
                      AletheIA Bot
                    </Typography>
                    <Typography variant="caption" color="muted">
                      IA en línea
                    </Typography>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-200"
                  aria-label="Close chat"
                >
                  <Icon name="x" size="sm" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      'max-w-[80%] rounded-lg px-3 py-2 text-sm',
                      message.isUser
                        ? 'ml-auto bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-200',
                    )}
                  >
                    {message.text}
                  </div>
                ))}
                {isTyping && (
                  <div className="max-w-[80%] rounded-lg bg-gray-800 px-3 py-2 text-sm text-gray-200">
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0ms]"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]"></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-700 p-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Icon name="check" size="sm" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
