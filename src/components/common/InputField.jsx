import React from 'react';

/**
 * Reusable Input Field component
 * @param {Object} props
 * @param {string} props.id - input element id
 * @param {string} [props.label] - input label text
 * @param {string} [props.type='text'] - input element type (text, password, number, email, date)
 * @param {string} [props.placeholder=''] - input placeholder
 * @param {string|number} [props.value] - input value
 * @param {Function} props.onChange - input value change handler
 * @param {React.ReactNode} [props.icon] - input left icon
 * @param {string} [props.error] - validation error string
 * @param {string} [props.className=''] - custom styles
 * @param {boolean} [props.required=false] - required field
 */
const InputField = ({
  id,
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  icon,
  error,
  className = '',
  required = false,
  ...rest
}) => {
  return (
    <div className={`form-group ${error ? 'has-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="input-container">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          id={id}
          type={type}
          className={`form-control ${icon ? 'has-icon' : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...rest}
        />
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default InputField;
