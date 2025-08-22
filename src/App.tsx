import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Navbar from './components/Layout/Navbar';
import Homepage from './components/Homepage/Homepage';
import MarketplaceView from './components/Marketplace/MarketplaceView';
import ItemDetail from './components/Marketplace/ItemDetail';
import Leaderboard from './components/Leaderboard/Leaderboard';
import AdminPanel from './components/Admin/AdminPanel';
import Messages from './components/Messages/Messages';
import BitsProfile from './components/Profile/BitsProfile';
import UserProfile from './components/Profile/UserProfile';
import UserProfileView from './components/Profile/UserProfileView';
import LoginForm from './components/Auth/LoginForm';

function AppContent() {
  const { user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-2 sm:p-4">
        <div className="w-full max-w-md">
          <LoginForm onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onLoginClick={() => setShowLogin(true)} />
      <main className="flex-1 pt-16 overflow-x-hidden">
        <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/marketplace" element={<MarketplaceView />} />
            <Route path="/item/:id" element={<ItemDetail />} />
            <Route path="/user/:userId" element={<UserProfileView />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route 
              path="/admin" 
              element={
                user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/" />
              } 
            />
            <Route 
              path="/messages" 
              element={
                user ? <Messages /> : <Navigate to="/" />
              } 
            />
            <Route 
              path="/bits" 
              element={
                user ? <BitsProfile /> : <Navigate to="/" />
              } 
            />
            <Route 
              path="/profile" 
              element={
                user ? <UserProfile /> : <Navigate to="/" />
              } 
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <AppContent />
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
