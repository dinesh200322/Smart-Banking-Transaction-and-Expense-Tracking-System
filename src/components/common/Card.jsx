import React from 'react';

/**
 * Reusable Card component
 * @param {Object} props
 * @param {string} [props.variant='default'] - default, glass, bank, stat
 * @param {string} [props.className=''] - custom styles
 * @param {React.ReactNode} props.children - contents
 * @param {Function} [props.onClick] - optional click trigger
 */
const Card = ({
  variant = 'default',
  className = '',
  children,
  onClick,
  ...rest
}) => {
  let cardClass = 'card';
  if (variant === 'glass') cardClass = 'card card-glass';
  if (variant === 'bank') cardClass = 'card card-bank';
  if (variant === 'stat') cardClass = 'card card-stat';

  if (onClick) {
    cardClass += ' card-hover';
  }

  return (
    <div
      className={`${cardClass} ${className}`}
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Card;
