import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../../components/AuthCard.jsx';
import Field from '../../components/Field.jsx';
import { api } from '../../services/api.js';
import { isEmail } from '../../services/validate.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setError('Enter a valid email');
    setError('');
    try {
      setResult(await api.post('/auth/forgot-password', { email }));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthCard title="Forgot password" error={error}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Email" type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn btn-primary w-100">Create reset link</button>
      </form>
      {result && (
        <div className="alert alert-info mt-3 mb-0">
          {result.message}.
          {result.resetPath && <div className="mt-2">Demo mode (no email service): <Link to={result.resetPath}>reset your password</Link></div>}
        </div>
      )}
      <p className="small mt-3 mb-0"><Link to="/login">Back to login</Link></p>
    </AuthCard>
  );
}
