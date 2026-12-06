import { jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import useAction from "../hooks/useAction.js";
import { useToast } from "../context/ToastContext.js";
import Field from "./Field.js";
import { api, setToken } from "../services/api.js";
import { isStrongPassword, PASSWORD_HINT } from "../services/validate.js";
const blank = { currentPassword: "", newPassword: "" };
function PasswordForm() {
  const toast = useToast();
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm(blank);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isStrongPassword(values.newPassword)) return toast.error(`New password: ${PASSWORD_HINT}`);
    run(async () => {
      const data = await api.put("/auth/change-password", values);
      setToken(data.token);
      setValues(blank);
    }, "Password changed");
  };
  return jsxs("form", { className: "card p-3", onSubmit: handleSubmit, children: [
    jsx("h3", { className: "h6", children: "Change password" }),
    jsx(Field, { label: "Current password", type: "password", required: true, ...bind("currentPassword") }),
    jsx(Field, { label: "New password", type: "password", required: true, placeholder: PASSWORD_HINT, ...bind("newPassword") }),
    jsx("button", { className: "btn btn-outline-primary align-self-start", disabled: busy, children: "Change password" })
  ] });
}
export {
  PasswordForm as default
};
