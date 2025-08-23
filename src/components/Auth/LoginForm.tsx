import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Shield, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface LoginFormProps {
  onLoginSuccess: () => void;
  redirectPath?: string;
}

interface DemoAccount {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  description: string;
  icon: React.ComponentType<any>;
}

const demoAccounts: DemoAccount[] = [
  {
    id: 'admin1',
    name: 'Admin Demo',
    email: 'admin@add2cart.com',
    role: 'admin',
    description: 'Full admin access - approve/reject listings, manage reports',
    icon: Shield
  },
  {
    id: 'user1',
    name: 'Alex Rivera',
    email: 'alex.rivera@snu.ac.kr',
    role: 'user',
    description: 'Active seller with electronics & books',
    icon: User
  },
  {
    id: 'user2',
    name: 'Sarah Chen',
    email: 'sarah.chen@yonsei.ac.kr',
    role: 'user',
    description: 'Frequent buyer with furniture purchases',
    icon: User
  },
  {
    id: 'user3',
    name: 'Mike Johnson',
    email: 'mike.johnson@korea.ac.kr',
    role: 'user',
    description: 'New user with gaming equipment',
    icon: User
  }
];

export default function LoginForm({ onLoginSuccess, redirectPath }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);
  const { login, loginWithDemo } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(email, password);
      onLoginSuccess();
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (accountId: string) => {
    setIsLoading(true);
    setError('');

    try {
      await loginWithDemo(accountId);
      onLoginSuccess();
    } catch (err) {
      setError('Demo login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-600">
          {redirectPath === '/profile' 
            ? 'Please sign in to access your profile' 
            : 'Sign in to your Add2Cart account'
          }
        </p>
      </div>

      {!showDemoAccounts ? (
        <>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@university.edu"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or try a demo account</span>
              </div>
            </div>

            <button
              onClick={() => setShowDemoAccounts(true)}
              className="w-full mt-4 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors flex items-center justify-center space-x-2"
            >
              <Users className="h-5 w-5" />
              <span>Quick Demo Login</span>
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Choose Demo Account</h3>
            <button
              onClick={() => setShowDemoAccounts(false)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Back to Login
            </button>
          </div>

          {demoAccounts.map((account) => {
            const Icon = account.icon;
            return (
              <button
                key={account.id}
                onClick={() => handleDemoLogin(account.id)}
                disabled={isLoading}
                className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    account.role === 'admin' 
                      ? 'bg-red-100 text-red-600' 
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-gray-900">{account.name}</h4>
                      {account.role === 'admin' && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded-full">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{account.email}</p>
                    <p className="text-sm text-gray-500 mt-1">{account.description}</p>
                  </div>
                </div>
              </button>
            );
          })}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Demo accounts come with pre-loaded data for testing
        </p>
      </div>
    </div>
  );
}
