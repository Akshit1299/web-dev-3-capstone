import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import useForm from '../../hooks/useForm.js';
import AuthCard from '../../components/AuthCard.jsx';
import Field from '../../components/Field.jsx';
import { homeFor } from '../../services/format.js';
import { isEmail, isStrongPassword, PASSWORD_HINT } from '../../services/validate.js';

export default function Register() {
  const { user, register } = useAuth();
  const { values, bind } = useForm({ name: '', email: '', password: '', confirm: '', role: 'traveller' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={homeFor(user.role)} replace />;

  const check = () => {
    if (values.name.trim().length < 2) return 'Enter your name';
    if (!isEmail(values.email)) return 'Enter a valid email';
    if (!isStrongPassword(values.password)) return `Password: ${PASSWORD_HINT}`;
    if (values.password !== values.confirm) return 'Passwords do not match';
    return '';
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

  return (
    <AuthCard title="Create your account" error={error}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Full name or business name" {...bind('name')} />
        <Field label="Email" type="email" {...bind('email')} />
        <Field label="Password" type="password" placeholder={PASSWORD_HINT} {...bind('password')} />
        <Field label="Confirm password" type="password" {...bind('confirm')} />
        <Field label="I am a" as="select" options={[['traveller', 'Traveller'], ['partner', 'Travel partner / service provider']]} {...bind('role')} />
        <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Please wait...' : 'Register'}</button>
      </form>
      <p className="small mt-3 mb-0">Already registered? <Link to="/login">Log in</Link></p>
    </AuthCard>
  );
}
