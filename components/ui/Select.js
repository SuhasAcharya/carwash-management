'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';

export default function Select({
    options = [],
    value,
    onChange,
    placeholder = 'Select an option',
    searchable = false,
    searchPlaceholder = 'Search...',
    className = '',
    disabled = false,
    error = false,
    required = false,
    label = '',
    name = ''
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOption, setSelectedOption] = useState(null);
    const selectRef = useRef(null);
    const searchRef = useRef(null);

    // Find selected option
    useEffect(() => {
        const option = options.find(opt => opt.value === value);
        setSelectedOption(option);
    }, [value, options]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focus search input when dropdown opens
    useEffect(() => {
        if (isOpen && searchable && searchRef.current) {
            setTimeout(() => searchRef.current?.focus(), 100);
        }
    }, [isOpen, searchable]);

    // Filter options based on search term
    const filteredOptions = searchable
        ? options.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : options;

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        onChange(option.value);
        setIsOpen(false);
        setSearchTerm('');
    };

    const handleClear = (e) => {
        e.stopPropagation();
        setSelectedOption(null);
        onChange('');
        setSearchTerm('');
    };

    const baseClasses = `relative w-full bg-white border rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all duration-200 ${error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <div ref={selectRef} className={baseClasses}>
                {/* Selected value display */}
                <div
                    className="flex items-center justify-between px-3 py-2 min-h-[42px]"
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                >
                    <div className="flex-1 min-w-0">
                        {selectedOption ? (
                            <span className="text-gray-900 truncate block">
                                {selectedOption.label}
                            </span>
                        ) : (
                            <span className="text-gray-500 truncate block">
                                {placeholder}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center space-x-2 ml-2">
                        {selectedOption && !disabled && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="text-gray-400 hover:text-gray-600 p-1"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                        <ChevronDown
                            className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                                }`}
                        />
                    </div>
                </div>

                {/* Dropdown */}
                {isOpen && (
                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-hidden">
                        {/* Search input */}
                        {searchable && (
                            <div className="p-2 border-b border-gray-100">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <input
                                        ref={searchRef}
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder={searchPlaceholder}
                                        className="w-full pl-10 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Options list */}
                        <div className="max-h-48 overflow-y-auto">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option) => (
                                    <div
                                        key={option.value}
                                        className={`px-3 py-2 text-sm cursor-pointer transition-colors duration-150 ${option.value === value
                                                ? 'bg-blue-50 text-blue-700 font-medium'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                        onClick={() => handleOptionSelect(option)}
                                    >
                                        {option.label}
                                    </div>
                                ))
                            ) : (
                                <div className="px-3 py-4 text-sm text-gray-500 text-center">
                                    {searchTerm ? 'No options found' : 'No options available'}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div className="mt-1 flex items-center text-sm text-red-600">
                    <span className="h-4 w-4 mr-1">⚠️</span>
                    {error}
                </div>
            )}
        </div>
    );
}
