import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/customers/[id] - Get customer by ID
export async function GET(request, { params }) {
    try {
        const { id } = params;

        const customer = await prisma.customerVehicle.findUnique({
            where: { id },
            include: {
                washes: {
                    orderBy: { createdAt: 'desc' },
                    take: 10
                }
            }
        });

        if (!customer) {
            return NextResponse.json(
                { error: 'Customer not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ customer });
    } catch (error) {
        console.error('Error fetching customer:', error);
        return NextResponse.json(
            { error: 'Failed to fetch customer' },
            { status: 500 }
        );
    }
}

// PUT /api/customers/[id] - Update customer
export async function PUT(request, { params }) {
    try {
        const { id } = params;
        const data = await request.json();

        // Validate required fields
        if (!data.name || !data.phoneNumber || !data.vehicleNumber || !data.vehicleType) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check if vehicle number is already taken by another customer
        if (data.vehicleNumber) {
            const existingVehicle = await prisma.customerVehicle.findFirst({
                where: {
                    vehicleNumber: data.vehicleNumber,
                    id: { not: id }
                }
            });

            if (existingVehicle) {
                return NextResponse.json(
                    { error: 'Vehicle number already registered with another customer' },
                    { status: 400 }
                );
            }
        }

        const customer = await prisma.customerVehicle.update({
            where: { id },
            data: {
                name: data.name,
                phoneNumber: data.phoneNumber,
                email: data.email || null,
                vehicleNumber: data.vehicleNumber,
                vehicleType: data.vehicleType,
            },
        });

        return NextResponse.json({ customer });
    } catch (error) {
        console.error('Error updating customer:', error);
        return NextResponse.json(
            { error: 'Failed to update customer' },
            { status: 500 }
        );
    }
}

// DELETE /api/customers/[id] - Delete customer
export async function DELETE(request, { params }) {
    try {
        const { id } = params;

        // Check if customer has any washes
        const washCount = await prisma.wash.count({
            where: { customerVehicleId: id }
        });

        if (washCount > 0) {
            return NextResponse.json(
                { error: 'Cannot delete customer with existing wash records. Please delete washes first.' },
                { status: 400 }
            );
        }

        await prisma.customerVehicle.delete({
            where: { id },
        });

        return NextResponse.json({
            message: 'Customer deleted successfully',
            deletedWashes: washCount
        });
    } catch (error) {
        console.error('Error deleting customer:', error);
        return NextResponse.json(
            { error: 'Failed to delete customer' },
            { status: 500 }
        );
    }
}