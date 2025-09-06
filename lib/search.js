// Optimized search utilities for better performance

/**
 * Build optimized search conditions for customers
 * Searches across: Customer Name, Contact (Phone), Vehicle Number
 */
export const buildCustomerSearchConditions = (searchTerm) => {
    if (!searchTerm || searchTerm.length < 2) return {};

    const trimmedSearch = searchTerm.trim();

    // If search term looks like a phone number, prioritize phone search
    if (/^[\d\s\-\+\(\)]+$/.test(trimmedSearch)) {
        return {
            OR: [
                { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } },
                { vehicles: { some: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } } }
            ]
        };
    }

    // If search term looks like a vehicle number (alphanumeric with possible spaces/dashes)
    if (/^[A-Z0-9\s\-]+$/i.test(trimmedSearch)) {
        return {
            OR: [
                { vehicles: { some: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } } },
                { name: { contains: trimmedSearch, mode: 'insensitive' } },
                { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } }
            ]
        };
    }

    // If search term looks like an email, prioritize email search
    if (trimmedSearch.includes('@')) {
        return {
            OR: [
                { email: { contains: trimmedSearch, mode: 'insensitive' } },
                { name: { contains: trimmedSearch, mode: 'insensitive' } },
                { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } }
            ]
        };
    }

    // For general text searches, search across all fields with smart prioritization
    return {
        OR: [
            // Prioritize exact name matches
            { name: { startsWith: trimmedSearch, mode: 'insensitive' } },
            // Then partial name matches
            { name: { contains: trimmedSearch, mode: 'insensitive' } },
            // Phone number matches
            { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } },
            // Email matches
            { email: { contains: trimmedSearch, mode: 'insensitive' } },
            // Vehicle number matches
            { vehicles: { some: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } } }
        ]
    };
};

/**
 * Build optimized search conditions for vehicles
 * Searches across: Vehicle Number, Customer Name, Contact (Phone)
 */
export const buildVehicleSearchConditions = (searchTerm) => {
    if (!searchTerm || searchTerm.length < 2) return {};

    const trimmedSearch = searchTerm.trim();

    // If search term looks like a vehicle number, prioritize vehicle number search
    if (/^[A-Z0-9\s\-]+$/i.test(trimmedSearch)) {
        return {
            OR: [
                { vehicleNumber: { startsWith: trimmedSearch, mode: 'insensitive' } },
                { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } },
                { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } },
                { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } }
            ]
        };
    }

    // If search term looks like a phone number
    if (/^[\d\s\-\+\(\)]+$/.test(trimmedSearch)) {
        return {
            OR: [
                { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } },
                { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } },
                { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } }
            ]
        };
    }

    // For general searches, search across all fields
    return {
        OR: [
            // Prioritize customer name matches
            { customer: { name: { startsWith: trimmedSearch, mode: 'insensitive' } } },
            { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } },
            // Then vehicle number matches
            { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } },
            // Then phone number matches
            { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } },
            // Then email matches
            { customer: { email: { contains: trimmedSearch, mode: 'insensitive' } } }
        ]
    };
};

/**
 * Build optimized search conditions for washes
 * Searches across: Vehicle Number, Customer Name, Contact (Phone)
 */
export const buildWashSearchConditions = (searchTerm) => {
    if (!searchTerm || searchTerm.length < 2) return {};

    const trimmedSearch = searchTerm.trim();

    // If search term looks like a vehicle number, prioritize vehicle search
    if (/^[A-Z0-9\s\-]+$/i.test(trimmedSearch)) {
        return {
            OR: [
                { vehicle: { vehicleNumber: { startsWith: trimmedSearch, mode: 'insensitive' } } },
                { vehicle: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } },
                { vehicle: { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } } },
                { vehicle: { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } } }
            ]
        };
    }

    // If search term looks like a phone number
    if (/^[\d\s\-\+\(\)]+$/.test(trimmedSearch)) {
        return {
            OR: [
                { vehicle: { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } } },
                { vehicle: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } },
                { vehicle: { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } } }
            ]
        };
    }

    // For general searches, search across all fields
    return {
        OR: [
            // Prioritize customer name matches
            { vehicle: { customer: { name: { startsWith: trimmedSearch, mode: 'insensitive' } } } },
            { vehicle: { customer: { name: { contains: trimmedSearch, mode: 'insensitive' } } } },
            // Then vehicle number matches
            { vehicle: { vehicleNumber: { contains: trimmedSearch, mode: 'insensitive' } } },
            // Then phone number matches
            { vehicle: { customer: { phoneNumber: { contains: trimmedSearch, mode: 'insensitive' } } } },
            // Then email matches
            { vehicle: { customer: { email: { contains: trimmedSearch, mode: 'insensitive' } } } }
        ]
    };
};

/**
 * Optimize search term for better performance
 */
export const optimizeSearchTerm = (searchTerm) => {
    if (!searchTerm) return '';

    // Remove extra whitespace and limit length
    const trimmed = searchTerm.trim();

    // Limit search term length to prevent very expensive queries
    if (trimmed.length > 50) {
        return trimmed.substring(0, 50);
    }

    return trimmed;
};

/**
 * Check if search term is too short or too long
 */
export const isValidSearchTerm = (searchTerm) => {
    if (!searchTerm) return false;
    const trimmed = searchTerm.trim();
    return trimmed.length >= 2 && trimmed.length <= 50;
};

/**
 * Get search suggestions based on search term
 */
export const getSearchSuggestions = (searchTerm, existingData = []) => {
    if (!searchTerm || searchTerm.length < 2) return [];

    const trimmed = searchTerm.toLowerCase();
    const suggestions = [];

    // Extract unique suggestions from existing data
    const seen = new Set();

    existingData.forEach(item => {
        if (item.name && item.name.toLowerCase().includes(trimmed) && !seen.has(item.name)) {
            suggestions.push({ type: 'name', value: item.name });
            seen.add(item.name);
        }
        if (item.phoneNumber && item.phoneNumber.includes(trimmed) && !seen.has(item.phoneNumber)) {
            suggestions.push({ type: 'phone', value: item.phoneNumber });
            seen.add(item.phoneNumber);
        }
        if (item.vehicleNumber && item.vehicleNumber.toLowerCase().includes(trimmed) && !seen.has(item.vehicleNumber)) {
            suggestions.push({ type: 'vehicle', value: item.vehicleNumber });
            seen.add(item.vehicleNumber);
        }
    });

    return suggestions.slice(0, 5); // Limit to 5 suggestions
};
