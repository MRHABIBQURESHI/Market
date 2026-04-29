import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/Button';
import { Card, Badge } from '../../components/Card';
import Input from '../../components/Input';
import { useCart } from '../../store/CartContext';
import { useLocalization } from '../../store/LocalizationUtils';

const Checkout: React.FC = () => {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const handleOrderConfirm = () => {
    // Mock order placement
    setTimeout(() => {
      clearCart();
      navigate('/'); 
    }, 1500);
  };

  if (cart.length === 0 && step === 1) {
    return (
      <div className="animate-fade" style={{ padding: '12rem 5%', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '2rem', letterSpacing: '-1px' }}>Your Cart is Empty</h2>
        <p style={{ marginBottom: '4rem', fontSize: '1.125rem', color: '#777', maxWidth: '600px', margin: '0 auto 4rem' }}>
          Explore our premium selection of electronics and find the perfect devices for your lifestyle.
        </p>
        <button className="btn-primary" onClick={() => navigate('/products')} style={{ padding: '1.25rem 4rem' }}>
          RETURN TO SHOP
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ background: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ padding: '5rem 5%', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Progress Header */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '5rem', fontSize: '0.875rem', fontWeight: '900', letterSpacing: '1px' }}>
          <div style={{ color: step >= 1 ? 'var(--primary)' : '#bbb', borderBottom: step === 1 ? '3px solid var(--primary)' : 'none', paddingBottom: '0.5rem' }}>1. BILLING DETAILS</div>
          <div style={{ color: '#bbb' }}>→</div>
          <div style={{ color: step >= 2 ? 'var(--primary)' : '#bbb', borderBottom: step === 2 ? '3px solid var(--primary)' : 'none', paddingBottom: '0.5rem' }}>2. PAYMENT METHOD</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '5rem', alignItems: 'start' }}>
          <div style={{ background: 'white', padding: '4rem', borderRadius: 'var(--radius-md)', border: '1px solid #eee', boxShadow: 'var(--shadow-sm)' }}>
            {step === 1 && (
              <div className="animate-fade">
                <h2 style={{ fontSize: '1.75rem', fontWeight: '900', marginBottom: '3rem', letterSpacing: '-0.5px' }}>BILLING INFORMATION</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>FIRST NAME *</label>
                    <input placeholder="Enter your first name" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>LAST NAME *</label>
                    <input placeholder="Enter your last name" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                  <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>STREET ADDRESS *</label>
                    <input placeholder="House number and street name" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>TOWN / CITY *</label>
                    <input placeholder="Your city" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>POSTCODE / ZIP *</label>
                    <input placeholder="Zip code" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                  <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontSize: '0.8125rem', fontWeight: '900', color: '#222' }}>PHONE NUMBER *</label>
                    <input placeholder="+92 3XX XXXXXXX" style={{ padding: '1rem', border: '2px solid #f0f0f0', borderRadius: '4px', outline: 'none', fontWeight: '600' }} />
                  </div>
                </div>
                <button className="btn-primary" style={{ width: '100%', height: '64px', fontSize: '1rem' }} onClick={() => setStep(2)}>
                  PROCEED TO PAYMENT →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade">
                <h2 style={{ fontSize: '1.75rem', fontWeight: '900', marginBottom: '3rem', letterSpacing: '-0.5px' }}>CHOOSE PAYMENT METHOD</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '4rem' }}>
                  {[
                    { id: 'cod', name: 'CASH ON DELIVERY', desc: 'Pay with cash upon delivery to your doorstep.', icon: '💵' },
                    { id: 'card', name: 'CREDIT / DEBIT CARD', desc: 'Secure payment via Stripe gateway.', icon: '💳' },
                    { id: 'paypal', name: 'PAYPAL EXPRESS', desc: 'Fast and secure payment with PayPal.', icon: '🅿️' }
                  ].map(method => (
                    <label key={method.id} style={{
                      padding: '2rem', cursor: 'pointer', display: 'flex', gap: '2rem', alignItems: 'center',
                      background: paymentMethod === method.id ? '#f8f9ff' : 'white',
                      border: paymentMethod === method.id ? '2px solid var(--primary)' : '2px solid #f0f0f0',
                      borderRadius: 'var(--radius-md)',
                      transition: 'var(--transition)'
                    }}>
                      <input 
                        type="radio" 
                        checked={paymentMethod === method.id} 
                        onChange={() => setPaymentMethod(method.id)} 
                        style={{ transform: 'scale(1.5)', accentColor: 'var(--primary)' }} 
                      />
                      <span style={{ fontSize: '2rem' }}>{method.icon}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: '900', fontSize: '1rem', marginBottom: '0.4rem', color: paymentMethod === method.id ? 'var(--primary)' : '#222' }}>{method.name}</p>
                        <p style={{ fontSize: '0.875rem', color: '#777', fontWeight: '500' }}>{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  <button 
                    style={{ flex: 1, height: '64px', background: 'none', border: '2px solid #eee', color: '#777', fontWeight: '900', cursor: 'pointer', borderRadius: '4px' }} 
                    onClick={() => setStep(1)}
                  >BACK TO DETAILS</button>
                  <button className="btn-primary" style={{ flex: 2, height: '64px', fontSize: '1rem' }} onClick={handleOrderConfirm}>
                    PLACE ORDER NOW
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <aside style={{ position: 'sticky', top: '150px' }}>
            <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-md)', border: '1px solid #eee', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', marginBottom: '2.5rem', borderBottom: '2px solid #f8f8f8', paddingBottom: '1rem' }}>ORDER SUMMARY</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '2rem', fontSize: '0.9375rem', fontWeight: '600' }}>
                    <span style={{ color: '#555' }}>
                      {item.name.toUpperCase()} <strong style={{ color: 'var(--primary)', marginLeft: '0.5rem' }}>× {item.quantity}</strong>
                    </span>
                    <span style={{ fontWeight: '900' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '2px solid #f8f8f8', paddingTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: '700' }}>
                  <span>SUBTOTAL</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: '700' }}>
                  <span>SHIPPING</span>
                  <span style={{ color: '#4caf50' }}>FREE SHIPPING</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '2rem', marginTop: '1.5rem', paddingTop: '2rem', borderTop: '2px solid #f0f0f0', color: 'var(--primary)' }}>
                  <span>TOTAL</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <div style={{ marginTop: '3rem', background: '#fff9f9', padding: '1.5rem', borderRadius: '4px', border: '1px dashed var(--secondary)' }}>
                 <p style={{ fontSize: '0.8125rem', color: 'var(--secondary)', lineHeight: '1.6', fontWeight: '700' }}>
                  Order now to get delivery by next Tuesday!
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
