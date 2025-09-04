import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/vehicles - Get all vehicles with pagination and search
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 20;
        const search = searchParams.get('search') || '';
        const vehicleType = searchParams.get('vehicleType') || '';
        const customerId = searchParams.get('customerId') || '';

        const skip = (page - 1) * limit;

        // Build where clause
        let whereClause = {};

        if (search) {
            whereClause.OR = [
                { vehicleNumber: { contains: search, mode: 'insensitive' } },
                { customer: { name: { contains: search, mode: 'insensitive' } } },
                { customer: { phoneNumber: { contains: search, mode: 'insensitive' } } }
            ];
        }

        if (vehicleType) {
            whereClause.vehicleType = vehicleType;
        }

        if (customerId) {
            whereClause.customerId = customerId;
        }

        const [vehicles, totalCount] = await Promise.all([
            prisma.vehicle.findMany({
                where: whereClause,
                include: {
                    customer: {
                        select: {
                            id: true,
                            name: true,
                            phoneNumber: true,
                            email: true
                        }
                    },
                    washes: {
                        orderBy: { createdAt: 'desc' },
                        take: 5
                    }
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            prisma.vehicle.count({ where: whereClause })
        ]);

        return NextResponse.json({
            vehicles,
            pagination: {
                page,
                limit,
                total: totalCount,
                totalPages: Math.ceil(totalCount / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        return NextResponse.json(
            { error: 'Failed to fetch vehicles' },
            { status: 500 }
        );
    }
}

// POST /api/vehicles - Add vehicle to existing customer
export async function POST(request) {
    try {
        const data = await request.json();

        // Validate required fields
        if (!data.vehicleNumber || !data.vehicleType || !data.customerId) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check if customer exists
        const customer = await prisma.customer.findUnique({
            where: { id: data.customerId }
        });

        if (!customer) {
            return NextResponse.json(
                { error: 'Customer not found' },
                { status: 404 }
            );
        }

        // Check if vehicle number already exists
        const existingVehicle = await prisma.vehicle.findUnique({
            where: { vehicleNumber: data.vehicleNumber }
        });

        if (existingVehicle) {
            return NextResponse.json(
                { error: 'Vehicle number already registered' },
                { status: 400 }
            );
        }

        // Create vehicle
        const vehicle = await prisma.vehicle.create({
            data: {
                vehicleNumber: data.vehicleNumber,
                vehicleType: data.vehicleType,
                customerId: data.customerId,
            },
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phoneNumber: true,
                        email: true
                    }
                }
            }
        });

        return NextResponse.json({ vehicle });
    } catch (error) {
        console.error('Error creating vehicle:', error);
        return NextResponse.json(
            { error: 'Failed to create vehicle' },
            { status: 500 }
        );
    }
}
