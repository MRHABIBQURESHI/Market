import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
      {[
        { label: 'Total Sales', value: '$128,430', color: 'var(--primary)' },
        { label: 'Active Vendors', value: '42', color: 'var(--secondary)' },
        { label: 'New Orders', value: '156', color: 'var(--accent)' },
        { label: 'Platform Users', value: '1,204', color: 'var(--success)' },
      ].map((stat) => (
        <div key={stat.label} className="glass-card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{stat.label}</p>
          <h2 style={{ fontSize: '2rem', color: stat.color }}>{stat.value}</h2>
        </div>
      ))}
      
      <div className="glass-card" style={{ gridColumn: '1 / -1', minHeight: '300px' }}>
        <h3>Vendor Approval Requests</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>No pending requests at the moment.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
