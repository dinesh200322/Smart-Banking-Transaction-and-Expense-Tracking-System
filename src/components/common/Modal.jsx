import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Reusable Modal Component
 * @param {Object} props
 * @param {boolean} props.isOpen - Is modal visible
 * @param {Function} props.onClose - Triggered when modal is closed
 * @param {string} [props.title] - Modal title string
 * @param {string} [props.size='md'] - sm, md, lg
 * @param {React.ReactNode} [props.footer] - Modal action buttons
 * @param {React.ReactNode} props.children - Modal content
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  size = 'md',
  footer,
  children
}) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-content-box modal-${size}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          {title && <h3 className="modal-title">{title}</h3>}
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
