import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { QuoteDialog } from '@/components/QuoteDialog';

export interface QuoteRequest {
  area?: string;
  note?: string;
  productId?: string;
}

interface QuoteContextValue {
  openQuote: (request?: QuoteRequest) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState<QuoteRequest | undefined>(undefined);

  const openQuote = useCallback((next?: QuoteRequest) => {
    setRequest(next);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('cotizar') === '1') {
      setOpen(true);
    }
  }, []);

  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDialog open={open} onOpenChange={setOpen} request={request} />
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider');
  return ctx;
}
