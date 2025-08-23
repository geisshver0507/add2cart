import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import UserProfile from './UserProfile';
import LoginForm from '../Auth/LoginForm';
import { useNavigate } from 'react-router-dom';

export default function ProtectedProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    // After successful login, the user will be set and the component will re-render
    // showing the UserProfile component
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <LoginForm 
            onLoginSuccess={handleLoginSuccess} 
            redirectPath="/profile"
          />
        </div>
      </div>
    );
  }

  return <UserProfile />;
}
