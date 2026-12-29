import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function BorderBeam({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('beam-card', className)}>{children}</div>;
}
