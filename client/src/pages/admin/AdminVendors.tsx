import React from 'react';

const AdminVendors: React.FC = () => {
  const vendors = [
    { id: 1, name: 'TechHaven', owner: 'John Doe', products: 156, sales: '$45,000', status: 'Approved' },
    { id: 2, name: 'StyleHub', owner: 'Jane Smith', products: 89, sales: '$22,000', status: 'Approved' },
    { id: 3, name: 'GadgetBox', owner: 'Bob Wilson', products: 12, sales: '$0', status: 'Pending Approval' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Vendor Management</h2>
      </div>

      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface)', borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '1rem' }}>Shop Name</th>
              <th style={{ padding: '1rem' }}>Owner</th>
              <th style={{ padding: '1rem' }}>Products</th>
              <th style={{ padding: '1rem' }}>Total Sales</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{v.name}</td>
                <td style={{ padding: '1rem' }}>{v.owner}</td>
                <td style={{ padding: '1rem' }}>{v.products}</td>
                <td style={{ padding: '1rem' }}>{v.sales}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    background: v.status === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: v.status === 'Approved' ? 'var(--success)' : 'var(--error)'
                  }}>
                    {v.status}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button style={{ background: 'none', color: 'var(--primary)', marginRight: '1rem' }}>View Details</button>
                  {v.status === 'Pending Approval' && (
                    <button style={{ background: 'none', color: 'var(--success)' }}>Approve</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminVendors;
