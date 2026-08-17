import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import { loginUser } from '../store/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await dispatch(loginUser(data)).unwrap();
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Login" url="/login" />
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="card-luxury p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <img src="/logo.png" alt="Maa Durga Collection" className="h-16 mx-auto mb-4" />
            <h1 className="font-playfair text-2xl">Welcome Back</h1>
            <p className="text-sm text-dark/60 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input {...register('email', { required: 'Email is required' })} type="email" placeholder="Email" className="input-luxury" />
              {errors.email && <p className="text-accent text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <input {...register('password', { required: 'Password is required' })} type="password" placeholder="Password" className="input-luxury" />
              {errors.password && <p className="text-accent text-xs mt-1">{errors.password.message}</p>}
            </div>
            <div className="flex justify-between text-sm">
              <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-primary hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
