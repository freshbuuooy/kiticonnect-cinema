import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth';
import { ArrowLeft } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();

  const redirectTo = (location.state as any)?.redirect || '/profile';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    setLoading(true);
    try {
      await auth.loginWithEmail(email, password);
      navigate(redirectTo);
    } catch (e) {
      alert('Login failed: ' + (e instanceof Error ? e.message : 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const loginGoogle = async () => {
    setLoading(true);
    try {
      await auth.loginWithGoogle();
      navigate(redirectTo);
    } catch (e) {
      alert('Google sign-in failed: ' + (e instanceof Error ? e.message : 'Unknown error'));
      setLoading(false);
    }
  };

  const loginFacebook = async () => {
    setLoading(true);
    try {
      await auth.loginWithFacebook();
      navigate(redirectTo);
    } catch (e) {
      alert('Facebook sign-in failed: ' + (e instanceof Error ? e.message : 'Unknown error'));
      setLoading(false);
    }
  };

  const forgot = async () => {
    const e = prompt('Enter your email to reset password');
    if (!e) return;
    setLoading(true);
    await auth.forgotPassword(e);
    alert('If this email exists, a reset link was sent (mock).');
    setLoading(false);
  };

  const skip = () => {
    auth.skipLogin();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[var(--porcelain)]">
      <div className="sticky top-0 z-10 bg-[var(--charcoal)] text-white p-4">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1>Log In</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl p-6 mb-4 shadow">
          <h2 className="text-2xl font-semibold text-[var(--charcoal)] mb-2">Welcome back</h2>
          <p className="text-sm text-gray-600 mb-4">Sign in to continue to KitiConnect</p>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full mb-3 p-3 rounded-lg border border-gray-200"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full mb-3 p-3 rounded-lg border border-gray-200"
          />

          <div className="flex justify-between items-center mb-4">
            <button onClick={forgot} className="text-sm text-[var(--teal-dark)]">Forgot password?</button>
            <button onClick={doLogin} disabled={loading || !email} className="py-2 px-4 bg-[var(--teal-dark)] text-white rounded-lg">{loading ? 'Signing...' : 'Sign in'}</button>
          </div>

          <div className="my-2 text-center text-sm text-gray-500">or continue with</div>

          <div className="flex gap-3">
            <button onClick={loginGoogle} disabled={loading} className="flex-1 py-3 bg-white border rounded-lg shadow flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors disabled:opacity-50">
              <img src="/google-logo.svg" alt="Google" className="w-5 h-5" />
              <span className="text-sm">Google</span>
            </button>

            <button onClick={loginFacebook} disabled={loading} className="flex-1 py-3 bg-[#1877F2] text-white rounded-lg flex items-center justify-center gap-2 hover:bg-[#0a66c2] transition-colors disabled:opacity-50">
              <img src="/facebook-logo.svg" alt="Facebook" className="w-5 h-5" />
              <span className="text-sm">Facebook</span>
            </button>
          </div>
        </div>

        <div className="text-center">
          <button onClick={skip} className="text-sm text-gray-600">Skip for now — preview app</button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
