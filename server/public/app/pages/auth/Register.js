import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.js";
import useForm from "../../hooks/useForm.js";
import AuthCard from "../../components/AuthCard.js";
import Field from "../../components/Field.js";
import { homeFor } from "../../services/format.js";
import { isEmail, isStrongPassword, PASSWORD_HINT } from "../../services/validate.js";
function Register() {
  const { user, register } = useAuth();
  const { values, bind } = useForm({ name: "", email: "", password: "", confirm: "", role: "traveller" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return jsx(Navigate, { to: homeFor(user.role), replace: true });
  const check = () => {
    if (values.name.trim().length < 2) return "Enter your name";
    if (!isEmail(values.email)) return "Enter a valid email";
    if (!isStrongPassword(values.password)) return `Password: ${PASSWORD_HINT}`;
    if (values.password !== values.confirm) return "Passwords do not match";
    return "";
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = check();
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      const { confirm, ...form } = values;
      await register(form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return jsxs(AuthCard, { title: "Create your account", error, children: [
    jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [
      jsx(Field, { label: "Full name or business name", ...bind("name") }),
      jsx(Field, { label: "Email", type: "email", ...bind("email") }),
      jsx(Field, { label: "Password", type: "password", placeholder: PASSWORD_HINT, ...bind("password") }),
      jsx(Field, { label: "Confirm password", type: "password", ...bind("confirm") }),
      jsx(Field, { label: "I am a", as: "select", options: [["traveller", "Traveller"], ["partner", "Travel partner / service provider"]], ...bind("role") }),
      jsx("button", { className: "btn btn-primary w-100", disabled: busy, children: busy ? "Please wait..." : "Register" })
    ] }),
    jsxs("p", { className: "small mt-3 mb-0", children: [
      "Already registered? ",
      jsx(Link, { to: "/login", children: "Log in" })
    ] })
  ] });
}
export {
  Register as default
};
