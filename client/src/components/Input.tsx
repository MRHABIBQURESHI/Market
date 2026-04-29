import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({ label, error, icon, style, ...props }) => {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', width: '100%' }}>
      {label && (
        <label style={{ 
          fontSize: '0.8125rem', 
          fontWeight: '600', 
          color: 'var(--text-main)',
          marginBottom: '0.125rem'
        }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <div style={{
            position: 'absolute',
            left: '0.75rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center'
          }}>
            {icon}
          </div>
        )}
        <input
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            padding: icon ? '0.625rem 0.75rem 0.625rem 2.5rem' : '0.625rem 0.75rem',
            background: 'var(--bg-main)',
            border: `1px solid ${error ? '#ef4444' : isFocused ? 'var(--primary)' : 'var(--border)'}`,
            borderRadius: 'var(--radius)',
            color: 'var(--text-main)',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'var(--transition)',
            boxShadow: isFocused ? '0 0 0 2px rgba(250, 204, 21, 0.2)' : 'none',
            ...style
          }}
          {...props}
        />
      </div>
      {error && (
        <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>{error}</span>
      )}
    </div>
  );
};

export default Input;
