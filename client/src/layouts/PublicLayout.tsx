import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { LoginModule, RegisterModule, ForgotModule } from '../modules/auth/UnifiedAuth';
import Input from '../components/Input';
import { useLocalization } from '../store/LocalizationUtils';
import { useCart } from '../store/CartContext';

const PublicLayout: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useLocalization();
  const { totalItems, subtotal } = useCart();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; view: 'login' | 'register' | 'forgot' | 'otp' }>({
    isOpen: false,
    view: 'login'
  });

  const openAuth = (view: 'login' | 'register' = 'login') => {
    setAuthModal({ isOpen: true, view });
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    setAuthModal({ ...authModal, isOpen: false });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'white' }}>
      {/* 1. ULTRA-CLEAN UTILITY BAR */}
      <div style={{ background: '#ffffff', padding: '0.75rem 5%', borderBottom: '1px solid #f0f0f0', fontSize: '0.7rem', color: '#888', display: 'flex', justifyContent: 'space-between', alignItems: 'center', letterSpacing: '0.5px' }}>
        <div style={{ display: 'flex', gap: '2.5rem' }}>
          <span>+92 300 1234567</span>
          <span>SUPPORT@MEGAELECTRONICS.COM</span>
        </div>
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <button onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 'inherit', color: '#333', fontWeight: '600' }}>
            {language === 'en' ? 'ENGLISH' : 'URDU'}
          </button>
          <Link to="/vendors" style={{ fontWeight: '500' }}>STORES</Link>
          <Link to="/profile" style={{ fontWeight: '500' }}>TRACKING</Link>
        </div>
      </div>

      {/* 2. MINIMALIST MAIN HEADER */}
      <header style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4rem', position: 'sticky', top: 0, background: 'white', zIndex: 1000, boxShadow: '0 2px 20px rgba(0,0,0,0.02)' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '600', color: '#111', letterSpacing: '-0.5px', flexShrink: 0 }}>
          <span style={{ color: 'var(--primary)' }}>MEGA</span>ELECTRONICS
        </Link>

        {/* Search Bar (Refined) */}
        <div style={{ flex: 1, maxWidth: '700px', display: 'flex', position: 'relative' }}>
          <input 
            placeholder="Search for premium electronics..." 
            style={{ width: '100%', padding: '0.8rem 1.5rem', borderRadius: '2px', border: '1px solid #eee', background: '#fafafa', outline: 'none', fontSize: '0.85rem', transition: 'var(--transition)' }} 
            className="search-input-minimal"
          />
          <button style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>🔍</button>
        </div>

        {/* User Actions */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {user ? (
             <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.65rem', color: '#aaa', margin: 0 }}>WELCOME</p>
                <button onClick={handleLogout} style={{ background: 'none', border: 'none', fontWeight: '600', color: 'var(--secondary)', cursor: 'pointer', padding: 0, fontSize: '0.8rem' }}>LOGOUT</button>
             </div>
          ) : (
            <button onClick={() => openAuth('login')} style={{ background: 'none', border: 'none', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <span style={{ fontSize: '1.25rem' }}>👤</span>
               <div style={{ textAlign: 'left' }}>
                  <p style={{ fontSize: '0.65rem', color: '#aaa', margin: 0 }}>SIGN IN</p>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#333' }}>ACCOUNT</p>
               </div>
            </button>
          )}

          <Link to="/checkout" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ position: 'relative' }}>
                <span style={{ fontSize: '1.25rem' }}>🛒</span>
                {totalItems > 0 && <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#111', color: 'white', fontSize: '0.6rem', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>{totalItems}</span>}
             </div>
             <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '0.65rem', color: '#aaa', margin: 0 }}>CART</p>
                <p style={{ margin: 0, fontWeight: '600', color: '#111', fontSize: '0.85rem' }}>${subtotal.toFixed(2)}</p>
             </div>
          </Link>
        </div>
      </header>

      {/* 3. REFINED NAVIGATION BAR */}
      <nav style={{ background: '#111', padding: '0 5%', display: 'flex', alignItems: 'center', height: '50px' }}>
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', padding: '0 2rem', color: 'white', fontWeight: '500', cursor: 'pointer', gap: '1rem', fontSize: '0.8rem', letterSpacing: '1px' }}>
          <span>☰</span> ALL CATEGORIES
        </div>
        <div style={{ display: 'flex', gap: '3rem', marginLeft: '4rem' }}>
          {['NEW ARRIVALS', 'BEST SELLERS', 'LATEST DEALS', 'STORES', 'SUPPORT'].map(item => (
            <Link 
              key={item} 
              to="/products" 
              style={{ color: '#aaa', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '1.5px', transition: 'var(--transition)' }}
              className="nav-link-minimal"
            >
              {item}
            </Link>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: '600', letterSpacing: '1px' }}>
          FLASH SALE: 50% OFF
        </div>
      </nav>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* 4. ULTRA-MINIMALIST FOOTER */}
      <footer style={{ background: '#ffffff', color: '#111', padding: '8rem 5% 4rem', borderTop: '1px solid #f0f0f0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.5fr', gap: '6rem', marginBottom: '8rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111', marginBottom: '2.5rem' }}>MEGAELECTRONICS</h2>
            <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: '2', marginBottom: '3rem' }}>
              We curate the world's finest technology to bring you an unparalleled digital experience.
            </p>
          </div>
          {['STORES', 'LINKS', 'HELP'].map((title, i) => (
            <div key={i}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '2.5rem', letterSpacing: '2px' }}>{title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.85rem', color: '#888' }}>
                <li><Link to="/products">All Products</Link></li>
                <li><Link to="/offers">Latest Offers</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
          ))}
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '2.5rem', letterSpacing: '2px' }}>NEWSLETTER</h4>
            <div style={{ display: 'flex', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
              <input placeholder="Email Address" style={{ flex: 1, padding: '0.5rem 0', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.85rem' }} />
              <button style={{ background: 'none', border: 'none', fontWeight: '600', fontSize: '0.7rem', cursor: 'pointer' }}>JOIN</button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #f9f9f9', paddingTop: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: '#bbb', letterSpacing: '1px' }}>
          <p>© 2026 MEGA ELECTRONICS. MINIMALIST DESIGN SYSTEM.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
             <span>VISA</span> <span>MASTERCARD</span> <span>STRIPE</span>
          </div>
        </div>
      </footer>

      <Modal isOpen={authModal.isOpen} onClose={() => setAuthModal({ ...authModal, isOpen: false })}>
        <div style={{ padding: '3rem' }}>
          {authModal.view === 'login' && <LoginModule onSwitch={(v: any) => setAuthModal({ ...authModal, view: v })} onSuccess={handleAuthSuccess} />}
          {authModal.view === 'register' && <RegisterModule onSwitch={(v: any) => setAuthModal({ ...authModal, view: v })} onSuccess={handleAuthSuccess} />}
          {authModal.view === 'forgot' && <ForgotModule onSwitch={(v: any) => setAuthModal({ ...authModal, view: v })} onSuccess={handleAuthSuccess} />}
        </div>
      </Modal>

      <style>{`
        .search-input-minimal:focus {
           border-color: #111 !important;
           background: white !important;
           box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        .nav-link-minimal:hover {
           color: white !important;
        }
      `}</style>
    </div>
  );
};

export default PublicLayout;
