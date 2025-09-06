'use client';

import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, User, Car, Receipt } from 'lucide-react';

export default function SearchSuggestions({
    searchTerm,
    onSuggestionSelect,
    type = 'all',
    placeholder = 'Search...',
    className = ''
}) {
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef(null);
    const suggestionsRef = useRef(null);

    // Proper debouncing - API called only when user stops typing
    useEffect(() => {
        setIsTyping(true);
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setIsTyping(false);
        }, 300); // 300ms to ensure user has stopped typing

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Fetch suggestions
    const { data: suggestionsData, isLoading } = useQuery({
        queryKey: ['search-suggestions', debouncedSearchTerm, type],
        queryFn: async () => {
            if (!debouncedSearchTerm || debouncedSearchTerm.length < 2) return { suggestions: [] };

            const params = new URLSearchParams({
                q: debouncedSearchTerm,
                type,
                limit: '5'
            });

            const response = await fetch(`/api/search/suggestions?${params}`);
            if (!response.ok) throw new Error('Failed to fetch suggestions');
            return response.json();
        },
        enabled: debouncedSearchTerm && debouncedSearchTerm.length >= 2,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
    });

    const suggestions = suggestionsData?.suggestions || [];

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen || suggestions.length === 0) return;

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setSelectedIndex(prev =>
                        prev < suggestions.length - 1 ? prev + 1 : prev
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
                        handleSuggestionSelect(suggestions[selectedIndex]);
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
    }, [isOpen, suggestions, selectedIndex]);

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(e.target)) {
                setIsOpen(false);
                setSelectedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSuggestionSelect = (suggestion) => {
        onSuggestionSelect(suggestion);
        setIsOpen(false);
        setSelectedIndex(-1);
    };

    const getIcon = (suggestionType) => {
        switch (suggestionType) {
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

    return (
        <div className={`relative ${className}`} ref={suggestionsRef}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                    ref={inputRef}
                    type="text"
                    placeholder={placeholder}
                    value={searchTerm}
                    onChange={(e) => {
                        const value = e.target.value;
                        onSuggestionSelect({ value });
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

            {/* Suggestions Dropdown */}
            {isOpen && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                        <div
                            key={`${suggestion.type}-${suggestion.id}`}
                            onClick={() => handleSuggestionSelect(suggestion)}
                            className={`flex items-center px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 ${index === selectedIndex
                                ? 'bg-blue-50 text-blue-700'
                                : 'hover:bg-gray-50'
                                }`}
                        >
                            {getIcon(suggestion.type)}
                            <div className="ml-3 flex-1">
                                <div className="text-sm font-medium text-gray-900">
                                    {suggestion.text}
                                </div>
                                {suggestion.subtitle && (
                                    <div className="text-xs text-gray-500">
                                        {suggestion.subtitle}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* No suggestions message */}
            {isOpen && !isLoading && suggestions.length === 0 && debouncedSearchTerm.length >= 2 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                        No suggestions found for "{debouncedSearchTerm}"
                    </div>
                </div>
            )}
        </div>
    );
}
