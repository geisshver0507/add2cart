import React from 'react';
import { Home, Package, MessageSquare, Settings, BarChart3, Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isOpen: boolean;
}

export default function Sidebar({ activeView, onViewChange, isOpen }: SidebarProps) {
  const { user } = useAuth();

  const menuItems = [
    { id: 'marketplace', label: 'Marketplace', icon: Home, roles: ['buyer', 'seller', 'admin'] },
    { id: 'my-listings', label: 'My Listings', icon: Package, roles: ['seller'] },
    { id: 'purchases', label: 'My Purchases', icon: Package, roles: ['buyer'] },
    { id: 'messages', label: 'Messages', icon: MessageSquare, roles: ['buyer', 'seller'] },
    { id: 'admin', label: 'Admin Panel', icon: BarChart3, roles: ['admin'] },
    { id: 'sell', label: 'Sell Item', icon: Plus, roles: ['seller'] },
  ];

  const filteredItems = menuItems.filter(item => 
    item.roles.includes(user?.role || 'buyer')
  );

  return (
    <aside className={`bg-white shadow-lg transition-transform duration-300 ease-in-out ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    } md:translate-x-0 fixed md:static inset-y-0 left-0 z-40 w-64 md:w-64`}>
      <div className="h-full flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Dashboard</h2>
          <p className="text-sm text-gray-600 capitalize">{user?.role} Panel</p>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {filteredItems.map(item => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                      activeView === item.id
                        ? 'bg-blue-100 text-blue-700 border-r-4 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={20} className="mr-3" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
