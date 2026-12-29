import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagicCardProps {
  children: ReactNode;
  className?: string;
}

export function MagicCard({ children, className }: MagicCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty('--mx', `${x}%`);
    node.style.setProperty('--my', `${y}%`);
  }, []);

  return (
    <div ref={ref} className={cn('magic-card', className)} onMouseMove={handleMove}>
      {children}
    </div>
  );
}
