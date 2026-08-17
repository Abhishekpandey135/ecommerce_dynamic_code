import { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import AuthRedirect from '../components/auth/AuthRedirect';
import { loginUser, registerUser, clearError } from '../store/authSlice';
import { getPostAuthPath } from '../utils/roles';

const Auth = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'login';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [tab, dispatch]);

  useEffect(() => {
    if (isAuthenticated && user?.role) {
      navigate(getPostAuthPath(user.role), { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const setTab = (t) => {
    setSearchParams({ tab: t });
  };

  const loginForm = useForm();
  const registerForm = useForm();

  const onLogin = async ({ email, password }) => {
    try {
      const loggedInUser = await dispatch(loginUser({ email, password })).unwrap();
      toast.success(`Welcome back, ${loggedInUser.firstName}!`);
      navigate(getPostAuthPath(loggedInUser.role));
    } catch (err) {
      toast.error(err || 'Login failed');
    }
  };

  const onRegister = async (data) => {
    try {
      const newUser = await dispatch(registerUser(data)).unwrap();
      toast.success(`Welcome, ${newUser.firstName}! Account created.`);
      navigate(getPostAuthPath(newUser.role));
    } catch (err) {
      toast.error(err || 'Registration failed');
    }
  };

  return (
    <>
      <SEO title={tab === 'login' ? 'Login' : 'Register'} url="/auth" />
      <AuthRedirect />

      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="card-luxury p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <img src="/logo.png" alt="Maa Durga Collection" className="h-16 mx-auto mb-4" />
            <h1 className="font-playfair text-2xl">
              {tab === 'login' ? 'Login' : 'Register'}
            </h1>
            <p className="text-sm text-dark/60 mt-2">
              {tab === 'login'
                ? 'Sign in — customers & admin use the same login'
                : 'Create your account and start shopping instantly'}
            </p>
          </div>

          <div className="flex border-b border-secondary/40 mb-6">
            <button
              type="button"
              onClick={() => setTab('login')}
              className={`flex-1 pb-3 text-sm tracking-widest uppercase transition-colors ${
                tab === 'login' ? 'border-b-2 border-primary text-primary font-medium' : 'text-dark/50'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setTab('register')}
              className={`flex-1 pb-3 text-sm tracking-widest uppercase transition-colors ${
                tab === 'register' ? 'border-b-2 border-primary text-primary font-medium' : 'text-dark/50'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <p className="text-accent text-sm text-center mb-4 bg-accent/10 py-2 rounded">{error}</p>
          )}

          {tab === 'login' ? (
            <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
              <input {...loginForm.register('email', { required: 'Email is required' })} type="email" placeholder="Email address" className="input-luxury" />
              {loginForm.formState.errors.email && <p className="text-accent text-xs">{loginForm.formState.errors.email.message}</p>}
              <input {...loginForm.register('password', { required: 'Password is required' })} type="password" placeholder="Password" className="input-luxury" />
              {loginForm.formState.errors.password && <p className="text-accent text-xs">{loginForm.formState.errors.password.message}</p>}
              <div className="text-right">
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Signing in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input {...registerForm.register('firstName', { required: true })} placeholder="First Name" className="input-luxury" />
                <input {...registerForm.register('lastName')} placeholder="Last Name" className="input-luxury" />
              </div>
              <input {...registerForm.register('email', { required: true })} type="email" placeholder="Email address" className="input-luxury" />
              <input {...registerForm.register('phone')} placeholder="Phone (optional)" className="input-luxury" />
              <input {...registerForm.register('password', { required: true, minLength: 6 })} type="password" placeholder="Password (min 6 chars)" className="input-luxury" />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Creating account...' : 'Register'}
              </button>
            </form>
          )}

          <p className="text-center text-xs text-dark/50 mt-6">
            Admin login here — you&apos;ll be redirected to admin panel automatically.
          </p>

          <p className="text-center text-sm mt-4">
            <Link to="/" className="text-primary hover:underline">← Back to store</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Auth;
