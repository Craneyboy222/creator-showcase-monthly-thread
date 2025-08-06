import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { CSSTransition } from 'react-transition-group';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <CSSTransition in={isOpen} timeout={300} classNames="drawer" unmountOnExit>
      <div className="fixed inset-0 flex z-50">
        <div className="fixed inset-0 bg-black opacity-50" onClick={onClose}></div>
        <div
          role="dialog"
          aria-modal="true"
          className="relative bg-white w-80 max-w-full h-full shadow-xl overflow-auto"
        >
          <button
            aria-label="Close drawer"
            className="absolute top-0 right-0 m-4 text-gray-600 hover:text-gray-900"
            onClick={onClose}
          >
            <FaTimes />
          </button>
          <div className="p-4">{children}</div>
        </div>
      </div>
    </CSSTransition>
  );
};

export default Drawer;