'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Star, Award, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import Select from '@/components/ui/Select';

export default function LoyaltyManagement() {
    const [showTierModal, setShowTierModal] = useState(false);
    const [editingTier, setEditingTier] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletingTier, setDeletingTier] = useState(null);
    const queryClient = useQueryClient();

    // Fetch loyalty tiers
    const { data: tiers, isLoading } = useQuery({
        queryKey: ['loyalty-tiers'],
        queryFn: async () => {
            const response = await fetch('/api/loyalty/tiers');
            if (!response.ok) throw new Error('Failed to fetch loyalty tiers');
            return response.json();
        }
    });



    // Create/Update tier mutation
    const tierMutation = useMutation({
        mutationFn: async (data) => {
            const url = editingTier ? `/api/loyalty/tiers/${editingTier.id}` : '/api/loyalty/tiers';
            const method = editingTier ? 'PUT' : 'POST';

            console.log('Sending tier data:', data); // Debug log

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to save tier');
            }
            return response.json();
        },
        onSuccess: () => {
            toast.success(editingTier ? 'Tier updated successfully!' : 'Tier created successfully!');
            setShowTierModal(false);
            setEditingTier(null);
            queryClient.invalidateQueries(['loyalty-management']);
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    // Delete tier mutation
    const deleteTierMutation = useMutation({
        mutationFn: async (tierId) => {
            const response = await fetch(`/api/loyalty/tiers/${tierId}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete tier');
            return response.json();
        },
        onSuccess: () => {
            toast.success('Tier deleted successfully!');
            queryClient.invalidateQueries(['loyalty-management']);
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
                        <div className="h-8 bg-gray-200 rounded w-32"></div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Loyalty Management</h2>
                    <p className="text-gray-600">Configure customer loyalty tiers</p>
                </div>
            </div>

            {/* Enhanced Program Info */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-sm border border-blue-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Star className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Loyalty Program</h3>
                            <p className="text-gray-600">Reward your customers with our star-based system</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <Star className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-yellow-600">1</div>
                                <div className="text-sm text-gray-600">Star per Wash</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Award className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-green-600">{tiers?.length || 0}</div>
                                <div className="text-sm text-gray-600">Active Tiers</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <Award className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-purple-600">{tiers?.length || 0}</div>
                                <div className="text-sm text-gray-600">Customer Tiers</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <p className="text-sm text-blue-800 font-medium">
                            Customers automatically progress through tiers based on total stars earned
                        </p>
                    </div>
                </div>
            </div>

            {/* Loyalty Tiers */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Loyalty Tiers</h3>
                            <p className="text-gray-600">Configure customer tiers based on stars earned</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingTier(null);
                                setShowTierModal(true);
                            }}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200"
                        >
                            <Plus className="h-5 w-5 mr-2" />
                            Add New Tier
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {tiers && tiers.length > 0 ? (
                        <div className="space-y-4">
                            {tiers.map((tier) => (
                                <div key={tier.id} className="flex items-center justify-between p-4 border rounded-lg">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-blue-100">
                                            <Award className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{tier.name}</h4>
                                            <p className="text-sm text-gray-600">
                                                {tier.minStars}+ stars
                                            </p>
                                            <p className="text-sm text-gray-500">{tier.description}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => {
                                                setEditingTier(tier);
                                                setShowTierModal(true);
                                            }}
                                            className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setDeletingTier(tier);
                                                setShowDeleteModal(true);
                                            }}
                                            className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Award className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No loyalty tiers configured</h3>
                            <p className="text-gray-500">Create your first loyalty tier to get started</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Tier Modal */}
            {showTierModal && (
                <TierModal
                    tier={editingTier}
                    onClose={() => {
                        setShowTierModal(false);
                        setEditingTier(null);
                    }}
                    onSave={(data) => tierMutation.mutate(data)}
                />
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <DeleteConfirmationModal
                    tier={deletingTier}
                    onClose={() => {
                        setShowDeleteModal(false);
                        setDeletingTier(null);
                    }}
                    onConfirm={() => {
                        deleteTierMutation.mutate(deletingTier.id);
                        setShowDeleteModal(false);
                        setDeletingTier(null);
                    }}
                />
            )}
        </div>
    );
}



// Delete Confirmation Modal Component
function DeleteConfirmationModal({ tier, onClose, onConfirm }) {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full border-0">
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-red-50 to-pink-50 rounded-t-3xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                <Trash2 className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Delete Tier</h2>
                                <p className="text-gray-600 mt-1">Are you sure you want to delete this tier?</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-white/80 transition-all duration-200"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <h3 className="font-semibold text-gray-900 mb-2">{tier?.name}</h3>
                        <p className="text-sm text-gray-600">{tier?.description}</p>
                        <p className="text-sm text-gray-500 mt-1">{tier?.minStars}+ stars</p>
                    </div>

                    <p className="text-gray-600 text-sm">
                        This action cannot be undone. The tier will be permanently removed from the system.
                    </p>
                </div>

                <div className="flex justify-end p-6 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={onClose}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800 focus:ring-2 focus:ring-red-500 shadow-lg transition-all duration-200"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Tier
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Tier Modal Component
function TierModal({ tier, onClose, onSave }) {
    const [formData, setFormData] = useState({
        name: tier?.name || '',
        minStars: tier?.minStars || 0,
        description: tier?.description || '',
        benefits: tier?.benefits || []
    });

    const [newBenefit, setNewBenefit] = useState('');

    const addBenefit = () => {
        if (newBenefit.trim()) {
            setFormData(prev => ({
                ...prev,
                benefits: [...prev.benefits, newBenefit.trim()]
            }));
            setNewBenefit('');
        }
    };

    const removeBenefit = (index) => {
        setFormData(prev => ({
            ...prev,
            benefits: prev.benefits.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-0">
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                {tier ? 'Edit Loyalty Tier' : 'Create Loyalty Tier'}
                            </h2>
                            <p className="text-gray-600 mt-1">Configure tier details and benefits</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-white/80 transition-all duration-200"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tier Name *
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g., Gold, Platinum"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Minimum Stars *
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={formData.minStars || ''}
                                onChange={(e) => setFormData(prev => ({ ...prev, minStars: parseInt(e.target.value) || 0 }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <input
                            type="text"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Brief description of this tier"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Benefits
                        </label>
                        <div className="space-y-2">
                            {formData.benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <span className="flex-1 px-3 py-2 bg-gray-50 rounded-lg text-sm">{benefit}</span>
                                    <button
                                        onClick={() => removeBenefit(index)}
                                        className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={newBenefit}
                                    onChange={(e) => setNewBenefit(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && addBenefit()}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Add a benefit..."
                                />
                                <button
                                    onClick={addBenefit}
                                    className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end p-6 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={onClose}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onSave(formData)}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {tier ? 'Update Tier' : 'Create Tier'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
