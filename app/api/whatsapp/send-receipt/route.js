import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import QRCode from 'qrcode';
import { sendWhatsAppMessage, generateReceiptMessage, generateReceiptHtml } from '@/lib/whatsapp';

// POST /api/whatsapp/send-receipt - Send wash receipt via WhatsApp
export async function POST(request) {
    try {
        const { washId } = await request.json();

        // Get wash details with customer and vehicle info
        const wash = await prisma.wash.findUnique({
            where: { id: washId },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                }
            }
        });

        if (!wash) {
            return NextResponse.json(
                { error: 'Wash not found' },
                { status: 404 }
            );
        }

        // Generate QR code for loyalty tracking
        const qrData = {
            washId: wash.id,
            vehicleNumber: wash.vehicle.vehicleNumber,
            customerPhone: wash.vehicle.customer.phoneNumber,
            washNumber: wash.washNumber
        };

        const qrCodeUrl = await QRCode.toDataURL(JSON.stringify(qrData));

        // Generate receipt message
        const message = generateReceiptMessage(wash);

        // Send WhatsApp message
        const result = await sendWhatsAppMessage(wash.vehicle.customer.phoneNumber, message);

        // Update wash record
        await prisma.wash.update({
            where: { id: washId },
            data: {
                whatsappSent: true,
                whatsappSentAt: new Date(),
                qrCodeUrl
            }
        });

        return NextResponse.json({
            success: true,
            message: result.message,
            qrCodeUrl,
            whatsappUrl: result.url,
            instructions: result.instructions,
            phoneNumber: result.phoneNumber,
            autoOpened: result.autoOpened,
            messageId: result.messageId
        });

    } catch (error) {
        console.error('Error sending WhatsApp receipt:', error);
        return NextResponse.json(
            { error: 'Failed to send receipt' },
            { status: 500 }
        );
    }
}


