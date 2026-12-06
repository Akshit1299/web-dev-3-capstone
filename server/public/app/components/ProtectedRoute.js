import { jsx } from "react/jsx-runtime";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import Loader from "./Loader.js";
import ErrorMessage from "./ErrorMessage.js";
function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return jsx(Loader, {});
  if (!user) return jsx(Navigate, { to: "/login", replace: true, state: { from: location.pathname } });
  if (roles && !roles.includes(user.role)) {
    return jsx("div", { className: "container py-5", children: jsx(ErrorMessage, { message: "You do not have permission to view this page" }) });
  }
  return children;
}
export {
  ProtectedRoute as default
};
