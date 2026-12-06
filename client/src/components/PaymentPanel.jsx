import useForm from '../hooks/useForm.js';
import Field from './Field.jsx';
import { money } from '../services/format.js';

export default function PaymentPanel({ amount, busy, onPay }) {
  const { values, bind } = useForm({ method: 'test-upi', outcome: 'success' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onPay(values);
  };

  return (
    <form className="card border-warning p-3 mb-3" onSubmit={handleSubmit}>
      <h3 className="h6">Test payment (simulation)</h3>
      <p className="small text-muted">No real money moves and no card details are asked for or stored.</p>
      <Field label="Method" as="select" options={[['test-upi', 'Test UPI'], ['test-card', 'Test card'], ['test-netbanking', 'Test net banking']]} {...bind('method')} />
      <Field label="Simulate result" as="select" options={[['success', 'Successful payment'], ['failure', 'Failed payment']]} {...bind('outcome')} />
      <button className="btn btn-warning" disabled={busy}>Pay {money(amount)} (test)</button>
    </form>
  );
}
