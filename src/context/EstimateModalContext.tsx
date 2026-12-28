import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type EstimateServiceType = 'Handwritten Record' | 'Assignment' | 'Other service';

export interface EstimatePrefill {
  serviceType?: EstimateServiceType;
  course?: string;
  subject?: string;
  additionalRequirements?: string;
}

interface EstimateModalContextValue {
  isOpen: boolean;
  prefill: EstimatePrefill;
  openEstimateModal: (prefill?: EstimatePrefill) => void;
  closeEstimateModal: () => void;
}

const EstimateModalContext = createContext<EstimateModalContextValue | null>(null);

export function EstimateModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<EstimatePrefill>({});

  const openEstimateModal = useCallback((nextPrefill?: EstimatePrefill) => {
    setPrefill(nextPrefill ?? {});
    setIsOpen(true);
  }, []);

  const closeEstimateModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EstimateModalContext.Provider
      value={{ isOpen, prefill, openEstimateModal, closeEstimateModal }}
    >
      {children}
    </EstimateModalContext.Provider>
  );
}

export function useEstimateModal() {
  const ctx = useContext(EstimateModalContext);
  if (!ctx) {
    throw new Error('useEstimateModal must be used inside EstimateModalProvider');
  }
  return ctx;
}
