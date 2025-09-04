'use client';

import { useState } from 'react';
import { X, MessageCircle, Copy, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export default function WhatsAppModal({ isOpen, onClose, washData, whatsappUrl }) {
    const [copied, setCopied] = useState(false);

    if (!isOpen || !washData) return null;

    const copyToClipboard = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success('Message copied to clipboard!');
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            toast.error('Failed to copy message');
        }
    };

    const openWhatsApp = () => {
        if (whatsappUrl) {
            window.open(whatsappUrl, '_blank');
        }
    };

    const message = `🚗 *Moto Wash Receipt*

*Customer:* ${washData.vehicle.customer.name}
*Phone:* ${washData.vehicle.customer.phoneNumber}
*Vehicle:* ${washData.vehicle.vehicleNumber} (${washData.vehicle.vehicleType})
*Wash Type:* ${washData.washType}
*Price:* ₹${washData.price}
*Date:* ${new Date(washData.createdAt).toLocaleDateString('en-IN')}

${washData.isFreeWash ? '🎉 *FREE WASH* - Loyalty Reward!' : ''}

*Wash #${washData.washNumber}* for this vehicle
${washData.notes ? `*Notes:* ${washData.notes}` : ''}

Thank you for choosing Moto Wash! 🧽✨`;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-0">
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <MessageCircle className="h-6 w-6 text-green-600 mr-3" />
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">WhatsApp Receipt</h2>
                                <p className="text-gray-600 mt-1">Send receipt to customer via WhatsApp</p>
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

                <div className="p-6 space-y-6">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Customer Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-600">Name:</span>
                                <span className="ml-2 font-medium">{washData.vehicle.customer.name}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Phone:</span>
                                <span className="ml-2 font-medium">{washData.vehicle.customer.phoneNumber}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Vehicle:</span>
                                <span className="ml-2 font-medium">{washData.vehicle.vehicleNumber}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Type:</span>
                                <span className="ml-2 font-medium">{washData.vehicle.vehicleType}</span>
                            </div>
                        </div>
                    </div>

                    {/* Wash Details */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Wash Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-600">Wash Type:</span>
                                <span className="ml-2 font-medium">{washData.washType}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Price:</span>
                                <span className="ml-2 font-medium">₹{washData.price}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Date:</span>
                                <span className="ml-2 font-medium">{new Date(washData.createdAt).toLocaleDateString('en-IN')}</span>
                            </div>
                            <div>
                                <span className="text-gray-600">Wash #:</span>
                                <span className="ml-2 font-medium">{washData.washNumber}</span>
                            </div>
                        </div>
                        {washData.isFreeWash && (
                            <div className="mt-3 p-2 bg-green-100 rounded-lg">
                                <span className="text-green-800 font-medium">🎉 FREE WASH - Loyalty Reward!</span>
                            </div>
                        )}
                    </div>

                    {/* Message Preview */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Message Preview</h3>
                        <div className="bg-white border rounded-lg p-3 text-sm font-mono whitespace-pre-wrap max-h-40 overflow-y-auto">
                            {message}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={openWhatsApp}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl hover:from-green-700 hover:to-green-800 focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-200"
                        >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Open WhatsApp
                        </button>

                        <button
                            onClick={() => copyToClipboard(message)}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            <Copy className="h-4 w-4 mr-2" />
                            {copied ? 'Copied!' : 'Copy Message'}
                        </button>

                        <button
                            onClick={onClose}
                            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200"
                        >
                            Close
                        </button>
                    </div>

                    {/* Instructions */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-blue-800 mb-2">How to send:</h4>
                        <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                            <li>Click "Open WhatsApp" to open WhatsApp Web/App</li>
                            <li>The message will be pre-filled</li>
                            <li>Click send to deliver the receipt</li>
                            <li>Or copy the message and send manually</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
}
