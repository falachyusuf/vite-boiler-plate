import { cn } from '@/lib/utils';
import type { SectionProps } from './ui';

const Section = ({ children, size, className }: SectionProps) => {
  return (
    <div
      className={cn(
        'px-8 sm:px-12 py-4 sm:py-6 transition-all duration-300',
        size === 'full' ? 'max-w-full' : size === 'large' ? 'max-w-6xl' : size === 'medium' ? 'max-w-2xl' : 'max-w-3xl',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Section;
