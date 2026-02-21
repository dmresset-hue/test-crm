import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (e) {
      setError(e.response?.data?.error?.message || 'Login failed');
    }
  };

  return (
    <div className="page" style={{ maxWidth: 420, margin: '40px auto' }}>
      <form className="card grid" onSubmit={onSubmit}>
        <h2>Real Estate CRM Login</h2>
        <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <span style={{ color: 'crimson' }}>{error}</span>}
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}
