import { ContainerProps } from '@/types/components';
import { cn } from '@/lib/utils';

const maxWidthClasses: Record<NonNullable<ContainerProps['maxWidth']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '7xl': 'max-w-7xl',
  full: 'max-w-full',
};

export default function Container({ children, className, maxWidth = 'lg' }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-4', maxWidthClasses[maxWidth], className)}>
      {children}
    </div>
  );
}
