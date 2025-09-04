'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
    Users,
    Car,
    Star,
    TrendingUp,
    DollarSign,
    BarChart3,
    PieChart,
    Calendar,
    Activity,
    TrendingDown
} from 'lucide-react';

export default function DashboardStats({ stats, isLoading }) {
    const [period, setPeriod] = useState('week');
    const [activeTab, setActiveTab] = useState('overview');

    const { data: loyaltyData } = useQuery({
        queryKey: ['loyalty-stats'],
        queryFn: async () => {
            const response = await fetch('/api/loyalty');
            return response.json();
        },
    });

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
                            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                            <div className="h-8 bg-gray-200 rounded w-16"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const { overview, recentWashes, topCustomers, dailyStats, vehicleTypeStats, washTypeStats } = stats || {};
    const { globalStats, topLoyalCustomers } = loyaltyData || {};

    const calculateGrowth = (current, previous) => {
        if (!previous) return 0;
        return ((current - previous) / previous * 100).toFixed(1);
    };

    const getGrowthIcon = (growth) => {
        const numGrowth = parseFloat(growth);
        if (numGrowth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
        if (numGrowth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
        return <Activity className="h-4 w-4 text-gray-500" />;
    };

    const tabs = [
        { id: 'overview', name: 'Overview', icon: TrendingUp },
        { id: 'analytics', name: 'Analytics', icon: BarChart3 },
        { id: 'loyalty', name: 'Loyalty', icon: Star },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Dashboard</h2>
                    <p className="text-gray-600">Comprehensive overview of your car wash business</p>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <select
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-colors hover:border-gray-400"
                        >
                            <option value="today">Today</option>
                            <option value="week">This Week</option>
                            <option value="month">This Month</option>
                            <option value="year">This Year</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-4 lg:space-x-8 overflow-x-auto">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                <Icon className="h-4 w-4 mr-2" />
                                {tab.name}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        ₹{overview?.totalRevenue?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <DollarSign className="h-6 w-6 text-green-600" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm">
                                {getGrowthIcon(calculateGrowth(overview?.totalRevenue, 0))}
                                <span className="ml-1 text-green-600 font-medium">
                                    +{calculateGrowth(overview?.totalRevenue, 0)}%
                                </span>
                                <span className="ml-2 text-gray-500">vs last period</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Total Washes</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {overview?.totalWashes?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Car className="h-6 w-6 text-blue-600" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm">
                                {getGrowthIcon(calculateGrowth(overview?.totalWashes, 0))}
                                <span className="ml-1 text-blue-600 font-medium">
                                    +{calculateGrowth(overview?.totalWashes, 0)}%
                                </span>
                                <span className="ml-2 text-gray-500">vs last period</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Active Customers</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {overview?.totalCustomers?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="p-3 bg-purple-100 rounded-lg">
                                    <Users className="h-6 w-6 text-purple-600" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm">
                                {getGrowthIcon(calculateGrowth(overview?.newCustomers, 0))}
                                <span className="ml-1 text-purple-600 font-medium">
                                    +{overview?.newCustomers || '0'} new
                                </span>
                                <span className="ml-2 text-gray-500">this period</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Total Stars Earned</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {overview?.totalStarsEarned?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="p-3 bg-yellow-100 rounded-lg">
                                    <Star className="h-6 w-6 text-yellow-600" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm">
                                <span className="text-yellow-600 font-medium">
                                    {overview?.totalWashes ? Math.round((overview.totalStarsEarned / overview.totalWashes) * 100) : '0'}%
                                </span>
                                <span className="ml-2 text-gray-500">star rate</span>
                            </div>
                        </div>


                    </div>

                    {/* Recent Activity */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Washes</h3>
                            <div className="space-y-3">
                                {recentWashes?.slice(0, 5).map((wash) => (
                                    <div key={wash.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">{wash.customerName}</p>
                                            <p className="text-sm text-gray-600">{wash.vehicleNumber}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-medium text-gray-900">₹{wash.price}</p>
                                            <p className="text-sm text-gray-600">{wash.washType}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Customers</h3>
                            <div className="space-y-3">
                                {topCustomers?.slice(0, 5).map((customer) => (
                                    <div key={customer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">{customer.name}</p>
                                            <p className="text-sm text-gray-600">{customer.phoneNumber}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center justify-end">
                                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                                <span className="font-medium text-gray-900">{customer.totalStars || 0}</span>
                                            </div>
                                            <p className="text-sm text-gray-600">{customer.totalWashes} washes</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
                <div className="space-y-6">
                    {/* Detailed Analytics */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {/* Vehicle Type Distribution */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">Vehicle Types</h3>
                                <PieChart className="h-5 w-5 text-gray-400" />
                            </div>
                            <div className="space-y-3">
                                {vehicleTypeStats?.map((stat, index) => (
                                    <div key={stat.type} className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full mr-3 ${['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500'][index % 5]
                                                }`}></div>
                                            <span className="text-sm font-medium text-gray-700">{stat.type}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-gray-600">{stat.count}</span>
                                            <span className="text-xs text-gray-400">
                                                ({((stat.count / overview?.totalVehicles) * 100).toFixed(1)}%)
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Wash Type Performance */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">Wash Types</h3>
                                <BarChart3 className="h-5 w-5 text-gray-400" />
                            </div>
                            <div className="space-y-3">
                                {washTypeStats?.map((stat, index) => (
                                    <div key={stat.type} className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full mr-3 ${['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500'][index % 5]
                                                }`}></div>
                                            <span className="text-sm font-medium text-gray-700">{stat.type}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-gray-600">{stat.count}</span>
                                            <span className="text-xs text-gray-400">
                                                ₹{stat.revenue?.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Daily Trends */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Daily Trends</h3>
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <div className="grid grid-cols-7 gap-1 lg:gap-2 overflow-x-auto">
                            {dailyStats?.map((day, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-xs text-gray-500 mb-1">
                                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                    </div>
                                    <div className="text-sm font-medium text-gray-900">{day.washes}</div>
                                    <div className="text-xs text-gray-500">₹{day.revenue?.toFixed(0)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Loyalty Tab */}
            {activeTab === 'loyalty' && (
                <div className="space-y-6">
                    {/* Top Loyal Customers */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Top Loyal Customers</h3>
                            <Star className="h-5 w-5 text-gray-400" />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Customer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Total Washes
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Free Washes
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Vehicles
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Loyalty Score
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {topLoyalCustomers?.slice(0, 5).map((customer, index) => (
                                        <tr key={customer.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                                                    <div className="text-sm text-gray-500">{customer.phoneNumber}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{customer.totalWashes}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{customer.totalFreeWashes}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{customer.totalVehicles}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                                        <div
                                                            className="bg-yellow-500 h-2 rounded-full"
                                                            style={{ width: `${Math.min((customer.totalWashes / 20) * 100, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-sm text-gray-600">
                                                        {Math.min(Math.round((customer.totalWashes / 20) * 100), 100)}%
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
