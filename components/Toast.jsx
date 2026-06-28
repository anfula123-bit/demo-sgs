'use client';

/**
 * Toast.jsx
 * Lightweight toast notification system.
 * Usage: wrap app in <ToastProvider> then use useToast() hook.
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/* ── Context ──────────────────────────────────────────────────── */
const ToastContext = createContext(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

/* ── Individual Toast Item ─────────────────────────────────────── */
function ToastItem({ toast, onRemove }) {
  const [exiting, setExiting] = useState(false);

  // Auto-dismiss
  useEffect(() => {
    const timeout = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 320);
    }, toast.duration ?? 3500);
    return () => clearTimeout(timeout);
  }, [toast, onRemove]);

  const handleClose = useCallback(() => {
    setExiting(true);
    setTimeout(() => onRemove(toast.id), 320);
  }, [toast.id, onRemove]);

  const icons = {
    success: <CheckCircle2 size={18} />,
    error:   <AlertCircle  size={18} />,
    info:    <Info         size={18} />,
  };

  return (
    <div
      className={`toast toast-${toast.type ?? 'info'} ${exiting ? 'exiting' : ''}`}
      role="alert"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="toast-icon">{icons[toast.type ?? 'info']}</div>
      <div className="toast-body">
        {toast.title   && <p className="toast-title">{toast.title}</p>}
        {toast.message && <p className="toast-message">{toast.message}</p>}
      </div>
      <button
        className="toast-close"
        onClick={handleClose}
        aria-label="Tutup notifikasi"
      >
        <X size={16} />
      </button>
    </div>
  );
}

/* ── Provider ─────────────────────────────────────────────────── */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type = 'info', title, message, duration }) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, title, message, duration }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}

      {/* Toast container (portal-like, always at the top level) */}
      <div className="toast-container" aria-label="Notifikasi" role="region">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
