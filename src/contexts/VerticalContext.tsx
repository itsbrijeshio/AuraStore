import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Vertical } from '../types';

interface VerticalContextType {
  vertical: Vertical;
  setVertical: (vertical: Vertical) => void;
  accentColor: string;
}

const VerticalContext = createContext<VerticalContextType | null>(null);

export const VerticalProvider = ({ children }: { children: ReactNode }) => {
  const [vertical, setVertical] = useState<Vertical>('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-vertical', vertical);
  }, [vertical]);

  const accentColor = vertical === 'fashion' ? '#C9A84C' : '#3B82F6';

  return (
    <VerticalContext.Provider value={{ vertical, setVertical, accentColor }}>
      <div className="transition-colors duration-500 ease-in-out">
        {children}
      </div>
    </VerticalContext.Provider>
  );
};

export const useVertical = () => {
  const context = useContext(VerticalContext);
  if (!context) throw new Error('useVertical must be used within a VerticalProvider');
  return context;
};
