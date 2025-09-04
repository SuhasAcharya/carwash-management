'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { X, AlertCircle, Save, Trash2, User, Car } from 'lucide-react';
import { validateCustomerForm, sanitizeInput } from '@/lib/validations';
import Select from '@/components/ui/Select';

export default function CustomerEditModal({ customer, isOpen, onClose }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset, watch, setValue, formState: { errors }, setError, clearErrors } = useForm({
        mode: 'onSubmit',
        defaultValues: {
            name: '',
            phoneNumber: '',
            email: '',
            vehicleNumber: '',
            vehicleType: ''
        }
    });

    // Reset form when customer changes
    useEffect(() => {
        if (customer) {
            reset({
                name: customer.name || '',
                phoneNumber: customer.phoneNumber || '',
                email: customer.email || '',
                vehicleNumber: customer.vehicles?.[0]?.vehicleNumber || '',
                vehicleType: customer.vehicles?.[0]?.vehicleType || ''
            });
        }
    }, [customer, reset]);

    const updateCustomerMutation = useMutation({
        mutationFn: async (data) => {
            const response = await fetch(`/api/customers/${customer.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error);
            }

            return response.json();
        },
        onSuccess: () => {
            toast.success('Customer updated successfully!');
            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['customers'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            queryClient.invalidateQueries({ queryKey: ['loyalty'] });
            onClose();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const deleteCustomerMutation = useMutation({
        mutationFn: async () => {
            const response = await fetch(`/api/customers/${customer.id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error);
            }

            return response.json();
        },
        onSuccess: () => {
            toast.success('Customer deleted successfully!');
            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['customers'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            queryClient.invalidateQueries({ queryKey: ['washes'] });
            queryClient.invalidateQueries({ queryKey: ['loyalty'] });
            onClose();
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
                vehicleNumber: sanitizeInput(data.vehicleNumber),
                vehicleType: data.vehicleType,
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

            await updateCustomerMutation.mutateAsync(sanitizedData);
        } catch (error) {
            toast.error('Failed to update customer');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        setIsSubmitting(true);
        try {
            await deleteCustomerMutation.mutateAsync();
        } catch (error) {
            toast.error('Failed to delete customer');
        } finally {
            setIsSubmitting(false);
            setShowDeleteConfirm(false);
        }
    };

    if (!isOpen || !customer) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-0">
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Edit Customer</h2>
                            <p className="text-gray-600 mt-1">Update customer information and vehicle details</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-white/80 transition-all duration-200"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-8">
                    {/* Customer Information */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <User className="h-4 w-4 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">Customer Information</h3>
                        </div>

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
                                <input
                                    {...register('phoneNumber', { required: 'Phone number is required' })}
                                    type="tel"
                                    maxLength="10"
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.phoneNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    placeholder="9876543210"
                                />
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
                            <input
                                {...register('email')}
                                type="email"
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                    }`}
                                placeholder="customer@example.com"
                            />
                            {errors.email && (
                                <div className="mt-1 flex items-center text-sm text-red-600">
                                    <AlertCircle className="h-4 w-4 mr-1" />
                                    {errors.email.message}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Vehicle Information */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                <Car className="h-4 w-4 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">Vehicle Information</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Vehicle Number *
                                </label>
                                <input
                                    {...register('vehicleNumber', { required: 'Vehicle number is required' })}
                                    type="text"
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.vehicleNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    placeholder="KA01AB1234"
                                />
                                {errors.vehicleNumber && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.vehicleNumber.message}
                                    </div>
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
                                    value={watch('vehicleType')}
                                    onChange={(value) => setValue('vehicleType', value)}
                                    placeholder="Select type"
                                    label="Vehicle Type"
                                    required={true}
                                    error={errors.vehicleType?.message}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => setShowDeleteConfirm(true)}
                            className="flex items-center px-4 py-3 text-sm font-medium text-red-700 bg-red-50 rounded-xl hover:bg-red-100 focus:ring-2 focus:ring-red-500 transition-all duration-200"
                            disabled={isSubmitting}
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Customer
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>

                {/* Delete Confirmation Modal */}
                {showDeleteConfirm && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-60">
                        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 border-0">
                            <div className="p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                        <Trash2 className="h-5 w-5 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">Delete Customer</h3>
                                        <p className="text-gray-600 text-sm">This action cannot be undone</p>
                                    </div>
                                </div>
                                <p className="text-gray-700 mb-6">
                                    Are you sure you want to delete this customer? All associated data will be permanently removed.
                                    {customer.washCount > 0 && (
                                        <span className="block mt-3 p-3 bg-red-50 rounded-lg text-red-700 text-sm font-medium">
                                            ⚠️ This customer has {customer.washCount} wash records that will also be deleted.
                                        </span>
                                    )}
                                </p>
                                <div className="flex justify-end space-x-3">
                                    <button
                                        onClick={() => setShowDeleteConfirm(false)}
                                        className="px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200"
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Deleting...' : 'Delete Customer'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
