import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import api from '../utils/api';

const Register = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [email, setEmail] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/auth/register', data);
      setEmail(data.email);
      setShowOTP(true);
      toast.success('OTP sent to your email');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (e) => {
    e.preventDefault();
    const otp = e.target.otp.value;
    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', { email, otp });
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      toast.success('Account verified!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Create Account" url="/register" />
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="card-luxury p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <img src="/logo.png" alt="Maa Durga Collection" className="h-16 mx-auto mb-4" />
            <h1 className="font-playfair text-2xl">{showOTP ? 'Verify Email' : 'Create Account'}</h1>
          </div>

          {!showOTP ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input {...register('firstName', { required: true })} placeholder="First Name" className="input-luxury" />
                <input {...register('lastName')} placeholder="Last Name" className="input-luxury" />
              </div>
              <input {...register('email', { required: true })} type="email" placeholder="Email" className="input-luxury" />
              <input {...register('phone')} placeholder="Phone" className="input-luxury" />
              <input {...register('password', { required: true, minLength: 6 })} type="password" placeholder="Password" className="input-luxury" />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          ) : (
            <form onSubmit={verifyOTP} className="space-y-4">
              <p className="text-sm text-center text-dark/60">Enter the 6-digit code sent to {email}</p>
              <input name="otp" required maxLength={6} placeholder="000000" className="input-luxury text-center text-2xl tracking-[0.5em]" />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Verifying...' : 'Verify'}
              </button>
            </form>
          )}

          <p className="text-center text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
