import React from 'react';

export default function ToastContainer({ toasts }) {
  return (
    <div id="toast-container" className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast toast-${toast.type}${toast.visible ? ' show' : ''}`}
          role="alert"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
