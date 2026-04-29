import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const ChangePassword: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/profile');
    }, 1000);
  };

  return (
    <AuthLayout 
      title="Change Password" 
      subtitle="Update your account security."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <Input 
          label="Current Password"
          type="password"
          placeholder="••••••••"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <Input 
          label="New Password"
          type="password"
          placeholder="••••••••"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        
        <Button type="submit" isLoading={isLoading} style={{ width: '100%', marginTop: '0.5rem' }}>
          Update Password
        </Button>
        <Button type="button" variant="outline" onClick={() => navigate(-1)} style={{ width: '100%' }}>
          Cancel
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ChangePassword;
