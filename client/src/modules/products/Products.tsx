import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Badge } from '../../components/Card';
import { Rating, Divider } from '../../components/Feedback';
import { useLocalization } from '../../store/LocalizationUtils';
import { useCart } from '../../store/CartContext';
import { CATEGORIES, PRODUCTS, type Product } from '../../data/mockData';

const Products: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [sortBy, setSortBy] = useState('default');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const selectedProduct = useMemo(() => {
    return PRODUCTS.find(p => p.id === id);
  }, [id]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    // Category Filter
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    // Price Filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    // Stock Filter
    if (inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }
    
    // Sorting
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    
    return result;
  }, [activeCategory, priceRange, sortBy, inStockOnly]);

  // --- DETAIL VIEW ---
  const renderDetail = () => {
    if (!selectedProduct) return <div style={{ padding: '10rem 5%', textAlign: 'center' }}><h2>Product Not Found</h2></div>;

    return (
      <div className="animate-fade" style={{ padding: '3rem 0' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: '500', color: '#bbb', marginBottom: '3rem', display: 'flex', gap: '0.5rem', letterSpacing: '1px' }}>
          <Link to="/" style={{ color: '#888' }}>HOME</Link> / <Link to="/products" style={{ color: '#888' }}>SHOP</Link> / <span style={{ color: '#111' }}>{selectedProduct.name.toUpperCase()}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '6rem', background: 'white', padding: '0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {/* Image Section */}
          <div style={{ background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem' }}>
            <div style={{ position: 'sticky', top: '150px', width: '100%' }}>
              <div style={{ aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div style={{ padding: '5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>{selectedProduct.category}</span>
            <h1 style={{ fontSize: '3rem', fontWeight: '600', marginBottom: '2rem', color: '#1a1a1a', letterSpacing: '-1.5px' }}>{selectedProduct.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
              <Rating value={selectedProduct.rating} count={selectedProduct.reviews} />
              <span style={{ color: '#4caf50', fontWeight: '600', fontSize: '0.8rem' }}>✓ IN STOCK</span>
              <span style={{ fontSize: '0.8rem', color: '#ccc', fontWeight: '500' }}>SKU: {selectedProduct.sku}</span>
            </div>

            <p style={{ fontSize: '1.125rem', lineHeight: '1.9', color: '#777', marginBottom: '4rem', fontWeight: '400' }}>
              {selectedProduct.description}
            </p>

            <div style={{ borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', padding: '3rem 0', marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '2rem', marginBottom: '3rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '600', color: '#111' }}>${selectedProduct.price}.00</span>
                <span style={{ fontSize: '1.25rem', color: '#ddd', textDecoration: 'line-through', fontWeight: '500' }}>${selectedProduct.price + 150}.00</span>
              </div>

              <div style={{ display: 'flex', gap: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eee', borderRadius: '2px' }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '1rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem' }}>-</button>
                  <span style={{ width: '50px', textAlign: 'center', fontWeight: '600' }}>{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))} style={{ padding: '1rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem' }}>+</button>
                </div>
                <button className="btn-primary" style={{ flex: 1, height: '64px' }} onClick={() => addToCart({ ...selectedProduct, quantity })}>
                  ADD TO CART
                </button>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '2rem', letterSpacing: '2px', color: '#111' }}>SPECIFICATIONS</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {selectedProduct.features.map(f => (
                  <div key={f} style={{ fontSize: '0.875rem', color: '#888', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ddd' }}></div>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- LISTING VIEW ---
  const renderList = () => {
    return (
      <div className="animate-fade" style={{ padding: '5rem 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '6rem' }}>
          {/* Refined Filters Sidebar */}
          <aside>
            <div style={{ marginBottom: '5rem' }}>
              <h3 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '2.5rem', letterSpacing: '2px', color: '#111', borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>CATEGORIES</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {['All', ...CATEGORIES].map(cat => (
                  <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '0.875rem', color: activeCategory === cat ? '#111' : '#888', transition: 'var(--transition)' }}>
                    <input type="radio" name="cat" checked={activeCategory === cat} onChange={() => setActiveCategory(cat)} style={{ accentColor: '#111' }} />
                    {cat.toUpperCase()}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '5rem' }}>
              <h3 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '2.5rem', letterSpacing: '2px', color: '#111', borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>PRICE RANGE</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                 <input type="range" min="0" max="5000" step="100" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} style={{ accentColor: '#111', cursor: 'pointer' }} />
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888', fontWeight: '500' }}>
                    <span>$0</span>
                    <span>UP TO: ${priceRange[1]}</span>
                 </div>
              </div>
            </div>

            <div style={{ marginBottom: '5rem' }}>
              <h3 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '2.5rem', letterSpacing: '2px', color: '#111', borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>STOCK STATUS</h3>
              <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontSize: '0.875rem', color: inStockOnly ? '#111' : '#888' }}>
                 <input type="checkbox" checked={inStockOnly} onChange={() => setInStockOnly(!inStockOnly)} style={{ accentColor: '#111' }} />
                 IN STOCK ONLY
              </label>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '500', color: '#bbb', letterSpacing: '1px' }}>
                 SHOWING {filteredProducts.length} PRODUCTS
              </div>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                 <span style={{ fontSize: '0.7rem', color: '#bbb', fontWeight: '600', letterSpacing: '1px' }}>SORT BY:</span>
                 <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '0.5rem 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '0.8rem', outline: 'none', fontWeight: '500', background: 'transparent', cursor: 'pointer' }}>
                   <option value="default">DEFAULT</option>
                   <option value="price-low">PRICE LOW-HIGH</option>
                   <option value="price-high">PRICE HIGH-LOW</option>
                   <option value="rating">TOP RATED</option>
                 </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '4rem 3rem' }}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                 <h3 style={{ fontWeight: '500', color: '#aaa' }}>NO PRODUCTS MATCH YOUR FILTERS</h3>
                 <button onClick={() => { setActiveCategory('All'); setPriceRange([0, 5000]); setInStockOnly(false); }} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', marginTop: '2rem', cursor: 'pointer', textDecoration: 'underline' }}>RESET ALL FILTERS</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '0 5%', maxWidth: '1600px', margin: '0 auto' }}>
      {id ? renderDetail() : renderList()}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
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
        <h3 style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.75rem', color: '#111', letterSpacing: '0.2px' }}>{product.name.toUpperCase()}</h3>
        <p style={{ fontSize: '0.7rem', color: '#aaa', marginBottom: '1.5rem', fontWeight: '500', letterSpacing: '0.5px' }}>{product.category.toUpperCase()}</p>
        <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111', marginBottom: '1.5rem' }}>${product.price.toFixed(2)}</div>
        <button className="btn-primary" style={{ width: '100%', marginTop: 'auto', height: '48px', background: 'transparent', color: '#111', border: '1px solid #111', fontWeight: '500' }}>ADD TO CART</button>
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
            <p style={{ color: '#888', lineHeight: '1.8', marginBottom: '3rem', fontSize: '1rem' }}>{product.description}</p>
            <div style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '3rem' }}>${product.price.toFixed(2)}</div>
            <button className="btn-primary" style={{ width: '100%', height: '60px' }}>ADD TO CART</button>
            <Link to={`/products/${product.id}`} style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: '#999', textDecoration: 'underline' }}>FULL DETAILS</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
