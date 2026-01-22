import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Modal component with Japanese-inspired design
 * Features clean lines, minimal shadows, and elegant borders
 */
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className = '',
}: ModalProps) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Size styles
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay - Sakura inspired - soft pink tint */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-pink-50/80 via-white/90 to-sky-50/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Modal container - airy and light */}
      <div
        className={`relative w-full ${sizes[size]} bg-white/95 backdrop-blur-xl rounded-3xl border border-pink-100/60 shadow-2xl max-h-[90vh] overflow-hidden flex flex-col ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Header - soft sakura pink accent */}
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-pink-100/60 bg-gradient-to-r from-pink-50/50 to-transparent">
            <h2 id="modal-title" className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">
              {title}
            </h2>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-50/50 rounded-xl transition-all duration-300"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  );
};
