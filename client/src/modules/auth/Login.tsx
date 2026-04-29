import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem('temp_user') || '{"role":"user"}');
      localStorage.setItem('user', JSON.stringify(user));
      setIsLoading(false);
      navigate(user.role === 'admin' ? '/adminDashboard' : user.role === 'vendor' ? '/vendorDashboard' : '/');
    }, 1000);
  };

  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to continue to your marketplace"
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <Input 
          label="Email Address"
          type="email"
          placeholder="name@company.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '0.8125rem', fontWeight: '600' }}>Password</label>
            <Link to="/forgot-password" style={{ fontSize: '0.75rem', color: 'var(--primary-hover)', fontWeight: '600' }}>
              Forgot password?
            </Link>
          </div>
          <Input 
            type="password"
            placeholder="••••••••"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" isLoading={isLoading} style={{ width: '100%', marginTop: '0.5rem' }}>
          Sign In
        </Button>

        <div style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Don't have an account? </span>
          <Link to="/register" style={{ color: 'var(--primary-hover)', fontWeight: '700' }}>
            Create account
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Login;
