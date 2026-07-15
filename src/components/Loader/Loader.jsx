// Loader — full-page spinner overlay

import './Loader.css';

/**
 * Loading spinner — shown during async operations
 * @param {string} message - optional loading message
 */
export default function Loader({ message = 'Loading...' }) {
  return (
    <div className="loader-overlay" role="status" aria-label={message}>
      <div className="loader-content">
        <div className="loader-spinner" aria-hidden="true" />
        <span className="loader-message">{message}</span>
      </div>
    </div>
  );
}

/**
 * Inline spinner for buttons or small sections
 */
export function InlineLoader({ size = 20 }) {
  return (
    <span
      className="loader-inline"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
