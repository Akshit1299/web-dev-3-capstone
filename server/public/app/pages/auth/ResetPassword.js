import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AuthCard from "../../components/AuthCard.js";
import Field from "../../components/Field.js";
import useForm from "../../hooks/useForm.js";
import { useToast } from "../../context/ToastContext.js";
import { api } from "../../services/api.js";
import { isStrongPassword, PASSWORD_HINT } from "../../services/validate.js";
function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { values, bind } = useForm({ password: "", confirm: "" });
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStrongPassword(values.password)) return setError(`Password: ${PASSWORD_HINT}`);
    if (values.password !== values.confirm) return setError("Passwords do not match");
    try {
      const data = await api.post(`/auth/reset-password/${token}`, { password: values.password });
      toast.success(data.message);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };
  return jsx(AuthCard, { title: "Set a new password", error, children: jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [
    jsx(Field, { label: "New password", type: "password", ...bind("password") }),
    jsx(Field, { label: "Confirm password", type: "password", ...bind("confirm") }),
    jsx("button", { className: "btn btn-primary w-100", children: "Update password" })
  ] }) });
}
export {
  ResetPassword as default
};
