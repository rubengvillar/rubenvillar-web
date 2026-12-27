import { ReactNode } from 'react';
// Mock de Button para evitar errores de importación en React si el componente del DS falla en este contexto
const Button = ({ children, onClick, variant, className }: any) => (
  <button 
    onClick={onClick} 
    className={`px-4 py-2 rounded transition-colors ${variant === 'ghost' ? 'hover:bg-muted' : 'bg-primary text-primary-foreground'} ${className}`}
  >
    {children}
  </button>
);

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-background rounded-xl p-6 w-full max-w-lg shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>Cerrar</Button>
        </div>
        {children}
      </div>
    </div>
  );
}
