'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { X, AlertCircle, Save, Trash2, Car } from 'lucide-react';
import { validateWashForm, sanitizeInput } from '@/lib/validations';
import Select from '@/components/ui/Select';

export default function WashEditModal({ wash, isOpen, onClose }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset, watch, setValue, formState: { errors }, setError, clearErrors } = useForm({
        mode: 'onSubmit',
        defaultValues: {
            washType: '',
            price: '',
            status: '',
            notes: '',
            isFreeWash: false
        }
    });

    // Reset form when wash changes
    useEffect(() => {
        if (wash) {
            reset({
                washType: wash.washType || '',
                price: wash.price || '',
                status: wash.status || 'completed',
                notes: wash.notes || '',
                isFreeWash: wash.isFreeWash || false
            });
        }
    }, [wash, reset]);

    const updateWashMutation = useMutation({
        mutationFn: async (data) => {
            const response = await fetch(`/api/washes/${wash.id}`, {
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
            toast.success('Wash updated successfully!');
            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['washes'] });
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

    const deleteWashMutation = useMutation({
        mutationFn: async () => {
            const response = await fetch(`/api/washes/${wash.id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error);
            }

            return response.json();
        },
        onSuccess: () => {
            toast.success('Wash deleted successfully!');
            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['washes'] });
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

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            // Manual validation for Select components
            const errors = {};
            if (!data.washType) {
                errors.washType = 'Wash type is required';
            }
            if (!data.status) {
                errors.status = 'Status is required';
            }
            if (!data.price || data.price <= 0) {
                errors.price = 'Price must be positive';
            }

            if (Object.keys(errors).length > 0) {
                Object.keys(errors).forEach(field => {
                    setError(field, { message: errors[field] });
                });
                toast.error('Please fix the form errors');
                return;
            }

            // Sanitize inputs
            const sanitizedData = {
                washType: data.washType,
                price: parseFloat(data.price) || 0,
                status: data.status,
                notes: sanitizeInput(data.notes || ''),
                isFreeWash: data.isFreeWash || false
            };

            // Clear any previous errors
            clearErrors();

            await updateWashMutation.mutateAsync(sanitizedData);
        } catch (error) {
            toast.error('Failed to update wash');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        setIsSubmitting(true);
        try {
            await deleteWashMutation.mutateAsync();
        } catch (error) {
            toast.error('Failed to delete wash');
        } finally {
            setIsSubmitting(false);
            setShowDeleteConfirm(false);
        }
    };

    if (!isOpen || !wash) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-0">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">Edit Wash Record</h2>
                            <p className="text-gray-600 mt-1">
                                {wash.vehicle.customer.name} - {wash.vehicle.vehicleNumber}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-white/80 transition-all duration-200"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-8">
                    {/* Wash Information */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                <Car className="h-4 w-4 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">Wash Details</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Select
                                    label="Wash Type"
                                    name="washType"
                                    value={watch('washType')}
                                    onChange={(value) => {
                                        setValue('washType', value);
                                        if (value) clearErrors('washType');
                                    }}
                                    options={[
                                        { value: 'basic', label: 'Basic Wash' },
                                        { value: 'premium', label: 'Premium Wash' },
                                        { value: 'deluxe', label: 'Deluxe Wash' },
                                        { value: 'interior', label: 'Interior Clean' }
                                    ]}
                                    placeholder="Select wash type"
                                    required
                                    error={!!errors.washType}
                                    className={errors.washType ? 'border-red-300 bg-red-50' : ''}
                                />
                                {errors.washType && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.washType.message}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Price (₹) *
                                </label>
                                <input
                                    {...register('price', {
                                        required: 'Price is required',
                                        min: { value: 0, message: 'Price must be positive' }
                                    })}
                                    type="number"
                                    step="0.01"
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.price ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                                    placeholder="0.00"
                                />
                                {errors.price && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.price.message}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Select
                                    label="Status"
                                    name="status"
                                    value={watch('status')}
                                    onChange={(value) => {
                                        setValue('status', value);
                                        if (value) clearErrors('status');
                                    }}
                                    options={[
                                        { value: 'completed', label: 'Completed' },
                                        { value: 'pending', label: 'Pending' },
                                        { value: 'cancelled', label: 'Cancelled' }
                                    ]}
                                    placeholder="Select status"
                                    required
                                    error={!!errors.status}
                                    className={errors.status ? 'border-red-300 bg-red-50' : ''}
                                />
                                {errors.status && (
                                    <div className="mt-1 flex items-center text-sm text-red-600">
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        {errors.status.message}
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center">
                                <input
                                    {...register('isFreeWash')}
                                    type="checkbox"
                                    id="isFreeWash"
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isFreeWash" className="ml-2 block text-sm text-gray-700">
                                    Free Wash
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Notes
                            </label>
                            <textarea
                                {...register('notes')}
                                rows={3}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.notes ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                                placeholder="Additional notes..."
                            />
                            {errors.notes && (
                                <div className="mt-1 flex items-center text-sm text-red-600">
                                    <AlertCircle className="h-4 w-4 mr-1" />
                                    {errors.notes.message}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => setShowDeleteConfirm(true)}
                            className="flex items-center px-4 py-3 text-sm font-medium text-red-700 bg-red-50 rounded-xl hover:bg-red-100 focus:ring-2 focus:ring-red-500 transition-all duration-200"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Wash
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center px-8 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {isSubmitting ? 'Updating...' : 'Update Wash'}
                        </button>
                    </div>
                </form>

                {/* Delete Confirmation Modal */}
                {showDeleteConfirm && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 border-0">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                    <Trash2 className="h-5 w-5 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Delete Wash Record</h3>
                                    <p className="text-gray-600 text-sm">This action cannot be undone</p>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-6">
                                Are you sure you want to delete this wash record? This will permanently remove the wash data and may affect loyalty calculations.
                            </p>
                            <div className="flex items-center justify-end space-x-3">
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={isSubmitting}
                                    className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 disabled:opacity-50 transition-all duration-200 shadow-lg"
                                >
                                    {isSubmitting ? 'Deleting...' : 'Delete Wash'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
