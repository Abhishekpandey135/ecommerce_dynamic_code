import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      if (!['admin', 'manager', 'staff'].includes(data.user.role)) {
        toast.error('Access denied. Admin credentials required.');
        return;
      }
      localStorage.setItem('adminToken', data.accessToken);
      toast.success('Welcome to Admin Portal');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <img src="/logo.png" alt="BohoBlockPrinted" className="h-16 mx-auto mb-4" />
        <h1 className="font-playfair text-2xl text-center mb-6">Admin Portal</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Admin Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
            required
          />
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-3 rounded text-sm font-medium hover:bg-gold transition-colors">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
