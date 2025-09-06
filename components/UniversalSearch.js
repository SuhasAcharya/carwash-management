'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, User, Car, Receipt, Phone, Mail } from 'lucide-react';

export default function UniversalSearch({
    onResultSelect,
    placeholder = 'Search customers, vehicles, or washes...',
    className = ''
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);

    // Proper debouncing - API called only when user stops typing
    useEffect(() => {
        setIsTyping(true);
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setIsTyping(false);
        }, 300); // 300ms to ensure user has stopped typing

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Fetch universal search results
    const { data: searchData, isLoading } = useQuery({
        queryKey: ['universal-search', debouncedSearchTerm],
        queryFn: async () => {
            if (!debouncedSearchTerm || debouncedSearchTerm.length < 2) return { results: [] };

            const params = new URLSearchParams({
                q: debouncedSearchTerm,
                type: 'all',
                limit: '10'
            });

            const response = await fetch(`/api/search/suggestions?${params}`);
            if (!response.ok) throw new Error('Failed to fetch search results');
            return response.json();
        },
        enabled: debouncedSearchTerm && debouncedSearchTerm.length >= 2,
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 5 * 60 * 1000, // 5 minutes
    });

    const results = searchData?.suggestions || [];

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen || results.length === 0) return;

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setSelectedIndex(prev =>
                        prev < results.length - 1 ? prev + 1 : prev
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (selectedIndex >= 0 && selectedIndex < results.length) {
                        handleResultSelect(results[selectedIndex]);
                    }
                    break;
                case 'Escape':
                    setIsOpen(false);
                    setSelectedIndex(-1);
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, results, selectedIndex]);

    const handleResultSelect = (result) => {
        onResultSelect(result);
        setIsOpen(false);
        setSelectedIndex(-1);
        setSearchTerm('');
    };

    const getIcon = (resultType) => {
        switch (resultType) {
            case 'customer':
                return <User className="h-4 w-4 text-blue-500" />;
            case 'vehicle':
                return <Car className="h-4 w-4 text-green-500" />;
            case 'wash':
                return <Receipt className="h-4 w-4 text-purple-500" />;
            default:
                return <Search className="h-4 w-4 text-gray-400" />;
        }
    };

    const getTypeLabel = (resultType) => {
        switch (resultType) {
            case 'customer':
                return 'Customer';
            case 'vehicle':
                return 'Vehicle';
            case 'wash':
                return 'Wash';
            default:
                return 'Result';
        }
    };

    return (
        <div className={`relative ${className}`}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                    type="text"
                    placeholder={placeholder}
                    value={searchTerm}
                    onChange={(e) => {
                        const value = e.target.value;
                        setSearchTerm(value);
                        setIsOpen(value.length >= 2);
                        setSelectedIndex(-1);
                    }}
                    onFocus={() => {
                        if (debouncedSearchTerm.length >= 2) {
                            setIsOpen(true);
                        }
                    }}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {(isLoading || isTyping) && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    </div>
                )}
            </div>

            {/* Search Results Dropdown */}
            {isOpen && results.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto">
                    <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Search Results ({results.length})
                        </div>
                    </div>

                    {results.map((result, index) => (
                        <div
                            key={`${result.type}-${result.id}`}
                            onClick={() => handleResultSelect(result)}
                            className={`flex items-center px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 ${index === selectedIndex
                                ? 'bg-blue-50 text-blue-700'
                                : 'hover:bg-gray-50'
                                }`}
                        >
                            {getIcon(result.type)}
                            <div className="ml-3 flex-1">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm font-medium text-gray-900">
                                        {result.text}
                                    </div>
                                    <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                        {getTypeLabel(result.type)}
                                    </div>
                                </div>
                                {result.subtitle && (
                                    <div className="text-xs text-gray-500 mt-1">
                                        {result.subtitle}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* No results message */}
            {isOpen && !isLoading && results.length === 0 && debouncedSearchTerm.length >= 2 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                        <Search className="h-4 w-4 mx-auto mb-2 text-gray-300" />
                        No results found for "{debouncedSearchTerm}"
                        <div className="text-xs mt-1">
                            Try searching by customer name, phone number, or vehicle number
                        </div>
                    </div>
                </div>
            )}

            {/* Search tips */}
            {isOpen && searchTerm.length === 1 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="px-4 py-3 text-sm text-gray-500">
                        <div className="font-medium mb-2">Search Tips:</div>
                        <div className="space-y-1 text-xs">
                            <div className="flex items-center">
                                <User className="h-3 w-3 mr-2 text-blue-500" />
                                Customer names (e.g., "John Smith")
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-3 w-3 mr-2 text-green-500" />
                                Phone numbers (e.g., "1234567890")
                            </div>
                            <div className="flex items-center">
                                <Car className="h-3 w-3 mr-2 text-purple-500" />
                                Vehicle numbers (e.g., "ABC123")
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
