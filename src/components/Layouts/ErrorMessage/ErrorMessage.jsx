import React from 'react';

export default function ErrorMessage({
  title = 'Error',
  message,
  onRetry,
  actionLabel = 'Try again'
}) {
  return (
    <div
      role="alert"
      className="alert text-center shadow-sm"
      style={{
        background: '#fff',
        color: '#842029',
        border: '1px solid #f5c2c7',
        borderLeft: '6px solid #dc3545',
        borderRadius: 12,
        padding: 20,
        maxWidth: 720,
        margin: '0 auto'
      }}
    >
      <div
        className="mx-auto d-flex align-items-center justify-content-center mb-2"
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: '#f8d7da',
          color: '#dc3545',
          fontSize: 20
        }}
      >
        <i className="fas fa-exclamation-circle" />
      </div>

      <h5 className="mb-1" style={{ color: '#b02a37' }}>{title}</h5>

      {message && (
        <div className="mx-auto" style={{ maxWidth: 560 }}>
          {message}
        </div>
      )}

      {onRetry && (
        <div className="mt-3">
          <button
            onClick={onRetry}
            className="btn btn-sm"
            style={{
              background: '#dc3545',
              color: '#fff',
              borderRadius: 10,
              padding: '8px 14px',
              border: 'none'
            }}
          >
            <i className="fas fa-sync-alt me-2" />
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}