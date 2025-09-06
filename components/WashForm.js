'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Car, Star, Send, AlertCircle, MessageCircle } from 'lucide-react';
import { validateWashForm, sanitizeInput } from '@/lib/validations';
import Select from '@/components/ui/Select';

export default function WashForm() {
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [lastRecordedWash, setLastRecordedWash] = useState(null);
    const queryClient = useQueryClient();

    // Fetch loyalty tiers with optimized caching
    const { data: loyaltyTiers } = useQuery({
        queryKey: ['loyalty-tiers'],
        queryFn: async () => {
            const response = await fetch('/api/loyalty/tiers');
            if (!response.ok) throw new Error('Failed to fetch loyalty tiers');
            return response.json();
        },
        staleTime: 30 * 60 * 1000, // 30 minutes - loyalty tiers rarely change
        gcTime: 2 * 60 * 60 * 1000, // 2 hours
    });

    // Function to check if vehicle is eligible for free wash based on tier benefits
    const isEligibleForFreeWash = (vehicle) => {
        if (!vehicle || !loyaltyTiers) return false;

        const starsEarned = vehicle.starsEarned || 0;

        // Find the current tier based on stars earned
        const currentTier = loyaltyTiers
            .filter(tier => tier.isActive)
            .sort((a, b) => b.minStars - a.minStars)
            .find(tier => starsEarned >= tier.minStars);

        if (!currentTier) return false;

        // Check tier benefits for free wash eligibility
        const benefits = currentTier.benefits || [];
        const freeWashBenefit = benefits.find(benefit =>
            benefit.toLowerCase().includes('free') &&
            benefit.toLowerCase().includes('wash')
        );

        if (!freeWashBenefit) return false;

        // Extract wash interval from benefit text (e.g., "every 5 washes" -> 5)
        const match = freeWashBenefit.match(/every (\d+) washes?/i);
        if (!match) return false;

        const washInterval = parseInt(match[1]);
        const totalWashes = vehicle.washCount || 0;

        // Check if total washes is exactly a multiple of the interval
        return totalWashes > 0 && totalWashes % washInterval === 0;
    };

    const { register, handleSubmit, reset, watch, setValue, formState: { errors }, setError, clearErrors } = useForm({
        mode: 'onSubmit',
        defaultValues: {
            vehicleId: '',
            washType: '',
            price: '',
            notes: '',
            isFreeWash: false
        }
    });

    // Fetch vehicles for dropdown
    const { data: vehiclesData } = useQuery({
        queryKey: ['vehicles-simple'],
        queryFn: async () => {
            const response = await fetch('/api/vehicles/simple?limit=1000');
            return response.json();
        },
    });

    const vehicles = vehiclesData?.vehicles || [];

    // Watch vehicle selection
    const selectedVehicleId = watch('vehicleId');

    useEffect(() => {
        if (selectedVehicleId) {
            const vehicle = vehicles.find(v => v.id === selectedVehicleId);
            setSelectedCustomer(vehicle);
            setSelectedVehicle(vehicle);
        }
    }, [selectedVehicleId, vehicles, setValue]);

    const createWashMutation = useMutation({
        mutationFn: async (data) => {
            const response = await fetch('/api/washes', {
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
        onSuccess: async (data) => {
            toast.success('Wash recorded successfully!');

            // Store the recorded wash for receipt sending
            setLastRecordedWash(data.wash);

            // Invalidate and refetch all relevant queries
            queryClient.invalidateQueries({ queryKey: ['washes'] });
            queryClient.invalidateQueries({ queryKey: ['customers'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            queryClient.invalidateQueries({ queryKey: ['loyalty'] });
            reset();
            setSelectedCustomer(null);
            setSelectedVehicle(null);
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const sendWhatsAppMutation = useMutation({
        mutationFn: async (washId) => {
            const response = await fetch('/api/whatsapp/send-receipt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ washId }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error);
            }

            return response.json();
        },
        onSuccess: (data) => {
            if (data.messageId) {
                toast.success('WhatsApp receipt sent successfully!');
            } else if (data.autoOpened) {
                toast.success('WhatsApp Web opened! Please click "Send" to deliver the message.');
            } else {
                toast.success('WhatsApp URL generated! Click to open and send manually.');
            }
        },
        onError: (error) => {
            if (error.message.includes('Invalid phone number')) {
                toast.error('Customer phone number is invalid for WhatsApp');
            } else {
                toast.error('Failed to send WhatsApp receipt');
            }
        },
    });



    const onSubmit = async (data) => {
        try {
            // Sanitize inputs
            const sanitizedData = {
                vehicleId: data.vehicleId,
                washType: data.washType,
                price: data.price,
                notes: sanitizeInput(data.notes || ''),
                isFreeWash: data.isFreeWash || false
            };

            // Validate form data
            const validation = validateWashForm(sanitizedData);
            if (!validation.isValid) {
                Object.keys(validation.errors).forEach(field => {
                    setError(field, { message: validation.errors[field] });
                });
                toast.error('Please fix the form errors');
                return;
            }

            // Clear any previous errors
            clearErrors();

            const result = await createWashMutation.mutateAsync(sanitizedData);

            // Send WhatsApp receipt if checkbox is checked
            if (data.sendWhatsApp && result.wash?.id) {
                try {
                    await sendWhatsAppMutation.mutateAsync(result.wash.id);
                } catch (error) {
                    console.error('Failed to send WhatsApp receipt:', error);
                    // Don't show error toast as wash was recorded successfully
                }
            }
        } catch (error) {
            toast.error('Failed to record wash');
        }
    };

    const washTypes = [
        { value: 'basic', label: 'Basic Wash', price: 200 },
        { value: 'premium', label: 'Premium Wash', price: 400 },
        { value: 'deluxe', label: 'Deluxe Wash', price: 600 },
    ];

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">Record New Wash</h2>
                    <p className="text-gray-600">Record a wash and track loyalty progress</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                    {/* Vehicle Selection */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center">
                            <Car className="h-5 w-5 mr-2 text-blue-600" />
                            Vehicle Selection
                        </h3>

                        <Select
                            options={vehicles.map((vehicle) => ({
                                value: vehicle.id,
                                label: `${vehicle.name} - ${vehicle.vehicleNumber} (${vehicle.vehicleType}) - ${vehicle.starsEarned || 0} stars`
                            }))}
                            value={watch('vehicleId')}
                            onChange={(value) => setValue('vehicleId', value)}
                            placeholder="Choose a vehicle..."
                            searchable={true}
                            searchPlaceholder="Search by name or vehicle number..."
                            label="Select Vehicle"
                            required={true}
                            error={errors.vehicleId?.message}
                        />
                    </div>

                    {/* Wash Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center">
                            <Car className="h-5 w-5 mr-2 text-green-600" />
                            Wash Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Select
                                    options={washTypes.map((type) => ({
                                        value: type.value,
                                        label: `${type.label} - ₹${type.price}`
                                    }))}
                                    value={watch('washType')}
                                    onChange={(value) => setValue('washType', value)}
                                    placeholder="Select wash type"
                                    label="Wash Type"
                                    required={true}
                                    error={errors.washType?.message}
                                />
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
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Free Wash Option */}
                    {selectedVehicle && isEligibleForFreeWash(selectedVehicle) && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="flex items-center">
                                <Star className="h-5 w-5 text-yellow-600 mr-2" />
                                <div>
                                    <h4 className="text-sm font-medium text-yellow-800">
                                        Free Wash Available!
                                    </h4>
                                    <p className="text-sm text-yellow-700">
                                        This vehicle has earned {selectedVehicle.starsEarned || 0} stars and is eligible for a free wash based on tier benefits.
                                    </p>
                                </div>
                            </div>
                            <label className="flex items-center mt-3">
                                <input
                                    {...register('isFreeWash')}
                                    type="checkbox"
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-700">Mark as free wash</span>
                            </label>
                        </div>
                    )}

                    {/* Notes */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center">
                            <Send className="h-5 w-5 mr-2 text-purple-600" />
                            Additional Notes
                        </h3>

                        <textarea
                            {...register('notes')}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Any special notes about this wash..."
                        />
                    </div>

                    {/* WhatsApp Receipt Option */}
                    <div className={`border-2 rounded-xl p-2 ${selectedVehicle && selectedVehicle.phoneNumber ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200' : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-200'}`}>
                        <div className="flex items-start justify-between ">
                            <div className="flex items-start space-x-3">
                                <div className={`p-2 rounded-lg ${selectedVehicle && selectedVehicle.phoneNumber ? 'bg-blue-100' : 'bg-orange-100'}`}>
                                    <MessageCircle className={`h-5 w-5 ${selectedVehicle && selectedVehicle.phoneNumber ? 'text-blue-600' : 'text-orange-600'}`} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-1">
                                        <h4 className={`text-lg font-semibold ${selectedVehicle && selectedVehicle.phoneNumber ? 'text-blue-800' : 'text-orange-800'}`}>
                                            WhatsApp Receipt
                                        </h4>
                                        {selectedVehicle && selectedVehicle.phoneNumber && (
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    id="sendWhatsApp"
                                                    {...register('sendWhatsApp')}
                                                    className="h-4 w-4 text-blue-600 focus:ring-2 focus:ring-blue-500 border-gray-300 rounded"
                                                />

                                            </div>
                                        )}
                                    </div>
                                    <p className={`text-sm ${selectedVehicle && selectedVehicle.phoneNumber ? 'text-blue-700' : 'text-orange-700'}`}>
                                        {selectedVehicle && selectedVehicle.phoneNumber
                                            ? 'Send receipt to customer'
                                            : 'Phone number missing'
                                        }
                                    </p>
                                </div>
                            </div>
                            {selectedVehicle && selectedVehicle.phoneNumber ? (
                                <div className="flex items-center space-x-2 bg-blue-100 px-3 py-1 rounded-full">
                                    <span className="text-blue-600">📱</span>
                                    <span className="text-sm font-medium text-blue-700">{selectedVehicle.phoneNumber}</span>
                                </div>
                            ) : selectedVehicle && (
                                <div className="flex items-center space-x-2 bg-orange-100 px-3 py-1 rounded-full">
                                    <span className="text-orange-600">⚠️</span>
                                    <span className="text-sm font-medium text-orange-700">No phone number</span>
                                </div>
                            )}
                        </div>

                        {/* Receipt Preview */}
                        {selectedVehicle && selectedVehicle.name && watch('washType') && watch('price') && watch('sendWhatsApp') && (
                            <div className="bg-white rounded-lg p-4 border-2 border-blue-200 shadow-sm mt-4">
                                <div className="flex items-center space-x-2 mb-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-sm font-semibold text-gray-700">Receipt Preview</span>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                                    <div className="text-xs text-gray-800 space-y-2">
                                        <div className="flex justify-between">
                                            <span className="font-medium">Customer:</span>
                                            <span>{selectedVehicle.name}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Vehicle:</span>
                                            <span>{selectedVehicle.vehicleNumber} ({selectedVehicle.vehicleType})</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Wash Type:</span>
                                            <span className="capitalize">{watch('washType')} Wash</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Price:</span>
                                            <span className="font-semibold">₹{watch('price')}</span>
                                        </div>
                                        {watch('isFreeWash') && (
                                            <div className="flex justify-between">
                                                <span className="font-medium">Status:</span>
                                                <span className="text-green-600 font-semibold">🎉 FREE WASH</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end space-x-3 pt-6 border-t">
                        <button
                            type="button"
                            onClick={() => {
                                reset();
                                setSelectedCustomer(null);
                                setSelectedVehicle(null);
                            }}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            Reset
                        </button>
                        <button
                            type="submit"
                            disabled={createWashMutation.isPending || sendWhatsAppMutation.isPending}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {createWashMutation.isPending ? (
                                'Recording Wash...'
                            ) : sendWhatsAppMutation.isPending ? (
                                'Sending Receipt...'
                            ) : (
                                <>
                                    <Car className="h-4 w-4 mr-2" />
                                    Record Wash
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
