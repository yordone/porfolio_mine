import { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect
  if (isLoggedIn) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      console.log("Checking Supabase config:", { 
        url: import.meta.env.VITE_SUPABASE_URL, 
        keyLength: import.meta.env.VITE_SUPABASE_ANON_KEY?.length 
      });

      const result = await login(email, password);
      if (result.success) {
        navigate('/admin/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      console.error("Login exception:", err);
      setError(err.message + " (Check console for details. Make sure you restarted your dev server and your .env.local keys are correct!)");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          {'YRDN'.split('').map((char, i) => (
            <span key={i} className="logo-char">{char}</span>
          ))}
          <span className="logo-dot" />
        </div>

        <h1 className="login-title">Admin Dashboard</h1>
        <p className="login-subtitle">Sign in to manage your portfolio</p>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="login-error">{error}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              className="form-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={!email || !password}
          >
            Sign In
          </button>
        </form>

        <Link to="/" className="login-back">← Back to portfolio</Link>
      </div>
    </div>
  );
}
