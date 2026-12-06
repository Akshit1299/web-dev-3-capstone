import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AuthCard from '../../components/AuthCard.jsx';
import Field from '../../components/Field.jsx';
import useForm from '../../hooks/useForm.js';
import { useToast } from '../../context/ToastContext.jsx';
import { api } from '../../services/api.js';
import { isStrongPassword, PASSWORD_HINT } from '../../services/validate.js';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { values, bind } = useForm({ password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStrongPassword(values.password)) return setError(`Password: ${PASSWORD_HINT}`);
    if (values.password !== values.confirm) return setError('Passwords do not match');
    try {
      const data = await api.post(`/auth/reset-password/${token}`, { password: values.password });
      toast.success(data.message);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthCard title="Set a new password" error={error}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="New password" type="password" {...bind('password')} />
        <Field label="Confirm password" type="password" {...bind('confirm')} />
        <button className="btn btn-primary w-100">Update password</button>
      </form>
    </AuthCard>
  );
}
