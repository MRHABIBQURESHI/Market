import React, { useState } from 'react';
import Input from '../../components/Input';
import Button from '../../components/Button';

interface AuthModuleProps {
  onSwitch: (view: string) => void;
  onSuccess: (user: any) => void;
}

export const LoginModule: React.FC<AuthModuleProps> = ({ onSwitch, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const user = { role: 'user', name: 'John Doe' };
      localStorage.setItem('user', JSON.stringify(user));
      onSuccess(user);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Enter your details to sign in</p>
      </div>

      <Input label="Email" type="email" placeholder="name@example.com" required />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => onSwitch('forgot')} style={{ background: 'none', border: 'none', color: 'var(--primary-hover)', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer' }}>
            Forgot password?
          </button>
        </div>
        <Input label="Password" type="password" placeholder="••••••••" required />
      </div>

      <Button type="submit" isLoading={isLoading} style={{ width: '100%' }}>Sign In</Button>

      <div style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '0.5rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>Don't have an account? </span>
        <button type="button" onClick={() => onSwitch('register')} style={{ background: 'none', border: 'none', color: 'var(--primary-hover)', fontWeight: '700', cursor: 'pointer' }}>
          Create account
        </button>
      </div>
    </form>
  );
};

export const RegisterModule: React.FC<AuthModuleProps> = ({ onSwitch, onSuccess }) => {
  const [role, setRole] = useState('user');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onSwitch('otp');
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Join Market</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Create an account to start shopping</p>
      </div>

      <Input label="Full Name" placeholder="John Doe" required />
      <Input label="Email" type="email" placeholder="name@example.com" required />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label style={{ fontSize: '0.8125rem', fontWeight: '600' }}>Account Type</label>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {['user', 'vendor'].map((r) => (
            <label key={r} style={{
              flex: 1, padding: '0.625rem', border: `1px solid ${role === r ? 'var(--primary)' : 'var(--border)'}`,
              borderRadius: 'var(--radius)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: role === r ? 'var(--bg-surface)' : 'transparent', transition: 'var(--transition)', fontSize: '0.8125rem'
            }}>
              <input type="radio" checked={role === r} onChange={() => setRole(r)} style={{ accentColor: 'var(--primary)' }} />
              <span style={{ fontWeight: '600' }}>{r === 'user' ? 'Customer' : 'Vendor'}</span>
            </label>
          ))}
        </div>
      </div>

      <Button type="submit" isLoading={isLoading} style={{ width: '100%' }}>
        {role === 'vendor' ? 'Setup Vendor Account' : 'Sign Up'}
      </Button>

      <div style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '0.5rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
        <button type="button" onClick={() => onSwitch('login')} style={{ background: 'none', border: 'none', color: 'var(--primary-hover)', fontWeight: '700', cursor: 'pointer' }}>
          Sign In
        </button>
      </div>
    </form>
  );
};

export const ForgotModule: React.FC<AuthModuleProps> = ({ onSwitch }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Reset Password</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Enter your email for instructions</p>
      </div>
      <Input label="Email" type="email" placeholder="name@example.com" required />
      <Button style={{ width: '100%' }}>Send Reset Link</Button>
      <button type="button" onClick={() => onSwitch('login')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer' }}>
        Back to Login
      </button>
    </div>
  );
};
