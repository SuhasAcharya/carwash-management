// Form validation utilities

export const validatePhoneNumber = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone) return 'Phone number is required';
    if (!phoneRegex.test(phone)) return 'Enter a valid 10-digit phone number starting with 6-9';
    return null;
};

export const validateEmail = (email) => {
    if (!email) return null; // Email is optional
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailRegex.test(email)) return 'Enter a valid email address';
    return null;
};

export const validateVehicleNumber = (vehicleNumber) => {
    if (!vehicleNumber) return 'Vehicle number is required';
    if (vehicleNumber.length < 4) return 'Vehicle number must be at least 4 characters';
    if (vehicleNumber.length > 20) return 'Vehicle number must be less than 20 characters';
    return null;
};

export const validateName = (name) => {
    if (!name) return 'Name is required';
    if (name.length < 2) return 'Name must be at least 2 characters';
    if (name.length > 50) return 'Name must be less than 50 characters';
    if (!/^[a-zA-Z\s]+$/.test(name)) return 'Name can only contain letters and spaces';
    return null;
};

export const validatePrice = (price) => {
    if (!price) return 'Price is required';
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) return 'Price must be a valid number';
    if (numPrice < 0) return 'Price cannot be negative';
    if (numPrice > 10000) return 'Price cannot exceed ₹10,000';
    return null;
};

export const validateWashType = (washType) => {
    const validTypes = ['basic', 'premium', 'deluxe'];
    if (!washType) return 'Wash type is required';
    if (!validTypes.includes(washType)) return 'Please select a valid wash type';
    return null;
};

export const validateVehicleType = (vehicleType) => {
    const validTypes = ['car', 'bike', 'truck', 'suv', 'other'];
    if (!vehicleType) return 'Vehicle type is required';
    if (!validTypes.includes(vehicleType)) return 'Please select a valid vehicle type';
    return null;
};

export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    return input.trim().replace(/[<>]/g, '');
};

export const validateCustomerForm = (data) => {
    const errors = {};

    // Validate name
    const nameError = validateName(data.name);
    if (nameError) errors.name = nameError;

    // Validate phone number
    const phoneError = validatePhoneNumber(data.phoneNumber);
    if (phoneError) errors.phoneNumber = phoneError;

    // Validate email (optional)
    const emailError = validateEmail(data.email);
    if (emailError) errors.email = emailError;

    // Validate vehicle number
    const vehicleNumberError = validateVehicleNumber(data.vehicleNumber);
    if (vehicleNumberError) errors.vehicleNumber = vehicleNumberError;

    // Validate vehicle type
    const vehicleTypeError = validateVehicleType(data.vehicleType);
    if (vehicleTypeError) errors.vehicleType = vehicleTypeError;

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

export const validateWashForm = (data) => {
    const errors = {};

    // Validate vehicle selection
    if (!data.vehicleId) {
        errors.vehicleId = 'Please select a vehicle';
    }

    // Validate wash type
    const washTypeError = validateWashType(data.washType);
    if (washTypeError) errors.washType = washTypeError;

    // Validate price
    const priceError = validatePrice(data.price);
    if (priceError) errors.price = priceError;

    // Validate notes (optional, but limit length)
    if (data.notes && data.notes.length > 500) {
        errors.notes = 'Notes must be less than 500 characters';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
