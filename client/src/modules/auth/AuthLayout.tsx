import React from 'react';
import { Card } from '../components/ui/Card';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'var(--bg-main)',
      backgroundImage: 'radial-gradient(circle at 2px 2px, var(--border) 1px, transparent 0)',
      backgroundSize: '40px 40px'
    }}>
      <div className="animate-slide-in" style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            background: 'var(--primary)', 
            borderRadius: '12px', 
            margin: '0 auto 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: '900',
            color: 'var(--primary-text)',
            boxShadow: '0 10px 15px -3px rgba(250, 204, 21, 0.4)'
          }}>
            M
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{title}</h1>
          {subtitle && <p style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
        </div>
        
        <Card padding="2rem" style={{ borderTop: '4px solid var(--primary)' }}>
          {children}
        </Card>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button 
            onClick={() => {
              const theme = document.documentElement.getAttribute('data-theme');
              document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');
            }}
            style={{
              background: 'none',
              border: '1px solid var(--border)',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Switch Theme
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
