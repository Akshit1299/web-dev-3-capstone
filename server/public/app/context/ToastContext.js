import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
const ToastContext = createContext(null);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const remove = (id) => setToasts((list) => list.filter((item) => item.id !== id));
  const show = useCallback((message, type) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => remove(id), 4e3);
  }, []);
  const value = useMemo(
    () => ({ success: (message) => show(message, "success"), error: (message) => show(message, "danger") }),
    [show]
  );
  return jsxs(ToastContext.Provider, { value, children: [
    children,
    jsx("div", { className: "toast-area", "aria-live": "polite", children: toasts.map((toast) => jsxs("div", { className: `alert alert-${toast.type} alert-dismissible shadow-sm`, children: [
      toast.message,
      jsx("button", { type: "button", className: "btn-close", "aria-label": "Close", onClick: () => remove(toast.id) })
    ] }, toast.id)) })
  ] });
}
const useToast = () => useContext(ToastContext);
export {
  ToastProvider,
  useToast
};
