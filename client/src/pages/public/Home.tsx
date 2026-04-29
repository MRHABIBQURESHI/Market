import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Badge } from '../../components/Card';
import { Rating } from '../../components/Feedback';
import { useLocalization } from '../../store/LocalizationUtils';
import { PRODUCTS, CATEGORIES, type Product } from '../../data/mockData';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <div className="animate-fade" style={{ background: '#ffffff' }}>
      {/* 1. ULTRA-MINIMALIST HERO */}
      <section style={{ padding: '2rem 5%' }}>
        <div style={{
          height: '700px',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          overflow: 'hidden',
          background: '#fafafa',
          position: 'relative'
        }}>
          <div style={{ flex: 1.2, padding: '8rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2 }}>
            <span style={{ color: 'var(--secondary)', fontWeight: '500', fontSize: '0.75rem', letterSpacing: '4px', marginBottom: '2rem' }}>COLLECTION 2026</span>
            <h1 style={{ fontSize: '4.5rem', fontWeight: '600', marginBottom: '2rem', lineHeight: '1.1', color: '#1a1a1a', letterSpacing: '-2px' }}>
              REDEFINING <br /> MODERN TECH
            </h1>
            <p style={{ maxWidth: '480px', marginBottom: '4rem', fontSize: '1.125rem', color: '#888', lineHeight: '1.8', fontWeight: '400' }}>
              Experience the harmony of design and performance with our latest ecosystem of smart devices.
            </p>
            <button className="btn-primary" onClick={() => navigate('/products')} style={{ width: 'fit-content' }}>
              DISCOVER MORE
            </button>
          </div>
          <div style={{ flex: 1, background: 'url("https://images.unsplash.com/photo-1546868891-d5b0ba2ad375?q=80&w=1200&auto=format&fit=crop") center/cover', filter: 'grayscale(0.1)' }}></div>
        </div>
      </section>

      {/* 2. REFINED CATEGORIES */}
      <section style={{ padding: '8rem 5%' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '600', textAlign: 'center', letterSpacing: '-0.5px' }}>EXPLORE COLLECTIONS</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
          {['Laptops', 'Phones', 'Watches', 'Cameras', 'Audio', 'Gaming'].map((cat, i) => (
            <div key={i} style={{ textAlign: 'center', cursor: 'pointer' }} className="cat-minimal" onClick={() => navigate('/products')}>
              <div style={{
                width: '120px', height: '120px', borderRadius: '50%', background: '#fafafa',
                margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.5rem', transition: 'var(--transition)', border: '1px solid #f0f0f0'
              }}>
                {cat === 'Laptops' ? '💻' : cat === 'Phones' ? '📱' : cat === 'Watches' ? '⌚' : cat === 'Cameras' ? '📷' : cat === 'Audio' ? '🎧' : '🎮'}
              </div>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1.5px', color: '#333' }}>{cat.toUpperCase()}</h4>
              <p style={{ fontSize: '0.7rem', color: '#aaa', marginTop: '0.75rem' }}>View Collection</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section style={{ padding: '6rem 5%', background: '#fcfcfc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem' }}>
          <div>
            <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--secondary)', letterSpacing: '2px' }}>LATEST TRENDS</span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginTop: '0.5rem', letterSpacing: '-1px' }}>NEW ARRIVALS</h2>
          </div>
          <div style={{ display: 'flex', gap: '3rem', fontSize: '0.75rem', fontWeight: '500', color: '#aaa', letterSpacing: '1px' }}>
            <span style={{ color: '#111', cursor: 'pointer', borderBottom: '2px solid #111', paddingBottom: '0.5rem' }}>ALL</span>
            <span style={{ cursor: 'pointer' }}>SMARTPHONES</span>
            <span style={{ cursor: 'pointer' }}>WATCHES</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}>
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      </section>

      {/* 4. PROFESSIONAL FLASH SALE (Exclusive Access) */}
      <section style={{ padding: '8rem 5%' }}>
        <div style={{
          background: '#0a0a0a', borderRadius: 'var(--radius-lg)', padding: '8rem', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ flex: 1.2, zIndex: 2 }}>
            <span style={{ color: 'var(--secondary)', fontWeight: '600', letterSpacing: '5px', fontSize: '0.8rem' }}>EXCLUSIVE ACCESS</span>
            <h2 style={{ fontSize: '4.5rem', fontWeight: '600', margin: '2rem 0 4rem', lineHeight: '1', letterSpacing: '-2px' }}>MID-SEASON <br /> FLASH SALE</h2>

            <div style={{ display: 'flex', gap: '2rem', marginBottom: '5rem' }}>
              {[{ v: '02', l: 'DAYS' }, { v: '14', l: 'HRS' }, { v: '36', l: 'MIN' }, { v: '52', l: 'SEC' }].map(t => (
                <div key={t.l} className="timer-box" style={{ border: 'none', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                  <span className="timer-val" style={{ fontWeight: '500', fontSize: '2.5rem' }}>{t.v}</span>
                  <span className="timer-label" style={{ fontWeight: '600', letterSpacing: '3px' }}>{t.l}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary" style={{ background: 'white', color: 'black', fontWeight: '600' }}>SHOP THE SALE</button>
          </div>

          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', zIndex: 1 }}>
            <img src="https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg" style={{ width: '450px', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.8))' }} />
          </div>
        </div>
      </section>

      {/* 5. NEW: TRENDING ITEMS SECTION (Grid) */}
      <section style={{ padding: '8rem 5%', background: '#ffffff' }}>
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--primary)', letterSpacing: '3px' }}>SHOP THE TREND</span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginTop: '0.5rem', letterSpacing: '-1px' }}>TRENDING ITEMS</h2>
          <p style={{ color: '#aaa', marginTop: '1rem', fontSize: '0.9rem' }}>The most wanted electronics of the season</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '3rem' }}>
          {PRODUCTS.slice(2, 6).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5rem' }}>
          <button className="btn-primary" onClick={() => navigate('/products')} style={{ background: 'transparent', border: '1px solid #111', color: '#111' }}>VIEW ALL TRENDING</button>
        </div>
      </section>

      {/* 6. SERVICE HIGHLIGHTS */}
      <section style={{ padding: '4rem 5%', background: '#fafafa', borderTop: '1px solid #f0f0f0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          {[
            { icon: '🚚', title: 'FREE SHIPPING', desc: 'On all orders over $150' },
            { icon: '🛡️', title: 'SECURE CHECKOUT', desc: '100% protected payments' },
            { icon: '🔄', title: '30 DAYS RETURN', desc: 'Hassle-free money back' },
            { icon: '💬', title: '24/7 SUPPORT', desc: 'Expert assistance anytime' }
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
              <span style={{ fontSize: '2.5rem' }}>{item.icon}</span>
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.2rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.7rem', color: '#999' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}

      <style>{`
        .cat-minimal:hover div {
           background: #111 !important;
           border-color: #111 !important;
           color: white;
           transform: translateY(-10px);
        }
      `}</style>
    </div>
  );
};

const ProductCard = ({ product, onQuickView }: { product: Product, onQuickView: (p: Product) => void }) => {
  const navigate = useNavigate();
  return (
    <div className="product-card-premium animate-fade" onClick={() => navigate(`/products/${product.id}`)} style={{ cursor: 'pointer' }}>
      <div className="product-badge-new">NEW</div>

      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} />
        <button className="quick-view-btn" onClick={(e) => {
          e.stopPropagation();
          onQuickView(product);
        }}>QUICK VIEW</button>
      </div>

      <div className="product-card-content">
        <h3 style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.75rem', color: '#1a1a1a', letterSpacing: '0.2px' }}>{product.name.toUpperCase()}</h3>
        <p style={{ fontSize: '0.7rem', color: '#999', marginBottom: '1.25rem', fontWeight: '500', letterSpacing: '0.5px' }}>{product.category.toUpperCase()}</p>

        <div style={{ marginBottom: '1.5rem' }}>
          <Rating value={product.rating} />
        </div>

        <div className="price-premium" style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111' }}>
          ${product.price.toFixed(2)}
        </div>

        <button className="btn-primary" style={{ width: '100%', marginTop: 'auto', height: '48px', background: 'transparent', color: '#111', border: '1px solid #111', fontWeight: '500' }} onClick={(e) => {
          e.stopPropagation();
        }}>
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

const QuickViewModal = ({ product, onClose }: { product: Product, onClose: () => void }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-premium" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', zIndex: 10, color: '#999' }}>✕</button>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '600px' }}>
          <div style={{ background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem' }}>
            <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ padding: '5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '1rem' }}>{product.category.toUpperCase()}</span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginBottom: '1.5rem', letterSpacing: '-1px' }}>{product.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <Rating value={product.rating} />
              <span style={{ color: '#4caf50', fontSize: '0.8rem', fontWeight: '600' }}>✓ IN STOCK</span>
            </div>
            <p style={{ color: '#888', lineHeight: '1.8', marginBottom: '3rem', fontSize: '1rem' }}>{product.description}</p>
            <div style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '3rem' }}>${product.price.toFixed(2)}</div>
            <button className="btn-primary" style={{ width: '100%', height: '60px' }}>ADD TO CART</button>
            <Link to={`/products/${product.id}`} style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: '#999', fontWeight: '500', textDecoration: 'underline' }}>VIEW FULL DETAILS</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
