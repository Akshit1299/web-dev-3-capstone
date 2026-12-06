import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.js";
import useForm from "../../hooks/useForm.js";
import AuthCard from "../../components/AuthCard.js";
import Field from "../../components/Field.js";
import { homeFor } from "../../services/format.js";
import { isEmail } from "../../services/validate.js";
function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const { values, bind } = useForm({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return jsx(Navigate, { to: location.state?.from || homeFor(user.role), replace: true });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(values.email) || !values.password) return setError("Enter a valid email and your password");
    setBusy(true);
    setError("");
    try {
      await login(values);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return jsxs(AuthCard, { title: "Log in", error, children: [
    jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [
      jsx(Field, { label: "Email", type: "email", autoComplete: "email", ...bind("email") }),
      jsx(Field, { label: "Password", type: "password", autoComplete: "current-password", ...bind("password") }),
      jsx("button", { className: "btn btn-primary w-100", disabled: busy, children: busy ? "Please wait..." : "Log in" })
    ] }),
    jsxs("div", { className: "d-flex justify-content-between small mt-3", children: [
      jsx(Link, { to: "/forgot-password", children: "Forgot password?" }),
      jsx(Link, { to: "/register", children: "Create account" })
    ] })
  ] });
}
export {
  Login as default
};
