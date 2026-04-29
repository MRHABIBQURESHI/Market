import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const VendorLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)',
        padding: '2rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '900', fontSize: '1.25rem' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-text)', fontSize: '1rem' }}>V</div>
          VENDOR
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { label: 'Shop Dashboard', path: '/vendorDashboard' },
            { label: 'My Products', path: '/vendorDashboard/products' },
            { label: 'Active Orders', path: '/vendorDashboard/orders' },
            { label: 'Sales Analytics', path: '/vendorDashboard/analytics' },
          ].map((item) => (
            <Link 
              key={item.label} 
              to={item.path} 
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius)',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: 'var(--text-main)',
                transition: 'var(--transition)',
                background: window.location.pathname === item.path ? 'var(--primary)' : 'transparent'
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <Button variant="outline" style={{ width: '100%' }} onClick={handleLogout}>Log Out</Button>
        </div>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, marginLeft: '260px', padding: '2.5rem 5%' }}>
        <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem' }}>Shop Manager</h1>
            <p style={{ fontSize: '0.8125rem' }}>Monitor your business performance.</p>
          </div>
          <button 
            onClick={() => {
              const theme = document.documentElement.getAttribute('data-theme');
              document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');
            }}
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
          >
            🌓
          </button>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default VendorLayout;
