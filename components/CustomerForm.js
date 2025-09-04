'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Car, User, Phone, Mail, AlertCircle } from 'lucide-react';
import { validateCustomerForm, sanitizeInput } from '@/lib/validations';
import Select from '@/components/ui/Select';

export default function CustomerForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset, watch, setValue, formState: { errors }, setError, clearErrors } = useForm({
        mode: 'onSubmit',
        defaultValues: {
            name: '',
            phoneNumber: '',
            email: '',
            vehicle: {
                number: '',
                type: ''
            }
        }
    });

    const createCustomerMutation = useMutation({
        mutationFn: async (data) => {
            const response = await fetch('/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error);
            }

            return response.json();
        },
        onSuccess: (data) => {
            toast.success('Customer created successfully!');
            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['customers'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            queryClient.invalidateQueries({ queryKey: ['loyalty'] });
            reset();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            // Sanitize inputs
            const sanitizedData = {
                name: sanitizeInput(data.name),
                phoneNumber: sanitizeInput(data.phoneNumber),
                email: sanitizeInput(data.email),
                vehicleNumber: sanitizeInput(data.vehicle.number),
                vehicleType: data.vehicle.type,
            };

            // Validate form data
            const validation = validateCustomerForm(sanitizedData);
            if (!validation.isValid) {
                Object.keys(validation.errors).forEach(field => {
                    setError(field, { message: validation.errors[field] });
                });
                toast.error('Please fix the form errors');
                return;
            }

            // Clear any previous errors
            clearErrors();

            // Flatten the data structure for the new schema
            const customerData = {
                phoneNumber: sanitizedData.phoneNumber,
                name: sanitizedData.name,
                email: sanitizedData.email,
                vehicleNumber: sanitizedData.vehicleNumber,
                vehicleType: sanitizedData.vehicleType,
            };

            await createCustomerMutation.mutateAsync(customerData);
        } catch (error) {
            toast.error('Failed to create customer');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">Add New Customer</h2>
                    <p className="text-gray-600">Register a new customer and their vehicle</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                    {/* Customer Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center">
                            <User className="h-5 w-5 mr-2 text-blue-600" />
                            Customer Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name *
                                </label>
                                <input
                                    {...register('name', { required: 'Name is required' })}
                                    type="text"
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter full name"
                                />
                                {errors.name && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.name.message}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number *
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                    <input
                                        {...register('phoneNumber', { required: 'Phone number is required' })}
                                        type="tel"
                                        maxLength="10"
                                        className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.phoneNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                            }`}
                                        placeholder="9876543210"
                                    />
                                </div>
                                {errors.phoneNumber && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.phoneNumber.message}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <input
                                    {...register('email')}
                                    type="email"
                                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    placeholder="customer@example.com"
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Vehicle Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center">
                            <Car className="h-5 w-5 mr-2 text-green-600" />
                            Vehicle Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Vehicle Number *
                                </label>
                                <input
                                    {...register('vehicle.number', { required: 'Vehicle number is required' })}
                                    type="text"
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.vehicle?.number ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    placeholder="KA01AB1234"
                                />
                                {errors.vehicle?.number && (
                                    <p className="mt-1 text-sm text-red-600">{errors.vehicle.number.message}</p>
                                )}
                            </div>

                            <div>
                                <Select
                                    options={[
                                        { value: 'car', label: 'Car' },
                                        { value: 'bike', label: 'Bike' },
                                        { value: 'truck', label: 'Truck' },
                                        { value: 'suv', label: 'SUV' },
                                        { value: 'other', label: 'Other' }
                                    ]}
                                    value={watch('vehicle.type')}
                                    onChange={(value) => setValue('vehicle.type', value)}
                                    placeholder="Select type"
                                    label="Vehicle Type"
                                    required={true}
                                    error={errors.vehicle?.type?.message}
                                />
                            </div>
                        </div>

                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end space-x-3 pt-6 border-t">
                        <button
                            type="button"
                            onClick={() => reset()}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            Reset
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Adding Customer...' : 'Add Customer'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
