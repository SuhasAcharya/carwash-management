'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, X, Calendar, Car, Users, Star } from 'lucide-react';

export default function AdvancedSearch({
    onSearch,
    type = 'customers',
    placeholder = 'Search...',
    showFilters = true
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [filters, setFilters] = useState({});

    // Proper debouncing - API called only when user stops typing
    useEffect(() => {
        setIsTyping(true);
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setIsTyping(false);
        }, 300); // 300ms to ensure user has stopped typing

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Filter options based on type
    const getFilterOptions = () => {
        switch (type) {
            case 'customers':
                return {
                    tags: ['VIP', 'Regular', 'New', 'Premium'],
                    vehicleType: ['Car', 'SUV', 'Truck', 'Motorcycle', 'Other'],
                    washCount: ['0-5', '6-10', '11-20', '20+'],
                    dateRange: ['Today', 'This Week', 'This Month', 'This Year']
                };
            case 'washes':
                return {
                    washType: ['Basic', 'Premium', 'Deluxe', 'Interior', 'Exterior'],
                    status: ['Completed', 'Pending', 'Cancelled'],
                    priceRange: ['0-200', '201-500', '501-1000', '1000+'],
                    dateRange: ['Today', 'This Week', 'This Month', 'This Year']
                };
            case 'vehicles':
                return {
                    vehicleType: ['Car', 'SUV', 'Truck', 'Motorcycle', 'Other'],
                    washCount: ['0-5', '6-10', '11-20', '20+'],
                    freeWashes: ['0', '1', '2+'],
                    dateRange: ['Today', 'This Week', 'This Month', 'This Year']
                };
            default:
                return {};
        }
    };

    const filterOptions = getFilterOptions();

    useEffect(() => {
        onSearch({ searchTerm: debouncedSearchTerm, filters });
    }, [debouncedSearchTerm, filters, onSearch]);

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };

    const clearFilters = () => {
        setFilters({});
        setSearchTerm('');
    };

    const hasActiveFilters = Object.keys(filters).length > 0 || searchTerm.length > 0;

    return (
        <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {hasActiveFilters && (
                    <button
                        onClick={clearFilters}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {/* Filter Toggle */}
            {showFilters && (
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center text-sm text-gray-600 hover:text-gray-900"
                    >
                        <Filter className="h-4 w-4 mr-1" />
                        Filters
                        {hasActiveFilters && (
                            <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                {Object.keys(filters).length + (searchTerm ? 1 : 0)}
                            </span>
                        )}
                    </button>
                </div>
            )}

            {/* Advanced Filters */}
            {isExpanded && showFilters && (
                <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
                    {/* Tags Filter */}
                    {filterOptions.tags && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.tags.map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => handleFilterChange('tags', filters.tags === tag ? null : tag)}
                                        className={`px-3 py-1 text-xs rounded-full border ${filters.tags === tag
                                            ? 'bg-blue-100 text-blue-800 border-blue-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Vehicle Type Filter */}
                    {filterOptions.vehicleType && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.vehicleType.map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => handleFilterChange('vehicleType', filters.vehicleType === type ? null : type)}
                                        className={`px-3 py-1 text-xs rounded-full border flex items-center ${filters.vehicleType === type
                                            ? 'bg-green-100 text-green-800 border-green-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        <Car className="h-3 w-3 mr-1" />
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Wash Type Filter */}
                    {filterOptions.washType && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Wash Type</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.washType.map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => handleFilterChange('washType', filters.washType === type ? null : type)}
                                        className={`px-3 py-1 text-xs rounded-full border ${filters.washType === type
                                            ? 'bg-purple-100 text-purple-800 border-purple-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Status Filter */}
                    {filterOptions.status && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.status.map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => handleFilterChange('status', filters.status === status ? null : status)}
                                        className={`px-3 py-1 text-xs rounded-full border ${filters.status === status
                                            ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Wash Count Filter */}
                    {filterOptions.washCount && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Wash Count</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.washCount.map((range) => (
                                    <button
                                        key={range}
                                        onClick={() => handleFilterChange('washCount', filters.washCount === range ? null : range)}
                                        className={`px-3 py-1 text-xs rounded-full border flex items-center ${filters.washCount === range
                                            ? 'bg-blue-100 text-blue-800 border-blue-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        <Star className="h-3 w-3 mr-1" />
                                        {range}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Price Range Filter */}
                    {filterOptions.priceRange && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.priceRange.map((range) => (
                                    <button
                                        key={range}
                                        onClick={() => handleFilterChange('priceRange', filters.priceRange === range ? null : range)}
                                        className={`px-3 py-1 text-xs rounded-full border ${filters.priceRange === range
                                            ? 'bg-green-100 text-green-800 border-green-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        ₹{range}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Free Washes Filter */}
                    {filterOptions.freeWashes && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Free Washes</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.freeWashes.map((count) => (
                                    <button
                                        key={count}
                                        onClick={() => handleFilterChange('freeWashes', filters.freeWashes === count ? null : count)}
                                        className={`px-3 py-1 text-xs rounded-full border flex items-center ${filters.freeWashes === count
                                            ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        <Star className="h-3 w-3 mr-1" />
                                        {count}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Date Range Filter */}
                    {filterOptions.dateRange && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.dateRange.map((range) => (
                                    <button
                                        key={range}
                                        onClick={() => handleFilterChange('dateRange', filters.dateRange === range ? null : range)}
                                        className={`px-3 py-1 text-xs rounded-full border flex items-center ${filters.dateRange === range
                                            ? 'bg-purple-100 text-purple-800 border-purple-300'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                            }`}
                                    >
                                        <Calendar className="h-3 w-3 mr-1" />
                                        {range}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                        <div className="pt-4 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Active Filters:</span>
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-red-600 hover:text-red-800"
                                >
                                    Clear All
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {searchTerm && (
                                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                        Search: "{searchTerm}"
                                    </span>
                                )}
                                {Object.entries(filters).map(([key, value]) => (
                                    value && (
                                        <span key={key} className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                                            {key}: {value}
                                        </span>
                                    )
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
