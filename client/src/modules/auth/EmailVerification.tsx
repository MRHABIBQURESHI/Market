import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Button from '../components/ui/Button';

const EmailVerification: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleResend = () => {
    // Mock resend logic
  };

  const handleDone = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 1000);
  };

  return (
    <AuthLayout 
      title="Verify your email" 
      subtitle="We've sent a link to your email address. Please click it to confirm your account."
    >
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ 
          fontSize: '3rem', 
          marginBottom: '1rem',
          animation: 'bounce 2s infinite'
        }}>
          ✉️
        </div>
        
        <p style={{ fontSize: '0.875rem' }}>
          Didn't receive the email? Check your spam folder or try resending.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Button onClick={handleDone} isLoading={isLoading}>
            I've verified my email
          </Button>
          <Button variant="outline" onClick={handleResend}>
            Resend Verification Link
          </Button>
        </div>
      </div>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </AuthLayout>
  );
};

export default EmailVerification;
