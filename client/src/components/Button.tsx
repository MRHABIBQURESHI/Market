import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className, 
  style,
  ...props 
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius)',
    fontWeight: '600',
    fontSize: size === 'sm' ? '0.8125rem' : size === 'lg' ? '1rem' : '0.875rem',
    padding: size === 'sm' ? '0.5rem 1rem' : size === 'lg' ? '0.875rem 2rem' : '0.625rem 1.25rem',
    cursor: props.disabled || isLoading ? 'not-allowed' : 'pointer',
    transition: 'var(--transition)',
    border: '1px solid transparent',
    gap: '0.5rem',
    opacity: props.disabled || isLoading ? 0.6 : 1,
    outline: 'none',
    width: props.style?.width || 'auto'
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--primary)',
      color: 'var(--primary-text)',
    },
    outline: {
      backgroundColor: 'transparent',
      border: '1px solid var(--border)',
      color: 'var(--text-main)',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--text-main)',
    },
    danger: {
      backgroundColor: '#ef4444',
      color: '#ffffff',
    }
  };

  const hoverStyles = () => {
    if (props.disabled || isLoading) return {};
    if (variant === 'primary') return { backgroundColor: 'var(--primary-hover)' };
    if (variant === 'outline') return { backgroundColor: 'var(--bg-surface)' };
    if (variant === 'ghost') return { backgroundColor: 'var(--bg-surface)' };
    if (variant === 'danger') return { filter: 'brightness(0.9)' };
    return {};
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...baseStyles,
        ...variants[variant],
        ...(isHovered ? hoverStyles() : {}),
        ...style
      }}
      {...props}
    >
      {isLoading ? (
        <span style={{ 
          width: '16px', 
          height: '16px', 
          border: '2px solid currentColor', 
          borderBottomColor: 'transparent', 
          borderRadius: '50%', 
          display: 'inline-block',
          animation: 'spin 0.6s linear infinite'
        }} />
      ) : null}
      {children}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
};

export default Button;
