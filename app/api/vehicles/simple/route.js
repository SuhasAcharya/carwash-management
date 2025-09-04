import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/vehicles/simple - Get vehicles for wash form dropdown
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit')) || 1000;

        const vehicles = await prisma.vehicle.findMany({
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phoneNumber: true,
                        email: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });

        // Format for wash form dropdown
        const formattedVehicles = vehicles.map(vehicle => ({
            id: vehicle.id,
            name: vehicle.customer.name,
            phoneNumber: vehicle.customer.phoneNumber,
            email: vehicle.customer.email,
            vehicleNumber: vehicle.vehicleNumber,
            vehicleType: vehicle.vehicleType,
            washCount: vehicle.washCount,
            starsEarned: vehicle.starsEarned,
            freeWashes: vehicle.freeWashes,
            lastWashDate: vehicle.lastWashDate
        }));

        return NextResponse.json({ vehicles: formattedVehicles });
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        return NextResponse.json(
            { error: 'Failed to fetch vehicles' },
            { status: 500 }
        );
    }
}
