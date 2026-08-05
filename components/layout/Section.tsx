import { SectionProps } from '@/types/components';
import { cn } from '@/lib/utils';

const paddingClasses: Record<NonNullable<SectionProps['padding']>, string> = {
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
  xl: 'py-16',
};

const backgroundClasses: Record<NonNullable<SectionProps['background']>, string> = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  primary: 'bg-blue-600',
  secondary: 'bg-gray-900',
};

export default function Section({
  children,
  className,
  padding = 'md',
  background = 'white',
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(paddingClasses[padding], backgroundClasses[background], className)}
    >
      {children}
    </section>
  );
}
