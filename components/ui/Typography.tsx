import { TypographyProps } from '@/types/components';
import { cn } from '@/lib/utils';

const variantClasses: Record<NonNullable<TypographyProps['variant']>, string> = {
  h1: 'text-4xl font-bold',
  h2: 'text-3xl font-bold',
  h3: 'text-2xl font-bold',
  h4: 'text-xl font-bold',
  h5: 'text-lg font-bold',
  h6: 'text-base font-bold',
  body: 'text-base',
  caption: 'text-sm',
  overline: 'text-xs uppercase',
};

const colorClasses: Record<NonNullable<TypographyProps['color']>, string> = {
  default: '',
  primary: 'text-orange-500',
  secondary: 'text-gray-600',
  muted: 'text-gray-500',
};

export default function Typography({
  variant = 'body',
  children,
  className,
  color = 'default',
}: TypographyProps) {
  const classes = cn(variantClasses[variant], colorClasses[color], className);

  switch (variant) {
    case 'h1':
      return <h1 className={classes}>{children}</h1>;
    case 'h2':
      return <h2 className={classes}>{children}</h2>;
    case 'h3':
      return <h3 className={classes}>{children}</h3>;
    case 'h4':
      return <h4 className={classes}>{children}</h4>;
    case 'h5':
      return <h5 className={classes}>{children}</h5>;
    case 'h6':
      return <h6 className={classes}>{children}</h6>;
    default:
      return <p className={classes}>{children}</p>;
  }
}
