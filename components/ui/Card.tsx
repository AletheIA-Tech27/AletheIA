import { CardProps } from '@/types/components';
import { cn } from '@/lib/utils';

export default function Card({ title, children, footer, className, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border bg-white shadow-sm',
        onClick && 'cursor-pointer',
        className,
      )}
      onClick={onClick}
    >
      {title && (
        <div className="border-b px-6 py-4">
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
      )}
      <div className="px-6 py-4">{children}</div>
      {footer && <div className="border-t px-6 py-4">{footer}</div>}
    </div>
  );
}
