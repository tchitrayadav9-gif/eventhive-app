import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import '../styles/index.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Add a tiny delay to simulate server communication
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
      }
    }, 800);
  };

  return (
    <div className="section" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '450px' }}>
        <div className="card-glass" style={{ padding: '40px' }}>
          <div className="text-center" style={{ marginBottom: '32px' }}>
            <span className="logo-icon" style={{ fontSize: '2.5rem' }}>🎉</span>
            <h2 style={{ fontSize: '1.75rem', marginTop: '12px' }}>Welcome Back</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
              Sign in to manage your active booking dates and crew contracts.
            </p>
          </div>

          {error && (
            <div style={{ 
              background: 'rgba(239, 68, 68, 0.1)', 
              color: 'var(--danger)', 
              padding: '12px 16px', 
              borderRadius: 'var(--radius-sm)', 
              fontSize: '0.85rem', 
              fontWeight: '600', 
              marginBottom: '20px' 
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label"><Mail size={14} /> Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label"><Lock size={14} /> Password</label>
                <Link to="/forgot-password" style={{ fontSize: '0.75rem', fontWeight: '600' }}>Forgot?</Link>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '24px', height: '46px' }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          {/* Helper box for dummy testing */}
          <div style={{ 
            background: 'var(--bg-tertiary)', 
            padding: '12px 16px', 
            borderRadius: 'var(--radius-sm)', 
            fontSize: '0.75rem', 
            color: 'var(--text-secondary)', 
            marginTop: '24px',
            border: '1px solid var(--border-color)'
          }}>
            <strong>Testing Note:</strong> If you don't have an account, register one! Or click Register below to start fresh.
          </div>

          <div className="text-center" style={{ marginTop: '24px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            New to EventHive? <Link to="/register" style={{ fontWeight: '700' }}>Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
