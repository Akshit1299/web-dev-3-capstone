import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = (id) => setToasts((list) => list.filter((item) => item.id !== id));

  const show = useCallback((message, type) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => remove(id), 4000);
  }, []);

  const value = useMemo(
    () => ({ success: (message) => show(message, 'success'), error: (message) => show(message, 'danger') }),
    [show]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-area" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`alert alert-${toast.type} alert-dismissible shadow-sm`}>
            {toast.message}
            <button type="button" className="btn-close" aria-label="Close" onClick={() => remove(toast.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
