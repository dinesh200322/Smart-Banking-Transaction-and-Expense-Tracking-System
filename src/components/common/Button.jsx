import React from 'react';

/**
 * Reusable Button Component
 * @param {Object} props
 * @param {string} [props.type='button'] - Button HTML type
 * @param {string} [props.variant='primary'] - primary, secondary, outline, success, danger, warning, text
 * @param {boolean} [props.loading=false] - loading state
 * @param {boolean} [props.disabled=false] - disabled state
 * @param {React.ReactNode} [props.icon] - Icon component
 * @param {string} [props.className=''] - custom className
 * @param {Function} [props.onClick] - click handler
 * @param {React.ReactNode} props.children - button label/content
 */
const Button = ({
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  className = '',
  onClick,
  children,
  ...rest
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const loadingClass = loading ? 'btn-loading' : '';
  
  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${loadingClass} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {loading && (
        <span className="btn-spinner" aria-hidden="true"></span>
      )}
      {!loading && icon && <span className="btn-icon">{icon}</span>}
      <span className="btn-text">{children}</span>
    </button>
  );
};

export default Button;
