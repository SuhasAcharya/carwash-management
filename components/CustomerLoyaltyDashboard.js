'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star, Car, Users, TrendingUp, Award, Gift, Target, Search } from 'lucide-react';
import Select from '@/components/ui/Select';

export default function CustomerLoyaltyDashboard({ customerId }) {
    const [selectedCustomerId, setSelectedCustomerId] = useState(customerId);
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch global loyalty statistics
    const { data: globalLoyaltyData, isLoading: globalLoading } = useQuery({
        queryKey: ['global-loyalty'],
        queryFn: async () => {
            const response = await fetch('/api/loyalty');
            return response.json();
        },
    });

    // Fetch customers for selection with optimized query
    const { data: customersData, isLoading: customersLoading } = useQuery({
        queryKey: ['customers-for-loyalty'],
        queryFn: async () => {
            const response = await fetch('/api/customers?limit=500&sortBy=name&sortOrder=asc');
            return response.json();
        },
        staleTime: 15 * 60 * 1000, // 15 minutes - customers don't change often
        gcTime: 60 * 60 * 1000, // 1 hour
    });

    // Fetch specific customer loyalty data
    const { data: customerLoyaltyData, isLoading: customerLoading } = useQuery({
        queryKey: ['customer-loyalty', selectedCustomerId],
        queryFn: async () => {
            const response = await fetch(`/api/loyalty?customerId=${selectedCustomerId}`);
            return response.json();
        },
        enabled: !!selectedCustomerId,
    });

    if (globalLoading || customersLoading) {
        return (
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
                        <div className="h-8 bg-gray-200 rounded w-32"></div>
                    </div>
                ))}
            </div>
        );
    }

    const customers = customersData?.customers || [];
    const globalStats = globalLoyaltyData || {};

    // Filter customers based on search
    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phoneNumber.includes(searchTerm)
    );

    const customerOptions = filteredCustomers.map(customer => ({
        value: customer.id,
        label: `${customer.name} - ${customer.phoneNumber}`
    }));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Loyalty Management</h2>
                    <p className="text-gray-600">Track customer loyalty and rewards</p>
                </div>

                {/* Customer Selection */}
                <div className="w-full lg:w-80">
                    <Select
                        label="Select Customer"
                        value={selectedCustomerId}
                        onChange={setSelectedCustomerId}
                        options={customerOptions}
                        placeholder="Choose a customer to view loyalty"
                        searchable
                        searchPlaceholder="Search customers..."
                    />
                </div>
            </div>

            {/* Global Loyalty Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Users className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Customers</p>
                            <p className="text-2xl font-bold text-gray-900">{globalStats.totalCustomers || 0}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Car className="h-4 w-4 text-green-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Washes</p>
                            <p className="text-2xl font-bold text-gray-900">{globalStats.totalWashes || 0}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <Star className="h-4 w-4 text-yellow-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Total Stars Earned</p>
                            <p className="text-2xl font-bold text-gray-900">{globalStats.totalStars || 0}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Gift className="h-4 w-4 text-purple-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-600">Free Washes Given</p>
                            <p className="text-2xl font-bold text-gray-900">{globalStats.totalFreeWashes || 0}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Customer Loyalty Details */}
            {selectedCustomerId && customerLoyaltyData ? (
                <CustomerLoyaltyDetails data={customerLoyaltyData} />
            ) : selectedCustomerId && customerLoading ? (
                <div className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-32"></div>
                </div>
            ) : selectedCustomerId ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
                    <Star className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No loyalty data found</h3>
                    <p className="text-gray-500">This customer hasn't completed any washes yet</p>
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
                    <Award className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Customer</h3>
                    <p className="text-gray-500">Choose a customer from the dropdown above to view their loyalty information</p>
                </div>
            )}
        </div>
    );
}

// Separate component for customer loyalty details
function CustomerLoyaltyDetails({ data }) {
    const { customer, vehicleLoyalty, totalFreeWashesEarned, totalFreeWashesAvailable } = data;

    const getLoyaltyTier = (totalWashes) => {
        if (totalWashes >= 50) return { name: 'Diamond', color: 'text-purple-600', bg: 'bg-purple-100' };
        if (totalWashes >= 30) return { name: 'Platinum', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (totalWashes >= 20) return { name: 'Gold', color: 'text-yellow-600', bg: 'bg-yellow-100' };
        if (totalWashes >= 10) return { name: 'Silver', color: 'text-gray-600', bg: 'bg-gray-100' };
        return { name: 'Bronze', color: 'text-orange-600', bg: 'bg-orange-100' };
    };

    const totalWashes = vehicleLoyalty.reduce((sum, v) => sum + v.totalWashes, 0);
    const loyaltyTier = getLoyaltyTier(totalWashes);

    return (
        <div className="space-y-6">
            {/* Customer Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{customer.name}</h2>
                        <p className="text-gray-600">{customer.phoneNumber}</p>
                        {customer.email && <p className="text-gray-600">{customer.email}</p>}
                    </div>
                    <div className="text-right">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${loyaltyTier.bg} ${loyaltyTier.color}`}>
                            <Award className="h-4 w-4 mr-1" />
                            {loyaltyTier.name} Member
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{totalWashes} total washes</p>
                    </div>
                </div>
            </div>

            {/* Loyalty Program Info */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Loyalty Program</h3>
                    <Star className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{vehicleLoyalty?.length || 0}</div>
                        <div className="text-sm text-blue-600">Vehicles</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">{customer.totalStars}</div>
                        <div className="text-sm text-yellow-600">Total Stars</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{totalFreeWashesEarned}</div>
                        <div className="text-sm text-green-600">Free Washes Earned</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{totalFreeWashesAvailable}</div>
                        <div className="text-sm text-purple-600">Available Now</div>
                    </div>
                </div>
            </div>

            {/* Vehicle Loyalty Cards */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Vehicle Loyalty Status</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {vehicleLoyalty.map((vehicle) => (
                        <div key={vehicle.id} className="bg-white p-6 rounded-lg shadow-sm border">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                    <Car className="h-5 w-5 text-gray-500" />
                                    <h4 className="font-semibold text-gray-900">{vehicle.vehicleNumber}</h4>
                                    <span className="text-sm text-gray-500">({vehicle.vehicleType})</span>
                                </div>
                                {vehicle.freeWashes > 0 && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                        <Gift className="h-3 w-3 mr-1" />
                                        {vehicle.freeWashes} free
                                    </span>
                                )}
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Total Washes:</span>
                                    <span className="font-medium">{vehicle.totalWashes}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Stars Earned:</span>
                                    <span className="font-medium flex items-center">
                                        {vehicle.starsEarned}
                                        <Star className="h-3 w-3 ml-1 text-yellow-500" />
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Free Washes:</span>
                                    <span className="font-medium">{vehicle.freeWashes}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Stars to Next Free:</span>
                                    <span className="font-medium">{vehicle.starsUntilFree} more needed</span>
                                </div>

                                {/* Progress Bar */}
                                <div className="mt-3">
                                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                                        <span>Progress to Free Wash</span>
                                        <span>{vehicle.loyaltyProgress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${vehicle.loyaltyProgress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
