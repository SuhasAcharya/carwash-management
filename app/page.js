'use client';

import { useState, lazy, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Car, Users, Star, TrendingUp, Search, Plus, Filter, Award, Menu, X, Settings } from 'lucide-react';
import DashboardStats from '@/components/DashboardStats';
import useStore from '@/lib/store';

// Lazy load components for better performance
const CustomerForm = lazy(() => import('@/components/CustomerForm'));
const WashForm = lazy(() => import('@/components/WashForm'));
const CustomerList = lazy(() => import('@/components/CustomerList'));
const WashList = lazy(() => import('@/components/WashList'));
const LoyaltyManagement = lazy(() => import('@/components/LoyaltyManagement'));

export default function Home() {
  const { currentView, setCurrentView } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch dashboard data
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/stats');
      return response.json();
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: TrendingUp },
    { id: 'customers', name: 'Customers', icon: Users },
    { id: 'washes', name: 'Washes', icon: Car },
    { id: 'loyalty-management', name: 'Loyalty Management', icon: Settings },
    { id: 'add-customer', name: 'Add Customer', icon: Plus },
    { id: 'add-wash', name: 'Add Wash', icon: Star },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'customers':
        return (
          <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}>
            <CustomerList />
          </Suspense>
        );
      case 'washes':
        return (
          <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}>
            <WashList />
          </Suspense>
        );
      case 'loyalty-management':
        return (
          <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}>
            <LoyaltyManagement />
          </Suspense>
        );
      case 'add-customer':
        return (
          <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}>
            <CustomerForm />
          </Suspense>
        );
      case 'add-wash':
        return (
          <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}>
            <WashForm />
          </Suspense>
        );
      default:
        return <DashboardStats stats={stats} isLoading={statsLoading} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="bg-white shadow-sm border-b lg:hidden">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Menu className="h-6 w-6" />
              </button>
              <Car className="h-8 w-8 text-blue-600 ml-3" />
              <h1 className="ml-2 text-xl font-bold text-gray-900">Moto Wash</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Header */}
      <header className="bg-white shadow-sm border-b hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Car className="h-8 w-8 text-blue-600" />
              <h1 className="ml-2 text-2xl font-bold text-gray-900">Moto Wash</h1>
            </div>


          </div>
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <nav className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:min-h-screen ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}>
          <div className="flex items-center justify-between p-4 border-b lg:hidden">
            <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setCurrentView(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center px-4 py-3 text-left text-sm font-medium rounded-lg transition-colors ${currentView === item.id
                        ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
