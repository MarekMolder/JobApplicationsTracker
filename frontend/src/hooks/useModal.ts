import { useState, useEffect } from 'react';

/**
 * Custom hook for managing modal open/close state
 * Also handles ESC key to close modal
 * 
 * @param initialOpen - Initial state of the modal (default: false)
 * @returns Object containing isOpen state and functions to open/close/toggle modal
 */
export const useModal = (initialOpen: boolean = false) => {
  const [isOpen, setIsOpen] = useState<boolean>(initialOpen);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeModal();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  /**
   * Open the modal
   */
  const openModal = () => {
    setIsOpen(true);
  };

  /**
   * Close the modal
   */
  const closeModal = () => {
    setIsOpen(false);
  };

  /**
   * Toggle the modal state
   */
  const toggleModal = () => {
    setIsOpen((prev) => !prev);
  };

  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal,
  };
};
