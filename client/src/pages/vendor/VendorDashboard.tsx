import React from 'react';

const VendorDashboard: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
      {[
        { label: 'Shop Sales', value: '$12,430', color: 'var(--secondary)' },
        { label: 'Products', value: '18', color: 'var(--accent)' },
        { label: 'Pending Orders', value: '5', color: 'var(--primary)' },
        { label: 'Customer Rating', value: '4.9/5', color: 'var(--success)' },
      ].map((stat) => (
        <div key={stat.label} className="glass-card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{stat.label}</p>
          <h2 style={{ fontSize: '2rem', color: stat.color }}>{stat.value}</h2>
        </div>
      ))}
      
      <div className="glass-card" style={{ gridColumn: '1 / -1', minHeight: '300px' }}>
        <h3>Recent Orders</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Your latest shop activity will appear here.</p>
      </div>
    </div>
  );
};

export default VendorDashboard;
