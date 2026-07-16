import React from 'react';

/**
 * Reusable Loader Component
 * @param {Object} props
 * @param {boolean} [props.fullPage=false] - Whether it covers the entire screen
 * @param {string} [props.text='Processing transaction securely...'] - Loading text message
 */
const Loader = ({ fullPage = false, text = 'Processing transaction securely...' }) => {
  if (fullPage) {
    return (
      <div className="loader-fullpage">
        <div className="loader-box">
          <div className="premium-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-core"></div>
          </div>
          <p className="loader-text">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="loader-inline">
      <div className="premium-spinner small">
        <div className="spinner-ring"></div>
        <div className="spinner-core"></div>
      </div>
      {text && <span className="loader-text-inline">{text}</span>}
    </div>
  );
};

export default Loader;
