import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Register: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    shopName: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleNext = () => setStep(2);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('temp_user', JSON.stringify(formData));
      setIsLoading(false);
      navigate('/verify-email');
    }, 1000);
  };

  return (
    <AuthLayout 
      title={step === 1 ? "Create Account" : "Shop Details"} 
      subtitle={step === 1 ? "Join our multi-vendor marketplace" : "Tell us about your business"}
    >
      <form onSubmit={step === 1 ? (e) => { e.preventDefault(); handleNext(); } : handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {step === 1 ? (
          <>
            <Input 
              label="Full Name"
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <Input 
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <Input 
              label="Password"
              type="password"
              placeholder="••••••••"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8125rem', fontWeight: '600' }}>I want to...</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['user', 'vendor'].map((r) => (
                  <label key={r} style={{
                    flex: 1,
                    padding: '0.75rem',
                    border: `1px solid ${formData.role === r ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: formData.role === r ? 'var(--bg-surface)' : 'transparent',
                    transition: 'var(--transition)'
                  }}>
                    <input 
                      type="radio" 
                      name="role" 
                      checked={formData.role === r}
                      onChange={() => setFormData({...formData, role: r})}
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <span style={{ fontSize: '0.875rem', fontWeight: '600', textTransform: 'capitalize' }}>
                      {r === 'user' ? 'Buy Products' : 'Sell Products'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" style={{ width: '100%', marginTop: '0.5rem' }}>
              {formData.role === 'vendor' ? 'Continue to Shop Setup' : 'Create Account'}
            </Button>
          </>
        ) : (
          <>
            <Input 
              label="Legal Shop Name"
              placeholder="My Awesome Store"
              required
              value={formData.shopName}
              onChange={(e) => setFormData({...formData, shopName: e.target.value})}
            />
            <div style={{ padding: '1rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                As a vendor, you'll be able to list products, manage orders, and grow your business. Your shop will be reviewed by our team.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button type="button" variant="outline" onClick={() => setStep(1)} style={{ flex: 1 }}>Back</Button>
              <Button type="submit" isLoading={isLoading} style={{ flex: 2 }}>Launch Shop</Button>
            </div>
          </>
        )}

        <div style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--primary-hover)', fontWeight: '700' }}>
            Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Register;
