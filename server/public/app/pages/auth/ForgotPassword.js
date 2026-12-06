import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../../components/AuthCard.js";
import Field from "../../components/Field.js";
import { api } from "../../services/api.js";
import { isEmail } from "../../services/validate.js";
function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setError("Enter a valid email");
    setError("");
    try {
      setResult(await api.post("/auth/forgot-password", { email }));
    } catch (err) {
      setError(err.message);
    }
  };
  return jsxs(AuthCard, { title: "Forgot password", error, children: [
    jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [
      jsx(Field, { label: "Email", type: "email", name: "email", value: email, onChange: (e) => setEmail(e.target.value) }),
      jsx("button", { className: "btn btn-primary w-100", children: "Create reset link" })
    ] }),
    result && jsxs("div", { className: "alert alert-info mt-3 mb-0", children: [
      result.message,
      ".",
      result.resetPath && jsxs("div", { className: "mt-2", children: [
        "Demo mode (no email service): ",
        jsx(Link, { to: result.resetPath, children: "reset your password" })
      ] })
    ] }),
    jsx("p", { className: "small mt-3 mb-0", children: jsx(Link, { to: "/login", children: "Back to login" }) })
  ] });
}
export {
  ForgotPassword as default
};
