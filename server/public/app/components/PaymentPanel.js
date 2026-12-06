import { jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import Field from "./Field.js";
import { money } from "../services/format.js";
function PaymentPanel({ amount, busy, onPay }) {
  const { values, bind } = useForm({ method: "test-upi", outcome: "success" });
  const handleSubmit = (e) => {
    e.preventDefault();
    onPay(values);
  };
  return jsxs("form", { className: "card border-warning p-3 mb-3", onSubmit: handleSubmit, children: [
    jsx("h3", { className: "h6", children: "Test payment (simulation)" }),
    jsx("p", { className: "small text-muted", children: "No real money moves and no card details are asked for or stored." }),
    jsx(Field, { label: "Method", as: "select", options: [["test-upi", "Test UPI"], ["test-card", "Test card"], ["test-netbanking", "Test net banking"]], ...bind("method") }),
    jsx(Field, { label: "Simulate result", as: "select", options: [["success", "Successful payment"], ["failure", "Failed payment"]], ...bind("outcome") }),
    jsxs("button", { className: "btn btn-warning", disabled: busy, children: [
      "Pay ",
      money(amount),
      " (test)"
    ] })
  ] });
}
export {
  PaymentPanel as default
};
