import React from 'react';

export const Rating: React.FC<{ value: number; count?: number }> = ({ value, count }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
      <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.875rem' }}>★ {value.toFixed(1)}</span>
      {count !== undefined && (
        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({count})</span>
      )}
    </div>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; onSeeAll?: () => void }> = ({ title, subtitle, onSeeAll }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{title}</h2>
        {subtitle && <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{subtitle}</p>}
      </div>
      {onSeeAll && (
        <button 
          onClick={onSeeAll}
          style={{ background: 'none', border: 'none', color: 'var(--primary-hover)', fontWeight: '700', fontSize: '0.875rem', cursor: 'pointer' }}
        >
          See All →
        </button>
      )}
    </div>
  );
};

export const Divider: React.FC = () => (
  <div style={{ height: '1px', background: 'var(--border)', margin: '2rem 0' }} />
);

export const IconButton: React.FC<{ icon: string; onClick?: () => void; active?: boolean }> = ({ icon, onClick, active }) => (
  <button 
    onClick={onClick}
    style={{
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      border: '1px solid var(--border)',
      background: active ? 'var(--primary)' : 'var(--bg-main)',
      color: active ? 'var(--primary-text)' : 'var(--text-main)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'var(--transition)'
    }}
  >
    {icon}
  </button>
);
