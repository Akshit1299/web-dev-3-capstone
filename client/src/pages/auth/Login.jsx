import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import useForm from '../../hooks/useForm.js';
import AuthCard from '../../components/AuthCard.jsx';
import Field from '../../components/Field.jsx';
import { homeFor } from '../../services/format.js';
import { isEmail } from '../../services/validate.js';

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const { values, bind } = useForm({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={location.state?.from || homeFor(user.role)} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(values.email) || !values.password) return setError('Enter a valid email and your password');
    setBusy(true);
    setError('');
    try {
      await login(values);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthCard title="Log in" error={error}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Email" type="email" autoComplete="email" {...bind('email')} />
        <Field label="Password" type="password" autoComplete="current-password" {...bind('password')} />
        <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Please wait...' : 'Log in'}</button>
      </form>
      <div className="d-flex justify-content-between small mt-3">
        <Link to="/forgot-password">Forgot password?</Link>
        <Link to="/register">Create account</Link>
      </div>
    </AuthCard>
  );
}
